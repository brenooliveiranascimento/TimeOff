import {
  ManagerHomeView,
  useManagerHomeViewModel,
} from "@/features/manager/home";

export default function ManagerDashboardScreen() {
  const viewModel = useManagerHomeViewModel();
  return <ManagerHomeView {...viewModel} />;
}
