import { useMutation, useQueryClient } from "@tanstack/react-query";
import { reviewVacation } from "@/services/vacations.service";
import { MY_VACATIONS_QUERY_KEY } from "@/queries/vacations/use-my-vacations-query";
import { PENDING_VACATIONS_QUERY_KEY } from "@/queries/vacations/use-pending-vacations-query";
import { ALL_VACATIONS_QUERY_KEY } from "@/queries/vacations/use-all-vacations-query";
import { VACATION_BY_ID_QUERY_KEY } from "@/queries/vacations/use-vacation-by-id-query";
import type { ReviewVacationRequest } from "@/server";

type ReviewVacationParams = {
  id: string;
  request: ReviewVacationRequest;
};

export function useReviewVacationMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, request }: ReviewVacationParams) => reviewVacation(id, request),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: MY_VACATIONS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: PENDING_VACATIONS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ALL_VACATIONS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: [...VACATION_BY_ID_QUERY_KEY, variables.id] });
    },
  });
}
