import { useRouter } from "expo-router";

import { useMyVacationsQuery } from "@/queries/vacations/use-my-vacations-query";

export function useHistoryViewModel() {
  const router = useRouter();
  const myVacationsQuery = useMyVacationsQuery();

  const vacations = myVacationsQuery.data ?? [];
  const isLoading = myVacationsQuery.isLoading;
  const isRefreshing = myVacationsQuery.isRefetching;
  const isEmpty = vacations.length === 0 && !isLoading;

  const handleRefresh = () => {
    myVacationsQuery.refetch();
  };

  const handleViewDetails = (vacationId: string) => {
    router.push(`/(private)/(employee)/vacation/${vacationId}`);
  };

  const handleNavigateToRequestVacation = () => {
    router.push("/(private)/(employee)/request-vacation");
  };

  return {
    vacations,
    isLoading,
    isRefreshing,
    isEmpty,
    handleRefresh,
    handleViewDetails,
    handleNavigateToRequestVacation,
  };
}
