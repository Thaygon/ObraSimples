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
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

const CATEGORIES = [
  "Eletricista", "Encanador", "Pedreiro", "Pintor",
  "Faxineiro", "Marceneiro", "Técnico AC", "Jardineiro",
  "Mecânico", "Técnico TI", "Designer", "Entregador",
];

const URGENCY_OPTIONS = [
  { key: "imediato", label: "Imediato", icon: "zap" as const, desc: "Em até 2h" },
  { key: "agendado", label: "Agendado", icon: "calendar" as const, desc: "Escolher data" },
];

export default function ServiceRequestScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [urgency, setUrgency] = useState("agendado");
  const [budget, setBudget] = useState("");
  const [loading, setLoading] = useState(false);
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  async function handleSubmit() {
    if (!category || !title || !description) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }
    setLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    await new Promise((r) => setTimeout(r, 1200));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setLoading(false);
    router.back();
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View
        style={[
          styles.header,
          {
            backgroundColor: colors.card,
            borderBottomColor: colors.border,
            paddingTop: topPadding + 12,
          },
        ]}
      >
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="x" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Solicitar Serviço
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 100 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Tipo de serviço
          </Text>
          <View style={styles.categoriesGrid}>
            {CATEGORIES.map((cat) => (
              <Pressable
                key={cat}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setCategory(cat);
                }}
                style={[
                  styles.categoryChip,
                  {
                    backgroundColor: category === cat ? colors.primary : colors.card,
                    borderColor: category === cat ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    { color: category === cat ? "#FFFFFF" : colors.text },
                  ]}
                >
                  {cat}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Urgência</Text>
          <View style={styles.urgencyRow}>
            {URGENCY_OPTIONS.map((opt) => (
              <Pressable
                key={opt.key}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setUrgency(opt.key);
                }}
                style={[
                  styles.urgencyCard,
                  {
                    backgroundColor: urgency === opt.key ? colors.primaryLight : colors.card,
                    borderColor: urgency === opt.key ? colors.primary : colors.border,
                    borderWidth: urgency === opt.key ? 2 : 1,
                  },
                ]}
              >
                <Feather
                  name={opt.icon}
                  size={22}
                  color={urgency === opt.key ? colors.primary : colors.mutedForeground}
                />
                <Text style={[styles.urgencyLabel, { color: urgency === opt.key ? colors.primary : colors.text }]}>
                  {opt.label}
                </Text>
                <Text style={[styles.urgencyDesc, { color: colors.mutedForeground }]}>
                  {opt.desc}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Detalhes</Text>

          <View style={styles.field}>
            <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Título</Text>
            <View style={[styles.inputWrapper, { borderColor: colors.border, backgroundColor: colors.card }]}>
              <TextInput
                style={[styles.input, { color: colors.text }]}
                value={title}
                onChangeText={setTitle}
                placeholder="Ex: Vazamento na pia da cozinha"
                placeholderTextColor={colors.mutedForeground}
              />
            </View>
          </View>

          <View style={styles.field}>
            <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Descrição</Text>
            <View style={[styles.inputWrapper, { borderColor: colors.border, backgroundColor: colors.card, minHeight: 100 }]}>
              <TextInput
                style={[styles.input, { color: colors.text, textAlignVertical: "top" }]}
                value={description}
                onChangeText={setDescription}
                placeholder="Descreva o problema em detalhes..."
                placeholderTextColor={colors.mutedForeground}
                multiline
                numberOfLines={4}
              />
            </View>
          </View>

          <View style={styles.field}>
            <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
              Orçamento estimado (opcional)
            </Text>
            <View style={[styles.inputWrapper, { borderColor: colors.border, backgroundColor: colors.card }]}>
              <Text style={[styles.currency, { color: colors.textSecondary }]}>R$</Text>
              <TextInput
                style={[styles.input, { color: colors.text }]}
                value={budget}
                onChangeText={setBudget}
                placeholder="0,00"
                placeholderTextColor={colors.mutedForeground}
                keyboardType="numeric"
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Localização</Text>
          <TouchableOpacity
            style={[styles.locationPicker, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Feather name="map-pin" size={18} color={colors.primary} />
            <Text style={[styles.locationText, { color: colors.primary }]}>
              Usar minha localização atual
            </Text>
            <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
          </TouchableOpacity>
        </View>

        <View style={[styles.tip, { backgroundColor: colors.primaryLight }]}>
          <Feather name="info" size={16} color={colors.primary} />
          <Text style={[styles.tipText, { color: colors.primary }]}>
            Após enviar, profissionais próximos serão notificados e poderão enviar propostas em minutos.
          </Text>
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            backgroundColor: colors.card,
            borderTopColor: colors.border,
            paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 16),
          },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.submitBtn,
            {
              backgroundColor: category && title && description ? colors.accent : colors.muted,
              opacity: pressed ? 0.9 : 1,
            },
          ]}
          onPress={handleSubmit}
          disabled={loading || !category || !title || !description}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Feather name="send" size={18} color="#FFFFFF" />
              <Text style={styles.submitText}>Publicar solicitação</Text>
            </>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingBottom: 14, borderBottomWidth: 1 },
  backBtn: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontFamily: "Inter_700Bold", fontSize: 17 },
  content: { padding: 16, gap: 0 },
  section: { marginBottom: 24 },
  sectionTitle: { fontFamily: "Inter_700Bold", fontSize: 16, marginBottom: 12 },
  categoriesGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  categoryChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  categoryText: { fontFamily: "Inter_500Medium", fontSize: 13 },
  urgencyRow: { flexDirection: "row", gap: 12 },
  urgencyCard: { flex: 1, borderRadius: 14, padding: 14, alignItems: "center", gap: 6 },
  urgencyLabel: { fontFamily: "Inter_600SemiBold", fontSize: 14 },
  urgencyDesc: { fontFamily: "Inter_400Regular", fontSize: 12 },
  field: { marginBottom: 12 },
  fieldLabel: { fontFamily: "Inter_500Medium", fontSize: 13, marginBottom: 6 },
  inputWrapper: { borderWidth: 1.5, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 13, flexDirection: "row", alignItems: "center" },
  input: { flex: 1, fontFamily: "Inter_400Regular", fontSize: 15 },
  currency: { fontFamily: "Inter_500Medium", fontSize: 15, marginRight: 4 },
  locationPicker: { flexDirection: "row", alignItems: "center", gap: 10, borderWidth: 1.5, borderRadius: 12, padding: 14 },
  locationText: { flex: 1, fontFamily: "Inter_500Medium", fontSize: 14 },
  tip: { borderRadius: 12, padding: 12, flexDirection: "row", alignItems: "flex-start", gap: 10, marginBottom: 8 },
  tipText: { fontFamily: "Inter_400Regular", fontSize: 13, flex: 1, lineHeight: 18 },
  footer: { paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1 },
  submitBtn: { borderRadius: 14, paddingVertical: 16, alignItems: "center", flexDirection: "row", justifyContent: "center", gap: 8 },
  submitText: { color: "#FFFFFF", fontFamily: "Inter_700Bold", fontSize: 17 },
});
