import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";
import { apiRegister } from "@/services/api";

export default function RegisterScreen() {
  const colors = useColors();
  const { login } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleRegister() {
    if (!name || !email || !phone || !password) {
      setError("Preencha todos os campos");
      return;
    }
    if (password.length < 6) {
      setError("A senha deve ter no mínimo 6 caracteres");
      return;
    }
    setError("");
    setLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      const { user } = await apiRegister({
        name,
        email,
        phone,
        password,
        userType: "client",
      });
      await login({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        userType: user.userType as "client" | "provider",
        avatarColor: user.avatarColor,
        initials: user.initials,
        profession: user.profession,
      });
      router.replace("/(auth)/profile-type");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Erro ao criar conta");
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={[
          styles.container,
          {
            paddingTop: Platform.OS === "web" ? 67 + 20 : 60,
            paddingBottom: 40,
          },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Criar conta</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Junte-se a milhares de profissionais e clientes
          </Text>
        </View>

        {error ? (
          <View style={[styles.errorBox, { backgroundColor: colors.destructiveLight }]}>
            <Feather name="alert-circle" size={14} color={colors.destructive} />
            <Text style={[styles.errorText, { color: colors.destructive }]}>{error}</Text>
          </View>
        ) : null}

        <View style={styles.form}>
          {([
            { key: "name", label: "Nome completo", icon: "user" as const, placeholder: "Seu nome", value: name, setter: setName, type: "default" as const },
            { key: "email", label: "E-mail", icon: "mail" as const, placeholder: "seu@email.com", value: email, setter: setEmail, type: "email-address" as const },
            { key: "phone", label: "Celular", icon: "phone" as const, placeholder: "(11) 99999-9999", value: phone, setter: setPhone, type: "phone-pad" as const },
          ]).map((field) => (
            <View key={field.key} style={styles.field}>
              <Text style={[styles.label, { color: colors.text }]}>{field.label}</Text>
              <View style={[styles.inputWrapper, { borderColor: colors.border, backgroundColor: colors.card }]}>
                <Feather name={field.icon} size={18} color={colors.mutedForeground} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  value={field.value}
                  onChangeText={field.setter}
                  placeholder={field.placeholder}
                  placeholderTextColor={colors.mutedForeground}
                  keyboardType={field.type}
                  autoCapitalize={field.key === "name" ? "words" : "none"}
                />
              </View>
            </View>
          ))}

          <View style={styles.field}>
            <Text style={[styles.label, { color: colors.text }]}>Senha</Text>
            <View style={[styles.inputWrapper, { borderColor: colors.border, backgroundColor: colors.card }]}>
              <Feather name="lock" size={18} color={colors.mutedForeground} />
              <TextInput
                style={[styles.input, { color: colors.text }]}
                value={password}
                onChangeText={setPassword}
                placeholder="Mínimo 6 caracteres"
                placeholderTextColor={colors.mutedForeground}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword((p) => !p)}>
                <Feather name={showPassword ? "eye-off" : "eye"} size={18} color={colors.mutedForeground} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.registerBtn,
            { backgroundColor: colors.primary, opacity: pressed ? 0.9 : 1 },
          ]}
          onPress={handleRegister}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.registerBtnText}>Criar conta</Text>
          )}
        </Pressable>

        <View style={styles.loginRow}>
          <Text style={[styles.loginText, { color: colors.textSecondary }]}>
            Já tem uma conta?
          </Text>
          <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
            <Text style={[styles.loginLink, { color: colors.primary }]}>Entrar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 24, gap: 20, flexGrow: 1 },
  backBtn: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  header: { gap: 6 },
  title: { fontFamily: "Inter_700Bold", fontSize: 28, letterSpacing: -0.5 },
  subtitle: { fontFamily: "Inter_400Regular", fontSize: 15 },
  errorBox: { flexDirection: "row", alignItems: "center", gap: 8, padding: 12, borderRadius: 10 },
  errorText: { fontFamily: "Inter_400Regular", fontSize: 13 },
  form: { gap: 14 },
  field: { gap: 6 },
  label: { fontFamily: "Inter_500Medium", fontSize: 14 },
  inputWrapper: { flexDirection: "row", alignItems: "center", borderWidth: 1.5, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 13, gap: 10 },
  input: { flex: 1, fontFamily: "Inter_400Regular", fontSize: 16 },
  registerBtn: { borderRadius: 14, paddingVertical: 16, alignItems: "center", marginTop: 4 },
  registerBtnText: { color: "#FFFFFF", fontFamily: "Inter_700Bold", fontSize: 17 },
  loginRow: { flexDirection: "row", justifyContent: "center", gap: 5 },
  loginText: { fontFamily: "Inter_400Regular", fontSize: 14 },
  loginLink: { fontFamily: "Inter_600SemiBold", fontSize: 14 },
});
