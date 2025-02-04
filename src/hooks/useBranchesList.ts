import globalApplicationContext from '@/store/globalApplicationContext';
import { useRef } from 'react';
import { usePaginatedList } from './usePaginatedData';
import { Branch } from '@/types/schemas/branches';
import { LookupServices } from '@/store/localStore/lookups/service';
import { BranchesOptions } from '@/store/localStore/lookups/types';
import { useFetchImage } from './useFetchImage';
import * as env from '../../env.json';
import { useTheme } from '@/theme';

export const useBranchesList = () => {
  //begin of deprecated download
  const { handleFetch: fetchImage } = useFetchImage();
  const { images } = useTheme();
  //end of deprecated download

  const serviceRef = useRef(new LookupServices(globalApplicationContext));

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
              //begin of deprecated download
              const imageData =
                obj && obj.image && env.USE_DEPRECATED_DOWNLOAD
                  ? await fetchImage(obj?.image as string)
                  : undefined;
              //end of deprecated download

              return {
                ...obj,
                // eslint-disable-next-line no-nested-ternary
                image: env.USE_DEPRECATED_DOWNLOAD
                  ? // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
                    `data:image/png;base64,${imageData?.content}`
                  : obj?.fullUrlImage
                  ? obj?.fullUrlImage
                  : images.branches.orouba,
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
