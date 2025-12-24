import { useLocalSearchParams } from "expo-router";

import {
  ManagerVacationDetailsView,
  useManagerVacationDetailsViewModel,
} from "@/features/manager/vacation-details";

export default function ReviewVacationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const viewModel = useManagerVacationDetailsViewModel(id);
  return <ManagerVacationDetailsView {...viewModel} />;
}
