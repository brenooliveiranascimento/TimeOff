import {
  AdminHomeView,
  useAdminHomeViewModel,
} from "@/features/admin/home";

export default function AdminDashboardScreen() {
  const viewModel = useAdminHomeViewModel();
  return <AdminHomeView {...viewModel} />;
}
