import { useQuery } from "@tanstack/react-query";
import { getVacationById } from "@/services/vacations.service";

export const VACATION_BY_ID_QUERY_KEY = ["vacations", "detail"] as const;

export function useVacationByIdQuery(id: string) {
  return useQuery({
    queryKey: [...VACATION_BY_ID_QUERY_KEY, id],
    queryFn: () => getVacationById(id),
    enabled: !!id,
  });
}
