import { HistoryView, useHistoryViewModel } from "@/features/employee/history";

export default function VacationHistoryScreen() {
  const viewModel = useHistoryViewModel();
  return <HistoryView {...viewModel} />;
}
