import { Ionicons } from "@expo/vector-icons";
import { View, Text, TouchableOpacity } from "react-native";

import { ScreenTemplate } from "@/components/templates";
import { colors } from "@/lib/colors";

import { styles } from "./styles";
import type { usePendingVacationsViewModel } from "./use-pending-vacations-view-model";

type PendingVacationsViewProps = ReturnType<typeof usePendingVacationsViewModel>;

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
  });
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function calculateDays(startDate: string, endDate: string): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  return diffDays;
}

export function PendingVacationsView({
  vacations,
  isRefreshing,
  isEmpty,
  handleRefresh,
  handleViewDetails,
}: PendingVacationsViewProps) {
  if (isEmpty) {
    return (
      <ScreenTemplate refreshing={isRefreshing} onRefresh={handleRefresh}>
        <View style={styles.emptyState}>
          <Ionicons
            name="checkmark-circle-outline"
            size={64}
            color={colors.success}
            style={styles.emptyIcon}
          />
          <Text style={styles.emptyTitle}>Tudo em dia!</Text>
          <Text style={styles.emptyDescription}>
            Nenhuma solicitação pendente
          </Text>
        </View>
      </ScreenTemplate>
    );
  }

  return (
    <ScreenTemplate refreshing={isRefreshing} onRefresh={handleRefresh}>
      <View style={styles.listContainer}>
        {vacations.map((vacation) => {
          const days = calculateDays(vacation.startDate, vacation.endDate);

          return (
            <View key={vacation.id} style={styles.vacationCard}>
              <View style={styles.cardHeader}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {getInitials(vacation.user.name)}
                  </Text>
                </View>
                <View style={styles.userInfo}>
                  <Text style={styles.userName}>{vacation.user.name}</Text>
                  <Text style={styles.userEmail}>{vacation.user.email}</Text>
                </View>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>Pendente</Text>
                </View>
              </View>

              <View style={styles.dateContainer}>
                <Ionicons
                  name="calendar-outline"
                  size={24}
                  color={colors.primary}
                  style={styles.dateIcon}
                />
                <View style={styles.dateInfo}>
                  <Text style={styles.dateLabel}>Período solicitado</Text>
                  <Text style={styles.dateValue}>
                    {formatDate(vacation.startDate)} - {formatDate(vacation.endDate)}
                  </Text>
                </View>
                <View style={styles.daysCount}>
                  <Text style={styles.daysNumber}>{days}</Text>
                  <Text style={styles.daysLabel}>dias</Text>
                </View>
              </View>

              <View style={styles.actions}>
                <TouchableOpacity
                  style={styles.reviewButton}
                  onPress={() => handleViewDetails(vacation.id)}
                >
                  <Ionicons name="eye-outline" size={18} color="#fff" />
                  <Text style={styles.reviewButtonText}>Analisar</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </View>
    </ScreenTemplate>
  );
}
