import { RegisterView, useRegisterViewModel } from "@/features/auth";

export default function RegisterScreen() {
  const viewModel = useRegisterViewModel();
  return <RegisterView {...viewModel} />;
}
