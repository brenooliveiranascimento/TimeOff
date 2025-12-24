import { useLocalSearchParams } from "expo-router";

import {
  VacationDetailsView,
  useVacationDetailsViewModel,
} from "@/features/admin/vacation-details";

export default function AdminVacationReviewScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const viewModel = useVacationDetailsViewModel(id);
  return <VacationDetailsView {...viewModel} />;
}
