import {
  RequestVacationView,
  useRequestVacationViewModel,
} from "@/features/employee/request-vacation";

export default function RequestVacationScreen() {
  const viewModel = useRequestVacationViewModel();
  return <RequestVacationView {...viewModel} />;
}
