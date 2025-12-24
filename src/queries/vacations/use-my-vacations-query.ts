import { useQuery } from "@tanstack/react-query";
import { getMyVacations } from "@/services/vacations.service";

export const MY_VACATIONS_QUERY_KEY = ["vacations", "my"] as const;

export function useMyVacationsQuery() {
  return useQuery({
    queryKey: MY_VACATIONS_QUERY_KEY,
    queryFn: getMyVacations,
  });
}
