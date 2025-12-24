import { StyleSheet, Platform } from "react-native";

export const styles = StyleSheet.create({
  footer: {
    alignItems: "center",
    gap: 16,
  },
  registerContainer: {
    alignItems: "center",
  },
  registerText: {
    fontSize: 14,
    color: "#666",
  },
  registerLink: {
    fontSize: 14,
    color: "#0a7ea4",
    fontWeight: "600",
    marginTop: 4,
  },
  testCredentials: {
    alignItems: "center",
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    width: "100%",
  },
  footerText: {
    fontSize: 12,
    color: "#999",
    marginBottom: 4,
  },
  footerCredentials: {
    fontSize: 11,
    color: "#bbb",
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },
  errorContainer: {
    backgroundColor: "#fee2e2",
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  errorText: {
    color: "#dc2626",
    fontSize: 14,
    textAlign: "center",
  },
});
