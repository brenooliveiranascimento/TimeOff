import {
  PendingVacationsView,
  usePendingVacationsViewModel,
} from "@/features/admin/pending-vacations";

export default function PendingVacationsScreen() {
  const viewModel = usePendingVacationsViewModel();
  return <PendingVacationsView {...viewModel} />;
}
