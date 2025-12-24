import { Control, Controller, FieldValues, Path } from "react-hook-form";

import { AppInput, AppInputProps } from "./app-input";

interface AppInputControllerProps<T extends FieldValues>
  extends Omit<AppInputProps, "value" | "onChangeText" | "error"> {
  control: Control<T>;
  name: Path<T>;
  required?: boolean;
  onValueChange?: (text: string) => void;
}

export function AppInputController<T extends FieldValues>({
  control,
  name,
  mask,
  required = false,
  onValueChange,
  ...rest
}: AppInputControllerProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange, onBlur, value },
        fieldState: { error },
        formState: { isSubmitting },
      }) => (
        <AppInput
          value={value?.toString() ?? ""}
          onChangeText={(text) => {
            const processedText = mask ? mask(text) : text;
            onChange(processedText);
            onValueChange?.(processedText);
          }}
          onBlur={onBlur}
          error={error?.message}
          isError={!!error}
          isDisabled={isSubmitting || rest.isDisabled}
          editable={!isSubmitting && rest.editable !== false}
          mask={mask}
          required={required}
          {...rest}
        />
      )}
    />
  );
}
