import { View, Text, TouchableOpacity } from "react-native";

import { AppInputController } from "@/components/molecules/app-input";
import { FormTemplate } from "@/components/templates";

import { styles } from "./styles";
import type { useLoginViewModel } from "./use-login-view-model";

type LoginViewProps = ReturnType<typeof useLoginViewModel>;

export function LoginView({
  form,
  isLoading,
  error,
  handleLogin,
  clearError,
  handleNavigateToRegister,
}: LoginViewProps) {
  const isFormValid = form.formState.isValid;

  return (
    <FormTemplate
      title="TimeOff"
      subtitle="Gestão de Férias"
      submitLabel="Entrar"
      isSubmitting={isLoading}
      isSubmitDisabled={!isFormValid}
      onSubmit={handleLogin}
      footer={
        <View style={styles.footer}>
          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>Não tem uma conta?</Text>
            <TouchableOpacity onPress={handleNavigateToRegister}>
              <Text style={styles.registerLink}>Cadastrar</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.testCredentials}>
            <Text style={styles.footerText}>Usuários de teste:</Text>
            <Text style={styles.footerCredentials}>
              admin@timeoff.com / admin123
            </Text>
            <Text style={styles.footerCredentials}>
              manager@timeoff.com / manager123
            </Text>
            <Text style={styles.footerCredentials}>
              employee@timeoff.com / employee123
            </Text>
          </View>
        </View>
      }
    >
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
        placeholder="••••••••"
        secureTextEntry
        autoCapitalize="none"
        leftIcon="lock-closed-outline"
        required
        onValueChange={() => {
          if (error) clearError();
        }}
      />

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
    </FormTemplate>
  );
}
