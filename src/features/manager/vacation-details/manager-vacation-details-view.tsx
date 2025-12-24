import {
  ActivityIndicator,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { ScreenTemplate } from "@/components/templates/screen-template";
import { colors } from "@/lib/colors";

import { useManagerVacationDetailsViewModel } from "./use-manager-vacation-details-view-model";
import { styles } from "./styles";

type ViewProps = ReturnType<typeof useManagerVacationDetailsViewModel>;

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function calculateDays(startDate: string, endDate: string): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
}

function getStatusStyle(status: string) {
  switch (status) {
    case "aprovada":
      return {
        badge: styles.statusApproved,
        text: styles.statusTextApproved,
        label: "Aprovada",
      };
    case "reprovada":
      return {
        badge: styles.statusRejected,
        text: styles.statusTextRejected,
        label: "Rejeitada",
      };
    default:
      return {
        badge: styles.statusPending,
        text: styles.statusTextPending,
        label: "Pendente",
      };
  }
}

export function ManagerVacationDetailsView({
  vacation,
  isLoading,
  isPending,
  isProcessing,
  observation,
  setObservation,
  handleApprove,
  handleReject,
}: ViewProps) {
  if (isLoading) {
    return (
      <ScreenTemplate title="Detalhes">
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </ScreenTemplate>
    );
  }

  if (!vacation) {
    return (
      <ScreenTemplate title="Detalhes">
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={64} color={colors.error} />
          <Text style={styles.errorText}>
            Não foi possível carregar os detalhes da solicitação.
          </Text>
        </View>
      </ScreenTemplate>
    );
  }

  const statusStyle = getStatusStyle(vacation.status);
  const days = calculateDays(vacation.startDate, vacation.endDate);

  return (
    <ScreenTemplate title="Detalhes da Solicitação">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Colaborador</Text>
          <Text style={styles.employeeName}>{vacation.user.name}</Text>
          <Text style={styles.employeeEmail}>{vacation.user.email}</Text>
          <View style={[styles.statusBadge, statusStyle.badge]}>
            <Text style={[styles.statusText, statusStyle.text]}>
              {statusStyle.label}
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Período</Text>
          <View style={styles.datesRow}>
            <View style={styles.dateBlock}>
              <Text style={styles.dateLabel}>Início</Text>
              <Text style={styles.dateValue}>{formatDate(vacation.startDate)}</Text>
            </View>
            <View style={styles.durationBlock}>
              <Text style={styles.durationValue}>{days}</Text>
              <Text style={styles.durationLabel}>dias</Text>
            </View>
            <View style={styles.dateBlock}>
              <Text style={styles.dateLabel}>Fim</Text>
              <Text style={styles.dateValue}>{formatDate(vacation.endDate)}</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Observação do Colaborador</Text>
          {vacation.observation ? (
            <Text style={styles.observationText}>{vacation.observation}</Text>
          ) : (
            <Text style={styles.noObservation}>
              Nenhuma observação informada
            </Text>
          )}
        </View>

        {isPending && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Sua Resposta</Text>
            <Text style={styles.inputLabel}>
              Observação (opcional)
            </Text>
            <TextInput
              style={styles.textInput}
              value={observation}
              onChangeText={setObservation}
              placeholder="Adicione uma observação sobre sua decisão..."
              placeholderTextColor={colors.textMuted}
              multiline
              numberOfLines={4}
            />

            <View style={styles.actionsContainer}>
              <TouchableOpacity
                style={[
                  styles.actionButton,
                  styles.approveButton,
                  isProcessing && styles.disabledButton,
                ]}
                onPress={handleApprove}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <>
                    <Ionicons name="checkmark-circle" size={20} color="#fff" />
                    <Text style={styles.actionButtonText}>Aprovar</Text>
                  </>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.actionButton,
                  styles.rejectButton,
                  isProcessing && styles.disabledButton,
                ]}
                onPress={handleReject}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <>
                    <Ionicons name="close-circle" size={20} color="#fff" />
                    <Text style={styles.actionButtonText}>Rejeitar</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          </View>
        )}

        {vacation.reviewerObservation && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Observação do Gestor</Text>
            <Text style={styles.observationText}>
              {vacation.reviewerObservation}
            </Text>
          </View>
        )}
      </ScrollView>
    </ScreenTemplate>
  );
}
