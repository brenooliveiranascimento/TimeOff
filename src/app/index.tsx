import { Redirect } from "expo-router";

import { authSelectors, useAuthStore } from "@/store";

export default function IndexScreen() {
  const isAuthenticated = useAuthStore(authSelectors.isAuthenticated);
  const role = useAuthStore(authSelectors.role);
  console.log(role);
  if (!isAuthenticated) {
    return <Redirect href="/(public)/login" />;
  }

  if (role === "admin") {
    return <Redirect href="/(private)/(admin)" />;
  }

  if (role === "manager") {
    return <Redirect href="/(private)/(manager)" />;
  }

  return <Redirect href="/(private)/(employee)" />;
}
