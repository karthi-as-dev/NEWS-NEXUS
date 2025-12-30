// Image Cache Service for Offline Support
// Uses IndexedDB to cache images for offline access

const DB_NAME = 'nexus_image_cache';
const STORE_NAME = 'images';
const DB_VERSION = 1;

class ImageCacheService {
  private db: IDBDatabase | null = null;

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'url' });
        }
      };
    });
  }

  async cacheImage(url: string): Promise<void> {
    if (!this.db) await this.init();

    try {
      // Check if already cached
      const cached = await this.getImage(url);
      if (cached) return;

      // Fetch and cache the image
      const response = await fetch(url);
      const blob = await response.blob();
      const dataUrl = await this.blobToDataUrl(blob);

      const transaction = this.db!.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      
      store.put({
        url,
        dataUrl,
        timestamp: Date.now()
      });

      await new Promise((resolve, reject) => {
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
      });
    } catch (error) {
      console.warn('Failed to cache image:', url, error);
    }
  }

  async getImage(url: string): Promise<string | null> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(url);

      request.onsuccess = () => {
        const result = request.result;
        resolve(result ? result.dataUrl : null);
      };
      request.onerror = () => reject(request.error);
    });
  }

  async getCachedImageUrl(url: string): Promise<string> {
    try {
      // Try to get from cache first
      const cached = await this.getImage(url);
      if (cached) return cached;

      // If not cached and online, cache it and return original
      if (navigator.onLine) {
        this.cacheImage(url); // Fire and forget
        return url;
      }

      // Offline and not cached, return placeholder
      return this.getPlaceholderImage();
    } catch (error) {
      console.warn('Error getting cached image:', error);
      return url;
    }
  }

  private blobToDataUrl(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  private getPlaceholderImage(): string {
    // Return a simple gray placeholder SVG
    return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iIzMzMzMzMyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiM5OTk5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5PZmZsaW5lIEltYWdlPC90ZXh0Pjwvc3ZnPg==';
  }

  async clearOldCache(maxAge: number = 7 * 24 * 60 * 60 * 1000): Promise<void> {
    if (!this.db) await this.init();

    const transaction = this.db!.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.openCursor();

    const now = Date.now();

    request.onsuccess = (event) => {
      const cursor = (event.target as IDBRequest).result;
      if (cursor) {
        const record = cursor.value;
        if (now - record.timestamp > maxAge) {
          cursor.delete();
        }
        cursor.continue();
      }
    };
  }
}

export const imageCacheService = new ImageCacheService();
