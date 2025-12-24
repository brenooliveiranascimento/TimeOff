import { useMutation } from "@tanstack/react-query";

import { register } from "@/services/auth.service";
import type { RegisterRequest } from "@/server";

export function useRegisterMutation() {
  return useMutation({
    mutationFn: (request: RegisterRequest) => register(request),
  });
}
