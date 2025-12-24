import { Ionicons } from "@expo/vector-icons";
import { View, Text, TouchableOpacity } from "react-native";

import { ScreenTemplate } from "@/components/templates";
import { colors } from "@/lib/colors";

import { styles } from "./styles";
import type { useHistoryViewModel } from "./use-history-view-model";

type HistoryViewProps = ReturnType<typeof useHistoryViewModel>;

function formatDateRange(startDate: string, endDate: string): string {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const formatOptions: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "short",
  };

  return `${start.toLocaleDateString("pt-BR", formatOptions)} - ${end.toLocaleDateString("pt-BR", formatOptions)}`;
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

export function HistoryView({
  vacations,
  isRefreshing,
  isEmpty,
  handleRefresh,
  handleViewDetails,
  handleNavigateToRequestVacation,
}: HistoryViewProps) {
  if (isEmpty) {
    return (
      <ScreenTemplate refreshing={isRefreshing} onRefresh={handleRefresh}>
        <View style={styles.emptyState}>
          <Ionicons
            name="calendar-outline"
            size={64}
            color={colors.textMuted}
            style={styles.emptyIcon}
          />
          <Text style={styles.emptyTitle}>Nenhuma solicitação</Text>
          <Text style={styles.emptyDescription}>
            Você ainda não fez nenhuma solicitação de férias
          </Text>
          <TouchableOpacity
            style={styles.emptyButton}
            onPress={handleNavigateToRequestVacation}
          >
            <Ionicons name="add-circle-outline" size={20} color="#fff" />
            <Text style={styles.emptyButtonText}>Solicitar Férias</Text>
          </TouchableOpacity>
        </View>
      </ScreenTemplate>
    );
  }

  return (
    <ScreenTemplate refreshing={isRefreshing} onRefresh={handleRefresh}>
      <View style={styles.listContainer}>
        {vacations.map((vacation) => {
          const days = calculateDays(vacation.startDate, vacation.endDate);
          const statusConfig = getStatusConfig(vacation.status);

          return (
            <TouchableOpacity
              key={vacation.id}
              style={styles.vacationCard}
              onPress={() => handleViewDetails(vacation.id)}
            >
              <View style={styles.cardHeader}>
                <Text style={styles.dateRange}>
                  {formatDateRange(vacation.startDate, vacation.endDate)}
                </Text>
                <View style={[styles.statusBadge, statusConfig.style]}>
                  <Ionicons
                    name={statusConfig.icon}
                    size={14}
                    color={statusConfig.color}
                  />
                  <Text style={[styles.statusText, statusConfig.textStyle]}>
                    {statusConfig.label}
                  </Text>
                </View>
              </View>

              <View style={styles.cardBody}>
                <View style={styles.durationInfo}>
                  <Ionicons
                    name="time-outline"
                    size={18}
                    color={colors.textSecondary}
                  />
                  <Text style={styles.durationText}>
                    {days} {days === 1 ? "dia" : "dias"}
                  </Text>
                </View>
                <View style={styles.viewButton}>
                  <Text style={styles.viewButtonText}>Ver detalhes</Text>
                  <Ionicons
                    name="chevron-forward"
                    size={16}
                    color={colors.primary}
                  />
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScreenTemplate>
  );
}
