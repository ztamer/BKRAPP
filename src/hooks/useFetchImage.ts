import { APIS } from '@/config/endPoints';
import { ImageResult } from '@/types/schemas/merchant';
import { useCallback } from 'react';

export type UseFetchImageReturnType = {
  handleFetch: (fileName: string) => Promise<ImageResult | undefined>;
};

export const useFetchImage = (): UseFetchImageReturnType => {
  // actions
  const handleFetch = useCallback(
    async (fileName: string): Promise<ImageResult | undefined> => {
      try {
        const endpoint: string = APIS.PUBLIC.FILE.DOWNLOAD?.url;
        const response = await fetch(`${endpoint}/${fileName}`);
        if (response.status === 200) {
          const result: ImageResult = await response.json();
          return result;
        }
      } catch (error) {
        return undefined;
      }
      return undefined;
    },
    [],
  );

  // result
  return {
    handleFetch,
  };
};
