import { StyleSheet } from "react-native";

import { colors } from "@/lib/colors";

export const styles = StyleSheet.create({
  footer: {
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  footerLink: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: "600",
  },
  errorContainer: {
    backgroundColor: colors.errorLight,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  errorText: {
    color: colors.error,
    fontSize: 14,
    textAlign: "center",
  },
  successContainer: {
    backgroundColor: colors.successLight,
    borderRadius: 8,
    padding: 16,
    marginBottom: 8,
    alignItems: "center",
  },
  successText: {
    color: colors.success,
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
  },
  successTitle: {
    color: colors.success,
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
