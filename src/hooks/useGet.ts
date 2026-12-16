import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState, useRef } from 'react';
import api from '../config/api';

type Params = Record<string, string | number | undefined>;
export default function useGet<T>(url: string, initial: Params = {}) {
  const client = useQueryClient();
  const [params, setParams] = useState(initial);
  const delay = useRef(0);
  const queryKey = [url, params];
  const query = useQuery({
    queryKey,
    queryFn: async ({ signal }) => {
      await new Promise<void>((resolve, reject) => {
        const timer = setTimeout(resolve, delay.current);
        signal.addEventListener(
          'abort',
          () => {
            clearTimeout(timer);
            reject(signal.reason);
          },
          { once: true },
        );
      });
      return (await api.get<T>(url, { params, signal })).data;
    },
  });
  function get(override?: { params: Params }, wait = 0) {
    delay.current = wait;
    if (override) setParams((previous) => ({ ...previous, ...override.params }));
    else void query.refetch();
  }
  return {
    options: { url, params },
    data: query.data,
    error: query.error,
    loading: query.isPending,
    refreshing: query.isFetching,
    get,
    update: (updater: (current: T | undefined) => T | undefined) => client.setQueryData<T>(queryKey, updater),
  };
}
