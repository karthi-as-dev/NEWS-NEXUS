// Performance optimization utilities for News Nexus

// Cache management
class CacheManager {
  private cache = new Map<string, { data: any; timestamp: number; ttl: number }>();
  
  set(key: string, data: any, ttlMinutes: number = 5): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl: ttlMinutes * 60 * 1000
    });
    
    // Auto-cleanup expired entries
    this.cleanup();
  }
  
  get(key: string): any | null {
    const entry = this.cache.get(key);
    if (!entry) return null;
    
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return null;
    }
    
    return entry.data;
  }
  
  has(key: string): boolean {
    return this.get(key) !== null;
  }
  
  delete(key: string): void {
    this.cache.delete(key);
  }
  
  clear(): void {
    this.cache.clear();
  }
  
  private cleanup(): void {
    const now = Date.now();
    for (const [key, entry] of this.cache.entries()) {
      if (now - entry.timestamp > entry.ttl) {
        this.cache.delete(key);
      }
    }
  }
  
  getStats(): { size: number; keys: string[] } {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys())
    };
  }
}

// Global cache instance
export const cache = new CacheManager();

// Debounce utility for search and other frequent operations
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

// Throttle utility for scroll events
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let lastCall = 0;
  
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      func(...args);
    }
  };
}

// Lazy loading utility
export function createLazyLoader<T>(
  loader: () => Promise<T>,
  cacheKey?: string
): () => Promise<T> {
  let promise: Promise<T> | null = null;
  
  return async () => {
    // Check cache first
    if (cacheKey && cache.has(cacheKey)) {
      return cache.get(cacheKey);
    }
    
    // Return existing promise if already loading
    if (promise) {
      return promise;
    }
    
    // Create new promise
    promise = loader().then(result => {
      // Cache the result
      if (cacheKey) {
        cache.set(cacheKey, result, 10); // Cache for 10 minutes
      }
      promise = null; // Reset promise
      return result;
    }).catch(error => {
      promise = null; // Reset promise on error
      throw error;
    });
    
    return promise;
  };
}

// Batch API calls to reduce network requests
export class BatchProcessor<T, R> {
  private queue: Array<{ item: T; resolve: (result: R) => void; reject: (error: any) => void }> = [];
  private timeoutId: NodeJS.Timeout | null = null;
  
  constructor(
    private processor: (items: T[]) => Promise<R[]>,
    private batchSize: number = 10,
    private delay: number = 100
  ) {}
  
  add(item: T): Promise<R> {
    return new Promise((resolve, reject) => {
      this.queue.push({ item, resolve, reject });
      
      if (this.queue.length >= this.batchSize) {
        this.processBatch();
      } else if (!this.timeoutId) {
        this.timeoutId = setTimeout(() => this.processBatch(), this.delay);
      }
    });
  }
  
  private async processBatch(): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
    
    const batch = this.queue.splice(0, this.batchSize);
    if (batch.length === 0) return;
    
    try {
      const results = await this.processor(batch.map(b => b.item));
      batch.forEach((b, index) => {
        if (results[index] !== undefined) {
          b.resolve(results[index]);
        } else {
          b.reject(new Error('No result for item'));
        }
      });
    } catch (error) {
      batch.forEach(b => b.reject(error));
    }
  }
}

// Performance monitoring
export class PerformanceMonitor {
  private metrics = new Map<string, number[]>();
  
  startTimer(key: string): () => void {
    const start = performance.now();
    
    return () => {
      const duration = performance.now() - start;
      this.recordMetric(key, duration);
    };
  }
  
  recordMetric(key: string, value: number): void {
    if (!this.metrics.has(key)) {
      this.metrics.set(key, []);
    }
    
    const values = this.metrics.get(key)!;
    values.push(value);
    
    // Keep only last 100 measurements
    if (values.length > 100) {
      values.shift();
    }
  }
  
  getStats(key: string): { avg: number; min: number; max: number; count: number } | null {
    const values = this.metrics.get(key);
    if (!values || values.length === 0) return null;
    
    const sum = values.reduce((a, b) => a + b, 0);
    return {
      avg: sum / values.length,
      min: Math.min(...values),
      max: Math.max(...values),
      count: values.length
    };
  }
  
  getAllStats(): Record<string, any> {
    const stats: Record<string, any> = {};
    for (const [key] of this.metrics) {
      stats[key] = this.getStats(key);
    }
    return stats;
  }
}

// Global performance monitor
export const performanceMonitor = new PerformanceMonitor();

// Image optimization utilities
export function optimizeImageUrl(url: string, width?: number, height?: number, quality?: number): string {
  // For picsum.photos URLs, add optimization parameters
  if (url.includes('picsum.photos')) {
    let optimizedUrl = url;
    
    if (width && height) {
      optimizedUrl = url.replace(/\/(\d+)\/(\d+)/, `/${width}/${height}`);
    } else if (width) {
      optimizedUrl = url.replace(/\/(\d+)\/(\d+)/, `/${width}/${Math.round(width * 0.6)}`);
    }
    
    return optimizedUrl;
  }
  
  return url;
}

// Memory usage monitoring
export function getMemoryUsage(): any {
  if ('memory' in performance) {
    return (performance as any).memory;
  }
  return null;
}

// Network status monitoring
export function isOnline(): boolean {
  return navigator.onLine;
}

export function onNetworkChange(callback: (online: boolean) => void): () => void {
  const handleOnline = () => callback(true);
  const handleOffline = () => callback(false);
  
  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);
  
  return () => {
    window.removeEventListener('online', handleOnline);
    window.removeEventListener('offline', handleOffline);
  };
}

// Preload critical resources
export function preloadImage(url: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = url;
  });
}

export function preloadImages(urls: string[]): Promise<void[]> {
  return Promise.all(urls.map(preloadImage));
}