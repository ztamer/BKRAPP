import globalApplicationContext from '@/store/globalApplicationContext';
import { MerchantServices } from '@/store/localStore/merchantStore/service';
import { ImageResult } from '@/types/schemas/merchant';
import { useCallback, useState } from 'react';

export type UseFetchImageReturnType = {
  imageData: ImageResult | null;
  loading: boolean;
  handleFetch: (fileId: string) => Promise<void>;
};

const merchantServices = new MerchantServices(globalApplicationContext);

export const useFetchImage = (): UseFetchImageReturnType => {
  const [imageData, setImageData] = useState<ImageResult | null>(null);
  const [loading, setLoading] = useState(true);

  // actions
  const handleFetch = useCallback(async (fileId: string): Promise<void> => {
    try {
      const result = (await merchantServices.fetchImage(fileId)) as ImageResult;
      setImageData(result);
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
