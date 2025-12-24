import { Ionicons } from "@expo/vector-icons";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";

import { ScreenTemplate } from "@/components/templates";
import { colors } from "@/lib/colors";

import { styles } from "./styles";
import type { useManagerPendingUsersViewModel } from "./use-manager-pending-users-view-model";

type ManagerPendingUsersViewProps = ReturnType<typeof useManagerPendingUsersViewModel>;

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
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

function getRoleLabel(role: string): string {
  const labels: Record<string, string> = {
    admin: "Administrador",
    manager: "Gestor",
    employee: "Colaborador",
  };
  return labels[role] ?? role;
}

export function ManagerPendingUsersView({
  users,
  isRefreshing,
  isEmpty,
  handleRefresh,
  handleApproveUser,
  handleRejectUser,
  isApproving,
  isRejecting,
}: ManagerPendingUsersViewProps) {
  if (isEmpty) {
    return (
      <ScreenTemplate title="Usuários Pendentes" refreshing={isRefreshing} onRefresh={handleRefresh}>
        <View style={styles.emptyState}>
          <Ionicons
            name="checkmark-circle-outline"
            size={64}
            color={colors.success}
            style={styles.emptyIcon}
          />
          <Text style={styles.emptyTitle}>Tudo em dia!</Text>
          <Text style={styles.emptyDescription}>
            Nenhum usuário aguardando aprovação
          </Text>
        </View>
      </ScreenTemplate>
    );
  }

  return (
    <ScreenTemplate title="Usuários Pendentes" refreshing={isRefreshing} onRefresh={handleRefresh}>
      <View style={styles.listContainer}>
        {users.map((user) => {
          const approving = isApproving(user.id);
          const rejecting = isRejecting(user.id);
          const isProcessing = approving || rejecting;

          return (
            <View key={user.id} style={styles.userCard}>
              <View style={styles.userHeader}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{getInitials(user.name)}</Text>
                </View>
                <View style={styles.userInfo}>
                  <Text style={styles.userName}>{user.name}</Text>
                  <Text style={styles.userEmail}>{user.email}</Text>
                </View>
              </View>

              <View style={styles.userMeta}>
                <View style={styles.metaItem}>
                  <Ionicons
                    name="briefcase-outline"
                    size={14}
                    color={colors.textMuted}
                  />
                  <Text style={styles.metaText}>{getRoleLabel(user.role)}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons
                    name="calendar-outline"
                    size={14}
                    color={colors.textMuted}
                  />
                  <Text style={styles.metaText}>
                    {formatDate(user.createdAt)}
                  </Text>
                </View>
              </View>

              <View style={styles.actions}>
                <TouchableOpacity
                  style={[
                    styles.rejectButton,
                    isProcessing && styles.disabledButton,
                  ]}
                  onPress={() => handleRejectUser(user.id)}
                  disabled={isProcessing}
                >
                  {rejecting ? (
                    <ActivityIndicator size="small" color={colors.error} />
                  ) : (
                    <>
                      <Ionicons
                        name="close-circle-outline"
                        size={18}
                        color={colors.error}
                      />
                      <Text style={styles.rejectButtonText}>Rejeitar</Text>
                    </>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.approveButton,
                    isProcessing && styles.disabledButton,
                  ]}
                  onPress={() => handleApproveUser(user.id)}
                  disabled={isProcessing}
                >
                  {approving ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <>
                      <Ionicons
                        name="checkmark-circle-outline"
                        size={18}
                        color="#fff"
                      />
                      <Text style={styles.approveButtonText}>Aprovar</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </View>
    </ScreenTemplate>
  );
}
