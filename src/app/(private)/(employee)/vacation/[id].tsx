import { useLocalSearchParams } from "expo-router";

import {
  VacationDetailsView,
  useVacationDetailsViewModel,
} from "@/features/employee/vacation-details";

export default function VacationDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const viewModel = useVacationDetailsViewModel(id);
  return <VacationDetailsView {...viewModel} />;
}
