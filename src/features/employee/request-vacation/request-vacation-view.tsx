import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Controller } from "react-hook-form";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
  Modal,
} from "react-native";

import { ScreenTemplate } from "@/components/templates";
import { colors } from "@/lib/colors";

import { styles } from "./styles";
import type { useRequestVacationViewModel } from "./use-request-vacation-view-model";

type RequestVacationViewProps = ReturnType<typeof useRequestVacationViewModel>;

function formatDate(date: Date | null): string {
  if (!date) return "";
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function RequestVacationView({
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
}: RequestVacationViewProps) {
  const renderDatePicker = (
    visible: boolean,
    value: Date | null,
    minimumDate: Date,
    onClose: () => void,
    onSelect: (date: Date) => void
  ) => {
    if (Platform.OS === "ios") {
      return (
        <Modal visible={visible} transparent animationType="slide">
          <View
            style={{
              flex: 1,
              justifyContent: "flex-end",
              backgroundColor: "rgba(0,0,0,0.5)",
            }}
          >
            <View
              style={{
                backgroundColor: colors.card,
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
                padding: 20,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 10,
                }}
              >
                <TouchableOpacity onPress={onClose}>
                  <Text style={{ color: colors.error, fontSize: 16 }}>
                    Cancelar
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    onSelect(value || new Date());
                  }}
                >
                  <Text
                    style={{
                      color: colors.primary,
                      fontSize: 16,
                      fontWeight: "600",
                    }}
                  >
                    Confirmar
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={{ height: 320, width: "100%" }}>
                <DateTimePicker
                  value={value || new Date()}
                  mode="date"
                  display="inline"
                  minimumDate={minimumDate}
                  onChange={(_, selectedDate) => {
                    if (selectedDate) {
                      form.setValue(
                        startDate === value ? "startDate" : "endDate",
                        selectedDate
                      );
                    }
                  }}
                  themeVariant="light"
                  style={{ flex: 1 }}
                />
              </View>
            </View>
          </View>
        </Modal>
      );
    }

    if (visible) {
      return (
        <DateTimePicker
          value={value || new Date()}
          mode="date"
          display="default"
          minimumDate={minimumDate}
          onChange={(_, selectedDate) => {
            onClose();
            if (selectedDate) {
              onSelect(selectedDate);
            }
          }}
        />
      );
    }

    return null;
  };

  return (
    <ScreenTemplate>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Período de Férias</Text>

        <TouchableOpacity
          style={[styles.dateButton, isSubmitting && styles.dateButtonDisabled]}
          onPress={handleOpenStartDatePicker}
          disabled={isSubmitting}
        >
          <Ionicons
            name="calendar-outline"
            size={24}
            color={colors.primary}
            style={styles.dateIcon}
          />
          <View style={styles.dateContent}>
            <Text style={styles.dateLabel}>Data de início</Text>
            {startDate ? (
              <Text style={styles.dateValue}>{formatDate(startDate)}</Text>
            ) : (
              <Text style={styles.datePlaceholder}>Selecione a data</Text>
            )}
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={colors.textMuted}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.dateButton,
            !startDate && styles.dateButtonDisabled,
            isSubmitting && styles.dateButtonDisabled,
          ]}
          onPress={handleOpenEndDatePicker}
          disabled={!startDate || isSubmitting}
        >
          <Ionicons
            name="calendar-outline"
            size={24}
            color={colors.primary}
            style={styles.dateIcon}
          />
          <View style={styles.dateContent}>
            <Text style={styles.dateLabel}>Data de término</Text>
            {endDate ? (
              <Text style={styles.dateValue}>{formatDate(endDate)}</Text>
            ) : (
              <Text style={styles.datePlaceholder}>Selecione a data</Text>
            )}
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={colors.textMuted}
          />
        </TouchableOpacity>

        {days > 0 && (
          <View style={styles.durationContainer}>
            <Text style={styles.durationNumber}>{days}</Text>
            <Text style={styles.durationLabel}>
              {days === 1 ? "dia" : "dias"} de férias
            </Text>
          </View>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Observação (opcional)</Text>
        <Controller
          control={form.control}
          name="observation"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.observationInput}
              placeholder="Adicione uma observação..."
              placeholderTextColor={colors.textMuted}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              editable={!isSubmitting}
              scrollEnabled={false}
            />
          )}
        />
      </View>

      <TouchableOpacity
        style={[
          styles.submitButton,
          (!isFormValid || isSubmitting) && styles.submitButtonDisabled,
        ]}
        onPress={handleSubmit}
        disabled={!isFormValid || isSubmitting}
      >
        {isSubmitting ? (
          <ActivityIndicator size="small" color="#fff" />
        ) : (
          <>
            <Ionicons name="send-outline" size={20} color="#fff" />
            <Text style={styles.submitButtonText}>Enviar Solicitação</Text>
          </>
        )}
      </TouchableOpacity>

      {renderDatePicker(
        showStartDatePicker,
        startDate,
        new Date(),
        handleCloseStartDatePicker,
        handleSelectStartDate
      )}

      {renderDatePicker(
        showEndDatePicker,
        endDate,
        minEndDate,
        handleCloseEndDatePicker,
        handleSelectEndDate
      )}
    </ScreenTemplate>
  );
}
