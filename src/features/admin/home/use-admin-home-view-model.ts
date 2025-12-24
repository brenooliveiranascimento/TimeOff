import { useRouter } from "expo-router";

import { usePendingUsersQuery } from "@/queries/users/use-pending-users-query";
import { usePendingVacationsQuery } from "@/queries/vacations/use-pending-vacations-query";
import { authSelectors, useAuthStore } from "@/store";

export function useAdminHomeViewModel() {
  const router = useRouter();
  const user = useAuthStore(authSelectors.user);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  const pendingUsersQuery = usePendingUsersQuery();
  const pendingVacationsQuery = usePendingVacationsQuery();

  const pendingUsersCount = pendingUsersQuery.data?.length ?? 0;
  const pendingVacationsCount = pendingVacationsQuery.data?.length ?? 0;

  const isLoading =
    pendingUsersQuery.isLoading || pendingVacationsQuery.isLoading;

  const handleRefresh = () => {
    pendingUsersQuery.refetch();
    pendingVacationsQuery.refetch();
  };

  const handleNavigateToPendingUsers = () => {
    router.push("/(private)/(admin)/pending-users");
  };

  const handleNavigateToPendingVacations = () => {
    router.push("/(private)/(admin)/pending-vacations");
  };

  const handleLogout = () => {
    clearAuth();
    router.replace("/(public)/login");
  };

  return {
    user,
    pendingUsersCount,
    pendingVacationsCount,
    isLoading,
    isRefreshing:
      pendingUsersQuery.isRefetching || pendingVacationsQuery.isRefetching,
    handleRefresh,
    handleNavigateToPendingUsers,
    handleNavigateToPendingVacations,
    handleLogout,
  };
}
