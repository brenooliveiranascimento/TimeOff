import { Ionicons } from "@expo/vector-icons";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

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

function getRoleLabel(role: string): string {
  const labels: Record<string, string> = {
    admin: "Administrador",
    manager: "Gestor",
    employee: "Colaborador",
  };
  return labels[role] ?? role;
}

function getStatusConfig(status: string) {
  const configs: Record<string, { icon: keyof typeof Ionicons.glyphMap; style: object; textStyle: object; label: string }> = {
    pendente: {
      icon: "hourglass-outline",
      style: styles.statusPending,
      textStyle: styles.statusTextPending,
      label: "Pendente",
    },
    aprovada: {
      icon: "checkmark-circle-outline",
      style: styles.statusApproved,
      textStyle: styles.statusTextApproved,
      label: "Aprovada",
    },
    reprovada: {
      icon: "close-circle-outline",
      style: styles.statusRejected,
      textStyle: styles.statusTextRejected,
      label: "Reprovada",
    },
  };
  return configs[status] ?? configs.pendente;
}

export function VacationDetailsView({
  vacation,
  isLoading,
  isPending,
  observation,
  setObservation,
  isApproving,
  isRejecting,
  handleApprove,
  handleReject,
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
  const isProcessing = isApproving || isRejecting;

  return (
    <ScreenTemplate>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Solicitante</Text>
        <View style={styles.userHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {getInitials(vacation.user.name)}
            </Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{vacation.user.name}</Text>
            <Text style={styles.userEmail}>{vacation.user.email}</Text>
            <Text style={styles.userRole}>
              {getRoleLabel(vacation.user.role)}
            </Text>
          </View>
        </View>
      </View>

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
              color={
                vacation.status === "pendente"
                  ? colors.warning
                  : vacation.status === "aprovada"
                  ? colors.success
                  : colors.error
              }
            />
            <Text style={[styles.statusText, statusConfig.textStyle]}>
              {statusConfig.label}
            </Text>
          </View>
        </View>
        {vacation.reviewerObservation && (
          <View style={styles.reviewedCard}>
            <Text style={styles.reviewedLabel}>Observação do revisor</Text>
            <Text style={styles.reviewedText}>
              {vacation.reviewerObservation}
            </Text>
          </View>
        )}
      </View>

      {vacation.observation && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Observação do Solicitante</Text>
          <Text style={styles.observationText}>{vacation.observation}</Text>
        </View>
      )}

      {isPending && (
        <View style={styles.actionCard}>
          <Text style={styles.inputLabel}>Observação (opcional)</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Adicione uma observação sobre sua decisão..."
            placeholderTextColor={colors.textMuted}
            value={observation}
            onChangeText={setObservation}
            multiline
            numberOfLines={4}
            editable={!isProcessing}
          />

          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[
                styles.rejectButton,
                isProcessing && styles.disabledButton,
              ]}
              onPress={handleReject}
              disabled={isProcessing}
            >
              {isRejecting ? (
                <ActivityIndicator size="small" color={colors.error} />
              ) : (
                <>
                  <Ionicons
                    name="close-circle-outline"
                    size={20}
                    color={colors.error}
                  />
                  <Text style={styles.rejectButtonText}>Reprovar</Text>
                </>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.approveButton,
                isProcessing && styles.disabledButton,
              ]}
              onPress={handleApprove}
              disabled={isProcessing}
            >
              {isApproving ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <>
                  <Ionicons
                    name="checkmark-circle-outline"
                    size={20}
                    color="#fff"
                  />
                  <Text style={styles.approveButtonText}>Aprovar</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScreenTemplate>
  );
}
