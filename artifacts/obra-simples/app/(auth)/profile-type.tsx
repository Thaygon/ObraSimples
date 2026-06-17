import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";
import type { UserType } from "@/context/AppContext";

const PROFILE_OPTIONS = [
  {
    type: "client" as UserType,
    title: "Sou Cliente",
    description: "Quero encontrar profissionais qualificados para meus serviços",
    icon: "search" as const,
    gradient: ["#1B4FD8", "#0D3BB5"] as [string, string],
    features: ["Solicite serviços rapidamente", "Receba múltiplas propostas", "Pague com segurança"],
  },
  {
    type: "provider" as UserType,
    title: "Sou Profissional",
    description: "Quero oferecer meus serviços e aumentar minha renda",
    icon: "tool" as const,
    gradient: ["#F97316", "#EA580C"] as [string, string],
    features: ["Receba solicitações próximas", "Gerencie sua agenda", "Cresça sua reputação"],
  },
];

export default function ProfileTypeScreen() {
  const colors = useColors();
  const { updateUser } = useApp();
  const [selected, setSelected] = useState<UserType | null>(null);

  function handleSelect(type: UserType) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelected(type);
  }

  function handleContinue() {
    if (!selected) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    updateUser({ userType: selected });
    router.replace("/(tabs)");
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={[styles.container, { paddingTop: Platform.OS === "web" ? 67 : 0 }]}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            Como você quer usar o ObraSimples?
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Você pode mudar isso depois nas configurações
          </Text>
        </View>

        <View style={styles.options}>
          {PROFILE_OPTIONS.map((opt) => {
            const isSelected = selected === opt.type;
            return (
              <Pressable
                key={opt.type}
                onPress={() => handleSelect(opt.type)}
                style={({ pressed }) => [
                  styles.option,
                  {
                    borderColor: isSelected ? opt.gradient[0] : colors.border,
                    backgroundColor: colors.card,
                    borderWidth: isSelected ? 2 : 1,
                    opacity: pressed ? 0.95 : 1,
                    transform: [{ scale: pressed ? 0.98 : 1 }],
                  },
                ]}
              >
                <LinearGradient
                  colors={opt.gradient}
                  style={styles.optionIcon}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Feather name={opt.icon} size={28} color="#FFFFFF" />
                </LinearGradient>

                <View style={styles.optionInfo}>
                  <Text style={[styles.optionTitle, { color: colors.text }]}>
                    {opt.title}
                  </Text>
                  <Text style={[styles.optionDesc, { color: colors.textSecondary }]}>
                    {opt.description}
                  </Text>
                  <View style={styles.features}>
                    {opt.features.map((f, i) => (
                      <View key={i} style={styles.featureRow}>
                        <Feather name="check" size={13} color={opt.gradient[0]} />
                        <Text style={[styles.featureText, { color: colors.textSecondary }]}>
                          {f}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>

                {isSelected && (
                  <View style={[styles.checkBadge, { backgroundColor: opt.gradient[0] }]}>
                    <Feather name="check" size={14} color="#FFFFFF" />
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.continueBtn,
            {
              backgroundColor: selected ? colors.primary : colors.muted,
              opacity: pressed && selected ? 0.9 : 1,
            },
          ]}
          onPress={handleContinue}
          disabled={!selected}
        >
          <Text
            style={[
              styles.continueBtnText,
              { color: selected ? "#FFFFFF" : colors.mutedForeground },
            ]}
          >
            Continuar
          </Text>
          <Feather
            name="arrow-right"
            size={20}
            color={selected ? "#FFFFFF" : colors.mutedForeground}
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 24, paddingVertical: 24, gap: 28 },
  header: { gap: 8 },
  title: { fontFamily: "Inter_700Bold", fontSize: 26, letterSpacing: -0.5, lineHeight: 32 },
  subtitle: { fontFamily: "Inter_400Regular", fontSize: 14 },
  options: { gap: 16, flex: 1 },
  option: {
    borderRadius: 18,
    padding: 18,
    flexDirection: "row",
    gap: 16,
    alignItems: "flex-start",
    position: "relative",
  },
  optionIcon: {
    width: 58,
    height: 58,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  optionInfo: { flex: 1, gap: 6 },
  optionTitle: { fontFamily: "Inter_700Bold", fontSize: 18 },
  optionDesc: { fontFamily: "Inter_400Regular", fontSize: 13, lineHeight: 18 },
  features: { gap: 4, marginTop: 4 },
  featureRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  featureText: { fontFamily: "Inter_400Regular", fontSize: 12 },
  checkBadge: {
    position: "absolute",
    top: 14,
    right: 14,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  continueBtn: {
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  continueBtnText: { fontFamily: "Inter_700Bold", fontSize: 17 },
});
