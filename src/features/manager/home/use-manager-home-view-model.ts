import { useRouter } from "expo-router";

import { usePendingVacationsQuery } from "@/queries/vacations/use-pending-vacations-query";
import { usePendingUsersQuery } from "@/queries/users/use-pending-users-query";
import { authSelectors, useAuthStore } from "@/store";

export function useManagerHomeViewModel() {
  const router = useRouter();
  const user = useAuthStore(authSelectors.user);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  const pendingVacationsQuery = usePendingVacationsQuery();
  const pendingUsersQuery = usePendingUsersQuery();

  const pendingVacationsCount = pendingVacationsQuery.data?.length ?? 0;
  const pendingUsersCount = pendingUsersQuery.data?.length ?? 0;
  const isRefreshing = pendingVacationsQuery.isRefetching || pendingUsersQuery.isRefetching;

  const handleRefresh = () => {
    pendingVacationsQuery.refetch();
    pendingUsersQuery.refetch();
  };

  const handleNavigateToPendingVacations = () => {
    router.push("/(private)/(manager)/pending");
  };

  const handleNavigateToPendingUsers = () => {
    router.push("/(private)/(manager)/pending-users");
  };

  const handleLogout = () => {
    clearAuth();
    router.replace("/(public)/login");
  };

  return {
    user,
    pendingVacationsCount,
    pendingUsersCount,
    isRefreshing,
    handleRefresh,
    handleNavigateToPendingVacations,
    handleNavigateToPendingUsers,
    handleLogout,
  };
}
