import { useQuery } from "@tanstack/react-query";
import { getAllUsers } from "@/services/users.service";

export const ALL_USERS_QUERY_KEY = ["users", "all"] as const;

export function useAllUsersQuery() {
  return useQuery({
    queryKey: ALL_USERS_QUERY_KEY,
    queryFn: getAllUsers,
  });
}
