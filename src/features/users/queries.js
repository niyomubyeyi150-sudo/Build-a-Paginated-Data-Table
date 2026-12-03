import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchUsers } from "../../api/users";

// Query key factory
export const userKeys = {
  all: ["users"],

  lists: () => [...userKeys.all, "list"],

  list: (params) => [...userKeys.lists(), params],
};

// Fetch users using TanStack Query
export function useUsers(params) {
  return useQuery({
    queryKey: userKeys.list(params),

    queryFn: () => fetchUsers(params),

    placeholderData: keepPreviousData,
  });
}
