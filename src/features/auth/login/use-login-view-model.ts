import { useRouter } from "expo-router";
import { useForm } from "react-hook-form";

import { useLoginMutation } from "@/mutations/auth/use-login-mutation";

type LoginFormData = {
  email: string;
  password: string;
};

export function useLoginViewModel() {
  const router = useRouter();
  const loginMutation = useLoginMutation();

  const form = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange",
  });

  const isLoading = loginMutation.isPending;
  const error = loginMutation.error?.message ?? null;

  const handleLogin = form.handleSubmit((data) => {
    loginMutation.mutate(
      { email: data.email.trim(), password: data.password },
      {
        onSuccess: (response) => {
          const userRole = response.user.role;

          if (userRole === "admin") {
            router.replace("/(private)/(admin)");
          } else if (userRole === "manager") {
            router.replace("/(private)/(manager)");
          } else {
            router.replace("/(private)/(employee)");
          }
        },
      }
    );
  });

  const clearError = () => {
    loginMutation.reset();
  };

  const handleNavigateToRegister = () => {
    router.push("/(public)/register");
  };

  return {
    form,
    isLoading,
    error,
    handleLogin,
    clearError,
    handleNavigateToRegister,
  };
}
