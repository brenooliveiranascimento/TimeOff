import { LoginView, useLoginViewModel } from "@/features/auth";

export default function LoginScreen() {
  const viewModel = useLoginViewModel();
  return <LoginView {...viewModel} />;
}
