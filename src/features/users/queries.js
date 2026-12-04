
import { useEffect } from "react";
import {
  useQuery,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";

import { fetchUsers } from "../../api/users";

// Query key factory
export const userKeys = {
  all: ["users"],

  lists: () => [...userKeys.all, "list"],

  list: (params) => [...userKeys.lists(), params],
};

// Fetch users and prefetch the next page
export function useUsers(params) {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: userKeys.list(params),
    queryFn: () => fetchUsers(params),
    placeholderData: keepPreviousData,
  });

  const totalPages = Math.ceil(
    (query.data?.total ?? 0) / params.pageSize
  );

  useEffect(() => {
    if (
      !query.data ||
      query.isPlaceholderData ||
      params.page >= totalPages
    ) {
      return;
    }

    const nextParams = {
      ...params,
      page: params.page + 1,
    };

    queryClient.prefetchQuery({
      queryKey: userKeys.list(nextParams),
      queryFn: () => fetchUsers(nextParams),
    });
  }, [
    query.data,
    query.isPlaceholderData,
    params.page,
    params.pageSize,
    params.sortBy,
    params.order,
    params.q,
    params.gender,
    totalPages,
    queryClient,
  ]);

  return query;
}
