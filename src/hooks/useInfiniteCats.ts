import {useInfiniteQuery} from '@tanstack/react-query';
import {useMemo} from 'react';
import {queryClient} from '../clients/query-client';
import {COUNT_OF_CATS_PER_PAGE} from '../constants/commons';
import {fetchMOCKCats} from '../services/fetchCats';
import {ICatDTO} from '../types/cat';

export function useInfiniteCats() {
  const {data: fetchedCats, ...restCatQueryData} = useInfiniteQuery<{
    data: ICatDTO[];
    nextCursor: string;
    prevCursor: string;
  }>(
    {
      queryKey: ['CATS_FEED'],
      initialPageParam: 1,
      getNextPageParam: lastPage => lastPage.nextCursor,
      getPreviousPageParam: firstPage => firstPage.prevCursor,
      queryFn: async ({pageParam = 1}) => {
        const parsedPageParam = Number(pageParam);
        // const data = await fetchCats({
        const data = await fetchMOCKCats({
          limit: COUNT_OF_CATS_PER_PAGE,
          page: parsedPageParam,
        });

        return {
          data: data,
          nextCursor: (parsedPageParam + 1).toString(),
          prevCursor: (parsedPageParam - 1).toString(),
        };
      },
    },
    queryClient,
  );

  const allCatsList = useMemo(() => {
    const reducedCatsData = fetchedCats?.pages.reduce((acc, page) => {
      return [...acc, ...page?.data];
    }, [] as ICatDTO[]);

    return reducedCatsData ?? [];
  }, [fetchedCats]);

  return {
    ...restCatQueryData,
    allCatsList,
  };
}
