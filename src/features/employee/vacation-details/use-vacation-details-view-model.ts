import { useVacationByIdQuery } from "@/queries/vacations/use-vacation-by-id-query";

export function useVacationDetailsViewModel(vacationId: string) {
  const vacationQuery = useVacationByIdQuery(vacationId);

  const vacation = vacationQuery.data;
  const isLoading = vacationQuery.isLoading;

  return {
    vacation,
    isLoading,
  };
}
