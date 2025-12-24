import { Stack } from "expo-router";

export default function PrivateLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(employee)" />
      <Stack.Screen name="(manager)" />
      <Stack.Screen name="(admin)" />
    </Stack>
  );
}
