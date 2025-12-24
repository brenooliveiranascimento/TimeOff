import {
  EmployeeHomeView,
  useEmployeeHomeViewModel,
} from "@/features/employee/home";

export default function EmployeeDashboardScreen() {
  const viewModel = useEmployeeHomeViewModel();
  return <EmployeeHomeView {...viewModel} />;
}
