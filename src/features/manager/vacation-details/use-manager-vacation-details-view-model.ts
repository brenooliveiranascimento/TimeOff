import { useState } from "react";
import { Alert } from "react-native";
import { useRouter } from "expo-router";

import { useVacationByIdQuery } from "@/queries/vacations/use-vacation-by-id-query";
import { useReviewVacationMutation } from "@/mutations/vacations/use-review-vacation-mutation";

export function useManagerVacationDetailsViewModel(vacationId: string) {
  const router = useRouter();
  const [observation, setObservation] = useState("");

  const vacationQuery = useVacationByIdQuery(vacationId);
  const reviewMutation = useReviewVacationMutation();

  const vacation = vacationQuery.data;
  const isLoading = vacationQuery.isLoading;
  const isPending = vacation?.status === "pendente";
  const isApproving = reviewMutation.isPending && reviewMutation.variables?.request.status === "aprovada";
  const isRejecting = reviewMutation.isPending && reviewMutation.variables?.request.status === "reprovada";
  const isProcessing = reviewMutation.isPending;

  const handleApprove = () => {
    Alert.alert(
      "Aprovar Férias",
      "Tem certeza que deseja aprovar esta solicitação de férias?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Aprovar",
          onPress: () => {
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
                  Alert.alert("Sucesso", "Férias aprovadas com sucesso!");
                  router.back();
                },
                onError: () => {
                  Alert.alert("Erro", "Não foi possível aprovar as férias.");
                },
              }
            );
          },
        },
      ]
    );
  };

  const handleReject = () => {
    Alert.alert(
      "Rejeitar Férias",
      "Tem certeza que deseja rejeitar esta solicitação de férias?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Rejeitar",
          style: "destructive",
          onPress: () => {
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
                  Alert.alert("Sucesso", "Férias rejeitadas.");
                  router.back();
                },
                onError: () => {
                  Alert.alert("Erro", "Não foi possível rejeitar as férias.");
                },
              }
            );
          },
        },
      ]
    );
  };

  return {
    vacation,
    isLoading,
    isPending,
    isProcessing,
    isApproving,
    isRejecting,
    observation,
    setObservation,
    handleApprove,
    handleReject,
  };
}
