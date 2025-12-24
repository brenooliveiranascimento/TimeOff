import { ReactNode } from "react";
import { View, ScrollView, StyleSheet, RefreshControl } from "react-native";

import { colors } from "@/lib/colors";

type ScreenTemplateProps = {
  children: ReactNode;
  scrollable?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
};

export function ScreenTemplate({
  children,
  scrollable = true,
  refreshing = false,
  onRefresh,
}: ScreenTemplateProps) {
  if (scrollable) {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          onRefresh ? (
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          ) : undefined
        }
      >
        {children}
      </ScrollView>
    );
  }

  return <View style={[styles.container, styles.content]}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
  },
});
