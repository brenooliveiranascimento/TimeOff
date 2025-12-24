import { useRouter } from "expo-router";

import { usePendingVacationsQuery } from "@/queries/vacations/use-pending-vacations-query";

export function usePendingVacationsViewModel() {
  const router = useRouter();
  const pendingVacationsQuery = usePendingVacationsQuery();

  const vacations = pendingVacationsQuery.data ?? [];
  const isLoading = pendingVacationsQuery.isLoading;
  const isRefreshing = pendingVacationsQuery.isRefetching;
  const isEmpty = vacations.length === 0 && !isLoading;

  const handleRefresh = () => {
    pendingVacationsQuery.refetch();
  };

  const handleViewDetails = (vacationId: string) => {
    router.push(`/(private)/(admin)/vacation/${vacationId}`);
  };

  return {
    vacations,
    isLoading,
    isRefreshing,
    isEmpty,
    handleRefresh,
    handleViewDetails,
  };
}
