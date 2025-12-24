import { useMutation, useQueryClient } from "@tanstack/react-query";
import { approveUser } from "@/services/users.service";
import { PENDING_USERS_QUERY_KEY } from "@/queries/users/use-pending-users-query";
import { ALL_USERS_QUERY_KEY } from "@/queries/users/use-all-users-query";

export function useApproveUserMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: string) => approveUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PENDING_USERS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ALL_USERS_QUERY_KEY });
    },
  });
}
