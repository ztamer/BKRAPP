import globalApplicationContext from '@/store/globalApplicationContext';
import { MerchantServices } from '@/store/localStore/merchantStore/service';
import { ImageResult } from '@/types/schemas/merchant';
import { useCallback, useState } from 'react';

export type UseFetchImageReturnType = {
  imageData: ImageResult | null; //TODO: remove all dependencies as it will be returned from handleFetch
  loading: boolean;
  handleFetch: (fileId: string) => Promise<ImageResult | undefined>;
};

const merchantServices = new MerchantServices(globalApplicationContext);

export const useFetchImage = (): UseFetchImageReturnType => {
  const [imageData, setImageData] = useState<ImageResult | null>(null);
  const [loading, setLoading] = useState(true);

  // actions
  const handleFetch = useCallback(
    async (fileId: string): Promise<ImageResult | undefined> => {
      try {
        const result = (await merchantServices.fetchImage(
          fileId,
        )) as ImageResult;
        setImageData(result);
        setLoading(false);
        return result;
      } catch (error) {
        console.error('Error fetching image data:', error);
        setLoading(false);
        return undefined;
      }
    },
    [],
  );

  // result
  return {
    handleFetch,
    imageData,
    loading,
  };
};
