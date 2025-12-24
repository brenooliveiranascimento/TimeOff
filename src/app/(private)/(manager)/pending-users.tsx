import {
  ManagerPendingUsersView,
  useManagerPendingUsersViewModel,
} from "@/features/manager/pending-users";

export default function PendingUsersScreen() {
  const viewModel = useManagerPendingUsersViewModel();
  return <ManagerPendingUsersView {...viewModel} />;
}
