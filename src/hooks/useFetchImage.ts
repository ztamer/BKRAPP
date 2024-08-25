import { APIS } from '@/config/endPoints';
import { ImageResult } from '@/types/schemas/merchant';
import { useCallback, useState } from 'react';

export type UseFetchImageReturnType = {
  imageData: ImageResult | null;
  loading: boolean;
  handleFetch: (fileName: string) => Promise<void>;
};

export const useFetchImage = (): UseFetchImageReturnType => {
  const [imageData, setImageData] = useState<ImageResult | null>(null);
  const [loading, setLoading] = useState(true);

  // actions
  const handleFetch = useCallback(async (fileName: string): Promise<void> => {
    try {
      const endpoint: string = APIS.PUBLIC.FILE.DOWNLOAD?.url;
      const response = await fetch(`${endpoint}/${fileName}`);
      if (response.status === 200) {
        const result: ImageResult = await response.json();
        setImageData(result);
      }
    } catch (error) {
      console.error('Error fetching image data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // result
  return {
    handleFetch,
    imageData,
    loading,
  };
};
