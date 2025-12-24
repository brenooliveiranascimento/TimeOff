import { useQuery } from "@tanstack/react-query";
import { getMe } from "@/services/auth.service";

export const ME_QUERY_KEY = ["auth", "me"] as const;

export function useMeQuery() {
  return useQuery({
    queryKey: ME_QUERY_KEY,
    queryFn: getMe,
    retry: false,
    staleTime: 1000 * 60 * 5,
  });
}
