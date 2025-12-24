import { useRouter } from "expo-router";

import { usePendingVacationsQuery } from "@/queries/vacations/use-pending-vacations-query";

export function useManagerPendingViewModel() {
  const router = useRouter();
  const pendingVacationsQuery = usePendingVacationsQuery();

  const vacations = pendingVacationsQuery.data ?? [];
  const isLoading = pendingVacationsQuery.isLoading;
  const isRefreshing = pendingVacationsQuery.isRefetching;

  const handleRefresh = () => {
    pendingVacationsQuery.refetch();
  };

  const handleViewDetails = (id: string) => {
    router.push(`/(private)/(manager)/vacation/${id}`);
  };

  return {
    vacations,
    isLoading,
    isRefreshing,
    handleRefresh,
    handleViewDetails,
  };
}
