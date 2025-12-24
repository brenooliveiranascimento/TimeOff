import { Ionicons } from "@expo/vector-icons";
import {
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { ScreenTemplate } from "@/components/templates/screen-template";
import { colors } from "@/lib/colors";

import { styles } from "./styles";
import { useManagerHomeViewModel } from "./use-manager-home-view-model";

type ViewProps = ReturnType<typeof useManagerHomeViewModel>;

export function ManagerHomeView({
  user,
  pendingVacationsCount,
  pendingUsersCount,
  isRefreshing,
  handleRefresh,
  handleNavigateToPendingVacations,
  handleNavigateToPendingUsers,
  handleLogout,
}: ViewProps) {
  return (
    <ScreenTemplate>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
        }
      >
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeText}>Bem-vindo(a),</Text>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.roleTag}>Gestor</Text>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{pendingVacationsCount}</Text>
            <Text style={styles.statLabel}>Férias Pendentes</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{pendingUsersCount}</Text>
            <Text style={styles.statLabel}>Usuários Pendentes</Text>
          </View>
        </View>

        <View style={styles.actionsContainer}>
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
                Analise e gerencie férias da equipe
              </Text>
            </View>
            {pendingVacationsCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{pendingVacationsCount}</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={handleNavigateToPendingUsers}
          >
            <View style={styles.actionIconContainer}>
              <Ionicons
                name="people-outline"
                size={24}
                color={colors.primary}
              />
            </View>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Usuários Pendentes</Text>
              <Text style={styles.actionDescription}>
                Aprove novos colaboradores
              </Text>
            </View>
            {pendingUsersCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{pendingUsersCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color={colors.error} />
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </ScrollView>
    </ScreenTemplate>
  );
}
