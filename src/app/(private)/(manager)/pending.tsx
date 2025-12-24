import {
  ManagerPendingView,
  useManagerPendingViewModel,
} from "@/features/manager/pending";

export default function PendingRequestsScreen() {
  const viewModel = useManagerPendingViewModel();
  return <ManagerPendingView {...viewModel} />;
}
