import { StyleSheet } from "react-native";

import { colors } from "@/lib/colors";

export const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 64,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textMuted,
    marginBottom: 16,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  dateRowLast: {
    borderBottomWidth: 0,
  },
  dateIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  dateInfo: {
    flex: 1,
  },
  dateLabel: {
    fontSize: 12,
    color: colors.textMuted,
  },
  dateValue: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
    marginTop: 2,
  },
  durationBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  durationText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusPending: {
    backgroundColor: colors.warningLight,
  },
  statusApproved: {
    backgroundColor: colors.successLight,
  },
  statusRejected: {
    backgroundColor: colors.errorLight,
  },
  statusText: {
    fontSize: 14,
    fontWeight: "600",
  },
  statusTextPending: {
    color: colors.warning,
  },
  statusTextApproved: {
    color: colors.success,
  },
  statusTextRejected: {
    color: colors.error,
  },
  observationText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  observationEmpty: {
    fontSize: 14,
    color: colors.textMuted,
    fontStyle: "italic",
  },
  reviewerCard: {
    backgroundColor: colors.background,
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
  },
  reviewerLabel: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 4,
  },
  reviewerText: {
    fontSize: 14,
    color: colors.text,
  },
});
