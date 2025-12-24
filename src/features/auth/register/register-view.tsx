import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppInputController } from "@/components/molecules/app-input";
import { FormTemplate } from "@/components/templates";
import { colors } from "@/lib/colors";

import type { useRegisterViewModel } from "./use-register-view-model";
import { styles } from "./styles";

type RegisterViewProps = ReturnType<typeof useRegisterViewModel>;

export function RegisterView({
  form,
  isLoading,
  isSuccess,
  error,
  handleRegister,
  handleGoToLogin,
  clearError,
}: RegisterViewProps) {
  const isFormValid = form.formState.isValid;

  if (isSuccess) {
    return (
      <FormTemplate
        title="Cadastro Realizado!"
        subtitle=""
        submitLabel="Ir para Login"
        onSubmit={handleGoToLogin}
      >
        <View style={styles.successContainer}>
          <Ionicons name="checkmark-circle" size={48} color={colors.success} />
          <Text style={styles.successTitle}>Conta criada com sucesso!</Text>
          <Text style={styles.successText}>
            Sua conta foi criada e está aguardando aprovação de um gestor ou
            administrador. Você receberá acesso assim que for aprovado.
          </Text>
        </View>
      </FormTemplate>
    );
  }

  return (
    <FormTemplate
      title="Criar Conta"
      subtitle="Cadastre-se como colaborador"
      submitLabel="Cadastrar"
      isSubmitting={isLoading}
      isSubmitDisabled={!isFormValid}
      onSubmit={handleRegister}
      footer={
        <View style={styles.footer}>
          <Text style={styles.footerText}>Já tem uma conta?</Text>
          <TouchableOpacity onPress={handleGoToLogin}>
            <Text style={styles.footerLink}>Fazer login</Text>
          </TouchableOpacity>
        </View>
      }
    >
      <AppInputController
        control={form.control}
        name="name"
        label="Nome completo"
        placeholder="Seu nome"
        autoCapitalize="words"
        autoCorrect={false}
        leftIcon="person-outline"
        required
        onValueChange={() => {
          if (error) clearError();
        }}
      />

      <AppInputController
        control={form.control}
        name="email"
        label="E-mail"
        placeholder="seu@email.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        leftIcon="mail-outline"
        required
        onValueChange={() => {
          if (error) clearError();
        }}
      />

      <AppInputController
        control={form.control}
        name="password"
        label="Senha"
        placeholder="Mínimo 6 caracteres"
        secureTextEntry
        autoCapitalize="none"
        leftIcon="lock-closed-outline"
        required
        onValueChange={() => {
          if (error) clearError();
        }}
      />

      <AppInputController
        control={form.control}
        name="confirmPassword"
        label="Confirmar senha"
        placeholder="Digite a senha novamente"
        secureTextEntry
        autoCapitalize="none"
        leftIcon="lock-closed-outline"
        required
        onValueChange={() => {
          if (error) clearError();
          form.clearErrors("confirmPassword");
        }}
      />

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {form.formState.errors.confirmPassword && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            {form.formState.errors.confirmPassword.message}
          </Text>
        </View>
      )}
    </FormTemplate>
  );
}
