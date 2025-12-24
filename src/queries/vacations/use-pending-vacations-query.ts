import { useQuery } from "@tanstack/react-query";

import { getPendingVacations } from "@/services/vacations.service";

export const PENDING_VACATIONS_QUERY_KEY = ["vacations", "pending"] as const;

export function usePendingVacationsQuery() {
  return useQuery({
    queryKey: PENDING_VACATIONS_QUERY_KEY,
    queryFn: getPendingVacations,
  });
}
