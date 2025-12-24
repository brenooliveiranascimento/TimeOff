import { useState } from "react";
import { useRouter } from "expo-router";

import { useReviewVacationMutation } from "@/mutations/vacations/use-review-vacation-mutation";
import { useVacationByIdQuery } from "@/queries/vacations/use-vacation-by-id-query";

export function useVacationDetailsViewModel(vacationId: string) {
  const router = useRouter();
  const [observation, setObservation] = useState("");

  const vacationQuery = useVacationByIdQuery(vacationId);
  const reviewMutation = useReviewVacationMutation();

  const vacation = vacationQuery.data;
  const isLoading = vacationQuery.isLoading;
  const isPending = vacation?.status === "pendente";
  const isApproving = reviewMutation.isPending && reviewMutation.variables?.request.status === "aprovada";
  const isRejecting = reviewMutation.isPending && reviewMutation.variables?.request.status === "reprovada";

  const handleApprove = () => {
    reviewMutation.mutate(
      {
        id: vacationId,
        request: {
          status: "aprovada",
          observation: observation.trim() || undefined,
        },
      },
      {
        onSuccess: () => {
          router.back();
        },
      }
    );
  };

  const handleReject = () => {
    reviewMutation.mutate(
      {
        id: vacationId,
        request: {
          status: "reprovada",
          observation: observation.trim() || undefined,
        },
      },
      {
        onSuccess: () => {
          router.back();
        },
      }
    );
  };

  return {
    vacation,
    isLoading,
    isPending,
    observation,
    setObservation,
    isApproving,
    isRejecting,
    handleApprove,
    handleReject,
  };
}
