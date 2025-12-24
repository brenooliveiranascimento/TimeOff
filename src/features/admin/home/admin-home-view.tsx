import { Ionicons } from "@expo/vector-icons";
import { View, Text, TouchableOpacity } from "react-native";

import { ScreenTemplate } from "@/components/templates";
import { colors } from "@/lib/colors";

import { styles } from "./styles";
import type { useAdminHomeViewModel } from "./use-admin-home-view-model";

type AdminHomeViewProps = ReturnType<typeof useAdminHomeViewModel>;

export function AdminHomeView({
  user,
  pendingUsersCount,
  pendingVacationsCount,
  isRefreshing,
  handleRefresh,
  handleNavigateToPendingUsers,
  handleNavigateToPendingVacations,
  handleLogout,
}: AdminHomeViewProps) {
  return (
    <ScreenTemplate refreshing={isRefreshing} onRefresh={handleRefresh}>
      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeText}>Bem-vindo(a),</Text>
        <Text style={styles.userName}>{user?.name}</Text>
        <Text style={styles.roleTag}>Administrador</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{pendingUsersCount}</Text>
          <Text style={styles.statLabel}>Usuários{"\n"}Pendentes</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{pendingVacationsCount}</Text>
          <Text style={styles.statLabel}>Férias{"\n"}Pendentes</Text>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={handleNavigateToPendingUsers}
        >
          <View style={styles.actionIconContainer}>
            <Ionicons name="people-outline" size={24} color={colors.primary} />
          </View>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Usuários Pendentes</Text>
            <Text style={styles.actionDescription}>
              Aprovar novos usuários
            </Text>
          </View>
          {pendingUsersCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{pendingUsersCount}</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={handleNavigateToPendingVacations}
        >
          <View style={styles.actionIconContainer}>
            <Ionicons
              name="calendar-outline"
              size={24}
              color={colors.primary}
            />
          </View>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Férias Pendentes</Text>
            <Text style={styles.actionDescription}>
              Analisar solicitações
            </Text>
          </View>
          {pendingVacationsCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{pendingVacationsCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color={colors.error} />
        <Text style={styles.logoutText}>Sair da conta</Text>
      </TouchableOpacity>
    </ScreenTemplate>
  );
}
