import { useState, useEffect } from 'react';
import { imageCacheService } from '../services/imageCacheService';

export const useCachedImage = (originalUrl: string): string => {
  const [imageUrl, setImageUrl] = useState(originalUrl);

  useEffect(() => {
    let mounted = true;

    const loadImage = async () => {
      try {
        const cachedUrl = await imageCacheService.getCachedImageUrl(originalUrl);
        if (mounted) {
          setImageUrl(cachedUrl);
        }
      } catch (error) {
        console.warn('Failed to load cached image:', error);
        if (mounted) {
          setImageUrl(originalUrl);
        }
      }
    };

    loadImage();

    return () => {
      mounted = false;
    };
  }, [originalUrl]);

  return imageUrl;
};
