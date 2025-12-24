import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "expo-router";

import { useCreateVacationMutation } from "@/mutations/vacations/use-create-vacation-mutation";

type VacationFormData = {
  startDate: Date | null;
  endDate: Date | null;
  observation: string;
};

export function useRequestVacationViewModel() {
  const router = useRouter();
  const createVacationMutation = useCreateVacationMutation();

  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);

  const form = useForm<VacationFormData>({
    defaultValues: {
      startDate: null,
      endDate: null,
      observation: "",
    },
    mode: "onChange",
  });

  const startDate = form.watch("startDate");
  const endDate = form.watch("endDate");

  const calculateDays = (): number => {
    if (!startDate || !endDate) return 0;
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  };

  const days = calculateDays();

  const isFormValid = !!startDate && !!endDate && startDate < endDate;
  const isSubmitting = createVacationMutation.isPending;

  const handleOpenStartDatePicker = () => {
    setShowStartDatePicker(true);
  };

  const handleCloseStartDatePicker = () => {
    setShowStartDatePicker(false);
  };

  const handleSelectStartDate = (date: Date) => {
    form.setValue("startDate", date);
    setShowStartDatePicker(false);

    if (endDate && date >= endDate) {
      form.setValue("endDate", null);
    }
  };

  const handleOpenEndDatePicker = () => {
    setShowEndDatePicker(true);
  };

  const handleCloseEndDatePicker = () => {
    setShowEndDatePicker(false);
  };

  const handleSelectEndDate = (date: Date) => {
    form.setValue("endDate", date);
    setShowEndDatePicker(false);
  };

  const handleSubmit = form.handleSubmit((data) => {
    if (!data.startDate || !data.endDate) return;

    createVacationMutation.mutate(
      {
        startDate: data.startDate.toISOString(),
        endDate: data.endDate.toISOString(),
        observation: data.observation.trim() || undefined,
      },
      {
        onSuccess: () => {
          form.reset();
          router.back();
        },
      }
    );
  });

  const minEndDate = startDate
    ? new Date(startDate.getTime() + 24 * 60 * 60 * 1000)
    : new Date();

  return {
    form,
    startDate,
    endDate,
    days,
    isFormValid,
    isSubmitting,
    showStartDatePicker,
    showEndDatePicker,
    minEndDate,
    handleOpenStartDatePicker,
    handleCloseStartDatePicker,
    handleSelectStartDate,
    handleOpenEndDatePicker,
    handleCloseEndDatePicker,
    handleSelectEndDate,
    handleSubmit,
  };
}
