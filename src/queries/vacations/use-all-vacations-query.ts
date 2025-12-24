import { useQuery } from "@tanstack/react-query";
import { getAllVacations } from "@/services/vacations.service";

export const ALL_VACATIONS_QUERY_KEY = ["vacations", "all"] as const;

export function useAllVacationsQuery() {
  return useQuery({
    queryKey: ALL_VACATIONS_QUERY_KEY,
    queryFn: getAllVacations,
  });
}
