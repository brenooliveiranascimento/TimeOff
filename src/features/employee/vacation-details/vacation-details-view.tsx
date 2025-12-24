import { Ionicons } from "@expo/vector-icons";
import { View, Text, ActivityIndicator } from "react-native";

import { ScreenTemplate } from "@/components/templates";
import { colors } from "@/lib/colors";

import { styles } from "./styles";
import type { useVacationDetailsViewModel } from "./use-vacation-details-view-model";

type VacationDetailsViewProps = ReturnType<typeof useVacationDetailsViewModel>;

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("pt-BR", {
    weekday: "long",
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

function getStatusConfig(status: string) {
  const configs: Record<
    string,
    {
      icon: keyof typeof Ionicons.glyphMap;
      style: object;
      textStyle: object;
      label: string;
      color: string;
    }
  > = {
    pendente: {
      icon: "hourglass-outline",
      style: styles.statusPending,
      textStyle: styles.statusTextPending,
      label: "Pendente",
      color: colors.warning,
    },
    aprovada: {
      icon: "checkmark-circle-outline",
      style: styles.statusApproved,
      textStyle: styles.statusTextApproved,
      label: "Aprovada",
      color: colors.success,
    },
    reprovada: {
      icon: "close-circle-outline",
      style: styles.statusRejected,
      textStyle: styles.statusTextRejected,
      label: "Reprovada",
      color: colors.error,
    },
  };
  return configs[status] ?? configs.pendente;
}

export function VacationDetailsView({
  vacation,
  isLoading,
}: VacationDetailsViewProps) {
  if (isLoading || !vacation) {
    return (
      <ScreenTemplate scrollable={false}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </ScreenTemplate>
    );
  }

  const days = calculateDays(vacation.startDate, vacation.endDate);
  const statusConfig = getStatusConfig(vacation.status);

  return (
    <ScreenTemplate>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Período</Text>
        <View style={styles.dateRow}>
          <View style={styles.dateIcon}>
            <Ionicons
              name="calendar-outline"
              size={20}
              color={colors.primary}
            />
          </View>
          <View style={styles.dateInfo}>
            <Text style={styles.dateLabel}>Data de início</Text>
            <Text style={styles.dateValue}>{formatDate(vacation.startDate)}</Text>
          </View>
        </View>
        <View style={[styles.dateRow, styles.dateRowLast]}>
          <View style={styles.dateIcon}>
            <Ionicons
              name="calendar-outline"
              size={20}
              color={colors.primary}
            />
          </View>
          <View style={styles.dateInfo}>
            <Text style={styles.dateLabel}>Data de término</Text>
            <Text style={styles.dateValue}>{formatDate(vacation.endDate)}</Text>
          </View>
          <View style={styles.durationBadge}>
            <Text style={styles.durationText}>{days} dias</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Status</Text>
        <View style={styles.statusContainer}>
          <View style={[styles.statusBadge, statusConfig.style]}>
            <Ionicons
              name={statusConfig.icon}
              size={20}
              color={statusConfig.color}
            />
            <Text style={[styles.statusText, statusConfig.textStyle]}>
              {statusConfig.label}
            </Text>
          </View>
        </View>
        {vacation.reviewerObservation && (
          <View style={styles.reviewerCard}>
            <Text style={styles.reviewerLabel}>Observação do revisor</Text>
            <Text style={styles.reviewerText}>
              {vacation.reviewerObservation}
            </Text>
          </View>
        )}
      </View>

      {vacation.observation && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sua Observação</Text>
          <Text style={styles.observationText}>{vacation.observation}</Text>
        </View>
      )}
    </ScreenTemplate>
  );
}
