import { ME_QUERY_KEY } from "@/queries/auth/use-me-query";
import type { LoginRequest } from "@/server";
import { login } from "@/services/auth.service";
import { useAuthStore } from "@/store";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useLoginMutation() {
  const queryClient = useQueryClient();
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: (request: LoginRequest) => login(request),
    onSuccess: (data) => {
      setAuth(data.user, data.token);
      queryClient.setQueryData(ME_QUERY_KEY, data.user);
    },
    onError: (error) => {
      console.error(JSON.stringify(error, null, 2));
    },
  });
}
