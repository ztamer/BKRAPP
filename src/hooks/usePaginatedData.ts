import { Paginated } from '@/types/schemas/common';
import { useEffect, useState } from 'react';

export type PaginationMergeType =
  | 'REPLACE'
  | 'INFINITY'
  | 'INFINITY_REVERSED'
  | 'REVERSED';
export type UsePaginatedListArgs<T, K = undefined> = {
  handleFetch: (page: number, args?: K) => Promise<Paginated<T>>;
  initList?: Paginated<T>;
  autoInitFetch?: boolean;
  mergeType?: PaginationMergeType;
};

const INIT_PAGINATED_ITEMS: Paginated<unknown> = {
  content: [],
  empty: false,
  first: true,
  last: false,
  number: 0,
  numberOfElements: 0,
  size: 0,
  totalElements: 0,
  totalPages: 0,
};

export const usePaginatedList = <T, K = undefined>(
  args: UsePaginatedListArgs<T, K>,
) => {
  // data
  const {
    handleFetch,
    initList = INIT_PAGINATED_ITEMS as Paginated<T>,
    autoInitFetch = true,
    mergeType = 'INFINITY',
  } = args;

  // state
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [data, setData] = useState<Paginated<T>>(initList);

  // computed
  const hasMore = !isLoading && data?.number < (data?.totalPages ?? 0) - 1;

  const isEmpty = !isLoading && data?.content.length === 0;

  const isInitialLoading = isLoading && data?.content.length === 0;

  // actions
  const fetchData = async (page = 0, params?: K) => {
    setIsLoading(true);
    try {
      if (page === 0) {
        setData(prev => ({ ...prev, content: [], number: 0 }));
      }
      const response = await handleFetch(page, params);

      setData(prev => mergePaginated(response, prev, mergeType));
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchNextPage = (params?: K) => {
    if (hasMore) {
      fetchData(data.number + 1, params);
    }
  };

  // listeners
  useEffect(() => {
    if (autoInitFetch) {
      fetchData();
    }
  }, []);

  // return
  return {
    fetchData,
    fetchNextPage,
    data,
    setData,
    hasMore,
    isEmpty,
    isInitialLoading,
    isLoading,
  };
};

const mergePaginated = <T>(
  data: Paginated<T>,
  prev: Paginated<T> = INIT_PAGINATED_ITEMS as Paginated<T>,
  mergeType?: PaginationMergeType,
): Paginated<T> => {
  if (mergeType === 'INFINITY') {
    return {
      ...data,
      content:
        data?.number === 0
          ? data?.content
          : [...(prev?.content || []), ...(data?.content || [])],
    };
  }

  if (mergeType === 'INFINITY_REVERSED') {
    return {
      ...data,
      content:
        data?.number === 0
          ? data?.content
          : [...(data?.content || []), ...(prev.content || [])],
    };
  }

  if (mergeType === 'REVERSED') {
    return {
      ...data,
      content:
        data.number === 0
          ? data?.content.reverse()
          : [...(data?.content?.reverse() || []), ...(prev?.content || [])],
    };
  }

  return data;
};
