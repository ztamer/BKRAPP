import globalApplicationContext from '@/store/globalApplicationContext';
import { useRef } from 'react';
import { usePaginatedList } from './usePaginatedData';
import { Branch } from '@/types/schemas/branches';
import { LookupServices } from '@/store/localStore/lookups/service';
import { BranchesOptions } from '@/store/localStore/lookups/types';
import { useFetchImage } from './useFetchImage';
import { useTheme } from '@/theme';

export const useBranchesList = () => {
  const serviceRef = useRef(new LookupServices(globalApplicationContext));

  const { handleFetch: fetchImage } = useFetchImage();
  const { images } = useTheme();

  const paginatedList = usePaginatedList<Branch, BranchesOptions>({
    handleFetch: async (page, args) => {
      try {
        const response: any = await serviceRef.current.fetchBranches({
          ...args,
          page,
          size: 5,
        });

        if (response && response.content && response.content.length > 0) {
          const updatedList = await Promise.all(
            response?.content.map(async (obj: any) => {
              const imageData =
                obj && obj.image
                  ? await fetchImage(obj?.image as string)
                  : undefined;

              return {
                ...obj,
                image: imageData?.content ?? images.branches.orouba,
              };
            }),
          );
          response.content = updatedList;
        }

        return response;
      } catch (err) {
        console.error(err);
        return {};
      }
    },
    autoInitFetch: false,
    mergeType: 'INFINITY',
  });

  return {
    ...paginatedList,
  };
};
