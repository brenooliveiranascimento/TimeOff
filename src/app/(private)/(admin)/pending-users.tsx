import {
  PendingUsersView,
  usePendingUsersViewModel,
} from "@/features/admin/pending-users";

export default function PendingUsersScreen() {
  const viewModel = usePendingUsersViewModel();
  return <PendingUsersView {...viewModel} />;
}
