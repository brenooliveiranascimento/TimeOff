import { useApproveUserMutation } from "@/mutations/users/use-approve-user-mutation";
import { useRejectUserMutation } from "@/mutations/users/use-reject-user-mutation";
import { usePendingUsersQuery } from "@/queries/users/use-pending-users-query";

export function useManagerPendingUsersViewModel() {
  const pendingUsersQuery = usePendingUsersQuery();
  const approveUserMutation = useApproveUserMutation();
  const rejectUserMutation = useRejectUserMutation();

  const users = pendingUsersQuery.data ?? [];
  const isLoading = pendingUsersQuery.isLoading;
  const isRefreshing = pendingUsersQuery.isRefetching;
  const isEmpty = users.length === 0 && !isLoading;

  const handleRefresh = () => {
    pendingUsersQuery.refetch();
  };

  const handleApproveUser = (userId: string) => {
    approveUserMutation.mutate(userId);
  };

  const handleRejectUser = (userId: string) => {
    rejectUserMutation.mutate(userId);
  };

  const isApproving = (userId: string) => {
    return (
      approveUserMutation.isPending &&
      approveUserMutation.variables === userId
    );
  };

  const isRejecting = (userId: string) => {
    return (
      rejectUserMutation.isPending &&
      rejectUserMutation.variables === userId
    );
  };

  return {
    users,
    isLoading,
    isRefreshing,
    isEmpty,
    handleRefresh,
    handleApproveUser,
    handleRejectUser,
    isApproving,
    isRejecting,
  };
}
