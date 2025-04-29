import useSWR from 'swr';

import { Launch } from '../types/Launch';

const fetcher = (url: string) => fetch(url).then(res => res.json());

export function useFetchLaunches() {
  const { data, error, isLoading } = useSWR<Launch[]>('https://api.spacexdata.com/v5/launches', fetcher);

  return {
    launches: data,
    error,
    isLoading,
  };
}
