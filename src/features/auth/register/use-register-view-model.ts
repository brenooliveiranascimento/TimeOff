import { useState } from "react";
import { useRouter } from "expo-router";
import { useForm } from "react-hook-form";

import { useRegisterMutation } from "@/mutations/auth/use-register-mutation";

type RegisterFormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export function useRegisterViewModel() {
  const router = useRouter();
  const registerMutation = useRegisterMutation();
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<RegisterFormData>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onChange",
  });

  const isLoading = registerMutation.isPending;
  const error = registerMutation.error?.message ?? null;

  const handleRegister = form.handleSubmit((data) => {
    if (data.password !== data.confirmPassword) {
      form.setError("confirmPassword", {
        message: "As senhas não conferem",
      });
      return;
    }

    registerMutation.mutate(
      {
        name: data.name.trim(),
        email: data.email.trim(),
        password: data.password,
      },
      {
        onSuccess: () => {
          setIsSuccess(true);
        },
      }
    );
  });

  const handleGoToLogin = () => {
    router.back();
  };

  const clearError = () => {
    registerMutation.reset();
  };

  return {
    form,
    isLoading,
    isSuccess,
    error,
    handleRegister,
    handleGoToLogin,
    clearError,
  };
}
