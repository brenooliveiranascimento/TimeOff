import { useQuery } from "@tanstack/react-query";
import { getPendingUsers } from "@/services/users.service";

export const PENDING_USERS_QUERY_KEY = ["users", "pending"] as const;

export function usePendingUsersQuery() {
  return useQuery({
    queryKey: PENDING_USERS_QUERY_KEY,
    queryFn: getPendingUsers,
  });
}
