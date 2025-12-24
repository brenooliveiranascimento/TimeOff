import { useRouter } from "expo-router";

import { useMyVacationsQuery } from "@/queries/vacations/use-my-vacations-query";
import { authSelectors, useAuthStore } from "@/store";

export function useEmployeeHomeViewModel() {
  const router = useRouter();
  const user = useAuthStore(authSelectors.user);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  const myVacationsQuery = useMyVacationsQuery();

  const vacations = myVacationsQuery.data ?? [];
  const pendingCount = vacations.filter((v) => v.status === "pendente").length;
  const approvedCount = vacations.filter((v) => v.status === "aprovada").length;

  const isRefreshing = myVacationsQuery.isRefetching;

  const handleRefresh = () => {
    myVacationsQuery.refetch();
  };

  const handleNavigateToRequestVacation = () => {
    router.push("/(private)/(employee)/request-vacation");
  };

  const handleNavigateToHistory = () => {
    router.push("/(private)/(employee)/history");
  };

  const handleLogout = () => {
    clearAuth();
    router.replace("/(public)/login");
  };

  return {
    user,
    pendingCount,
    approvedCount,
    isRefreshing,
    handleRefresh,
    handleNavigateToRequestVacation,
    handleNavigateToHistory,
    handleLogout,
  };
}
