import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createVacation } from "@/services/vacations.service";
import { MY_VACATIONS_QUERY_KEY } from "@/queries/vacations/use-my-vacations-query";
import { PENDING_VACATIONS_QUERY_KEY } from "@/queries/vacations/use-pending-vacations-query";
import { ALL_VACATIONS_QUERY_KEY } from "@/queries/vacations/use-all-vacations-query";
import type { CreateVacationRequest } from "@/server";

export function useCreateVacationMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: CreateVacationRequest) => createVacation(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: MY_VACATIONS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: PENDING_VACATIONS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ALL_VACATIONS_QUERY_KEY });
    },
  });
}
