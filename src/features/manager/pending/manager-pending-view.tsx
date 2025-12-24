import { Ionicons } from "@expo/vector-icons";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { ScreenTemplate } from "@/components/templates/screen-template";
import { colors } from "@/lib/colors";
import type { VacationWithUser } from "@/services/vacations.service";

import { styles } from "./styles";
import { useManagerPendingViewModel } from "./use-manager-pending-view-model";

type ViewProps = ReturnType<typeof useManagerPendingViewModel>;

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("pt-BR");
}

function VacationCard({
  item,
  onPress,
}: {
  item: VacationWithUser;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.employeeName}>{item.user.name}</Text>
          <Text style={styles.employeeEmail}>{item.user.email}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Pendente</Text>
        </View>
      </View>

      <View style={styles.datesContainer}>
        <View style={styles.dateInfo}>
          <Text style={styles.dateLabel}>Início</Text>
          <Text style={styles.dateValue}>{formatDate(item.startDate)}</Text>
        </View>
        <Ionicons
          name="arrow-forward"
          size={16}
          color={colors.textMuted}
          style={styles.dateSeparator}
        />
        <View style={styles.dateInfo}>
          <Text style={styles.dateLabel}>Fim</Text>
          <Text style={styles.dateValue}>{formatDate(item.endDate)}</Text>
        </View>
      </View>

      {item.observation && (
        <View style={styles.observationContainer}>
          <Text style={styles.observationLabel}>Observação:</Text>
          <Text style={styles.observationText} numberOfLines={2}>
            {item.observation}
          </Text>
        </View>
      )}

      <View style={styles.actionsRow}>
        <View
          style={[
            styles.actionButton,
            { backgroundColor: colors.primaryLight },
          ]}
        >
          <Ionicons name="eye-outline" size={18} color={colors.primary} />
          <Text style={{ color: colors.primary, fontWeight: "500" }}>
            Ver Detalhes
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function EmptyState() {
  return (
    <View style={styles.emptyContainer}>
      <Ionicons
        name="checkmark-circle-outline"
        size={64}
        color={colors.success}
      />
      <Text style={styles.emptyText}>Nenhuma solicitação pendente</Text>
      <Text style={styles.emptySubtext}>Todas as férias foram analisadas</Text>
    </View>
  );
}

export function ManagerPendingView({
  vacations,
  isLoading,
  isRefreshing,
  handleRefresh,
  handleViewDetails,
}: ViewProps) {
  if (isLoading) {
    return (
      <ScreenTemplate>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </ScreenTemplate>
    );
  }

  return (
    <ScreenTemplate scrollable={false}>
      <FlatList
        data={vacations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <VacationCard
            item={item}
            onPress={() => handleViewDetails(item.id)}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
        }
        ListEmptyComponent={EmptyState}
      />
    </ScreenTemplate>
  );
}
