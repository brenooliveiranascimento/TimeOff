import { useState, useRef } from "react";
import {
  View,
  TextInput,
  Text,
  TextInputProps,
  TouchableOpacity,
  Pressable,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onLeftIconPress?: () => void;
  onRightIconPress?: () => void;
  mask?: (value: string) => string;
  required?: boolean;
  isError?: boolean;
  isDisabled?: boolean;
}

const colors = {
  primary: "#0a7ea4",
  background: "#f9f9f9",
  border: "#e0e0e0",
  borderFocused: "#0a7ea4",
  borderError: "#dc2626",
  text: "#333",
  label: "#333",
  placeholder: "#999",
  error: "#dc2626",
  errorBackground: "#fee2e2",
  disabled: "#f5f5f5",
  disabledText: "#999",
  icon: "#666",
  iconFocused: "#0a7ea4",
  iconError: "#dc2626",
};

export function AppInput({
  label,
  error,
  leftIcon,
  rightIcon,
  onLeftIconPress,
  onRightIconPress,
  isError,
  isDisabled,
  editable = true,
  onFocus,
  onBlur,
  mask,
  secureTextEntry = false,
  required = false,
  onChangeText,
  ...textInputProps
}: AppInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const hasError = isError || !!error;
  const isInputDisabled = isDisabled || !editable;
  const isPasswordField = secureTextEntry;
  const shouldShowPassword = isPasswordField && showPassword;
  const shouldShowPasswordToggle = isPasswordField;

  const handleFocus = (e: Parameters<NonNullable<TextInputProps["onFocus"]>>[0]) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: Parameters<NonNullable<TextInputProps["onBlur"]>>[0]) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const getIconColor = () => {
    if (isInputDisabled) return colors.disabledText;
    if (hasError) return colors.iconError;
    if (isFocused) return colors.iconFocused;
    if (textInputProps.value) return colors.iconFocused;
    return colors.icon;
  };

  const handleWrapperPress = () => {
    inputRef.current?.focus();
  };

  const handlePasswordToggle = () => {
    setShowPassword(!showPassword);
  };

  const handleChangeText = (text: string) => {
    if (mask) {
      onChangeText?.(mask(text));
    } else {
      onChangeText?.(text);
    }
  };

  const getBorderColor = () => {
    if (hasError) return colors.borderError;
    if (isFocused) return colors.borderFocused;
    return colors.border;
  };

  return (
    <View style={styles.container}>
      {label && (
        <View style={styles.labelContainer}>
          <Text style={styles.label}>{label}</Text>
          {required && <Text style={styles.required}>*</Text>}
        </View>
      )}

      <Pressable
        onPress={handleWrapperPress}
        style={[
          styles.wrapper,
          { borderColor: getBorderColor() },
          isInputDisabled && styles.wrapperDisabled,
        ]}
      >
        {leftIcon && (
          <TouchableOpacity
            onPress={onLeftIconPress}
            disabled={!onLeftIconPress || isInputDisabled}
            activeOpacity={0.7}
            style={styles.leftIconContainer}
          >
            <Ionicons name={leftIcon} size={22} color={getIconColor()} />
          </TouchableOpacity>
        )}

        <TextInput
          ref={inputRef}
          style={[styles.input, isInputDisabled && styles.inputDisabled]}
          placeholderTextColor={colors.placeholder}
          editable={!isInputDisabled}
          onFocus={handleFocus}
          onBlur={handleBlur}
          secureTextEntry={isPasswordField && !shouldShowPassword}
          onChangeText={handleChangeText}
          {...textInputProps}
        />

        {shouldShowPasswordToggle && (
          <TouchableOpacity
            onPress={handlePasswordToggle}
            disabled={isInputDisabled}
            activeOpacity={0.7}
            style={styles.rightIconContainer}
          >
            <Ionicons
              name={shouldShowPassword ? "eye-off-outline" : "eye-outline"}
              size={22}
              color={getIconColor()}
            />
          </TouchableOpacity>
        )}

        {rightIcon && !shouldShowPasswordToggle && (
          <TouchableOpacity
            onPress={onRightIconPress}
            disabled={!onRightIconPress || isInputDisabled}
            activeOpacity={0.7}
            style={styles.rightIconContainer}
          >
            <Ionicons name={rightIcon} size={22} color={getIconColor()} />
          </TouchableOpacity>
        )}
      </Pressable>

      {error && (
        <View style={styles.errorContainer}>
          <Ionicons
            name="alert-circle-outline"
            size={16}
            color={colors.error}
          />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  labelContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.label,
  },
  required: {
    color: colors.error,
    marginLeft: 4,
  },
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.background,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  wrapperDisabled: {
    backgroundColor: colors.disabled,
  },
  leftIconContainer: {
    marginRight: 8,
  },
  rightIconContainer: {
    marginLeft: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
  },
  inputDisabled: {
    color: colors.disabledText,
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    gap: 4,
  },
  errorText: {
    color: colors.error,
    fontSize: 12,
  },
});
