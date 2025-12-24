import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rejectUser } from "@/services/users.service";
import { PENDING_USERS_QUERY_KEY } from "@/queries/users/use-pending-users-query";
import { ALL_USERS_QUERY_KEY } from "@/queries/users/use-all-users-query";

export function useRejectUserMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: string) => rejectUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PENDING_USERS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ALL_USERS_QUERY_KEY });
    },
  });
}
