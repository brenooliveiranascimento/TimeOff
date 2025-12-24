import { Ionicons } from "@expo/vector-icons";
import { View, Text, TouchableOpacity } from "react-native";

import { ScreenTemplate } from "@/components/templates";
import { colors } from "@/lib/colors";

import { styles } from "./styles";
import type { useEmployeeHomeViewModel } from "./use-employee-home-view-model";

type EmployeeHomeViewProps = ReturnType<typeof useEmployeeHomeViewModel>;

export function EmployeeHomeView({
  user,
  pendingCount,
  approvedCount,
  isRefreshing,
  handleRefresh,
  handleNavigateToRequestVacation,
  handleNavigateToHistory,
  handleLogout,
}: EmployeeHomeViewProps) {
  return (
    <ScreenTemplate refreshing={isRefreshing} onRefresh={handleRefresh}>
      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeText}>Bem-vindo(a),</Text>
        <Text style={styles.userName}>{user?.name}</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, styles.statNumberPending]}>
            {pendingCount}
          </Text>
          <Text style={styles.statLabel}>Pendentes</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, styles.statNumberApproved]}>
            {approvedCount}
          </Text>
          <Text style={styles.statLabel}>Aprovadas</Text>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={handleNavigateToRequestVacation}
        >
          <View style={styles.actionIconContainer}>
            <Ionicons
              name="add-circle-outline"
              size={24}
              color={colors.primary}
            />
          </View>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Solicitar Férias</Text>
            <Text style={styles.actionDescription}>
              Faça uma nova solicitação
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={handleNavigateToHistory}
        >
          <View style={styles.actionIconContainer}>
            <Ionicons name="time-outline" size={24} color={colors.primary} />
          </View>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Histórico</Text>
            <Text style={styles.actionDescription}>
              Veja suas solicitações
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color={colors.error} />
        <Text style={styles.logoutText}>Sair da conta</Text>
      </TouchableOpacity>
    </ScreenTemplate>
  );
}
