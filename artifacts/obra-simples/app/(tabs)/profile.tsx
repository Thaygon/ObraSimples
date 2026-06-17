import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { StarRating } from "@/components/StarRating";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const MENU_ITEMS = [
  { icon: "user" as const, label: "Editar perfil", action: "edit" },
  { icon: "briefcase" as const, label: "Meus serviços", action: "services" },
  { icon: "star" as const, label: "Avaliações recebidas", action: "reviews" },
  { icon: "credit-card" as const, label: "Carteira digital", action: "wallet" },
  { icon: "clock" as const, label: "Histórico", action: "history" },
  { icon: "bell" as const, label: "Notificações", action: "notifications" },
  { icon: "shield" as const, label: "Privacidade e segurança", action: "privacy" },
  { icon: "help-circle" as const, label: "Suporte", action: "help" },
  { icon: "log-out" as const, label: "Sair", action: "logout", destructive: true },
];

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user, logout } = useApp();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  async function handleMenuAction(action: string) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (action === "logout") {
      await logout();
      router.replace("/(auth)/welcome");
    } else if (action === "notifications") {
      router.push("/notifications");
    }
  }

  const isProvider = user?.userType === "provider";

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 90) },
        ]}
      >
        <LinearGradient
          colors={["#1B4FD8", "#0D3BB5"]}
          style={[styles.profileHeader, { paddingTop: topPadding + 20 }]}
        >
          <View style={styles.avatarWrapper}>
            <View
              style={[
                styles.avatar,
                { backgroundColor: user?.avatarColor || "#1B4FD8" },
              ]}
            >
              <Text style={styles.avatarText}>{user?.initials || "??"}</Text>
            </View>
            <Pressable style={styles.editAvatarBtn}>
              <Feather name="camera" size={14} color="#FFFFFF" />
            </Pressable>
          </View>

          <Text style={styles.name}>{user?.name || "Usuário"}</Text>
          <View
            style={[
              styles.typeBadge,
              {
                backgroundColor: isProvider
                  ? "rgba(249,115,22,0.9)"
                  : "rgba(255,255,255,0.2)",
              },
            ]}
          >
            <Text style={styles.typeText}>
              {isProvider ? "Profissional" : "Cliente"}
            </Text>
          </View>

          {isProvider && (
            <View style={styles.providerStats}>
              {[
                { label: "Serviços", value: "43" },
                { label: "Avaliação", value: "4.8" },
                { label: "Seguidores", value: "128" },
              ].map((s, i) => (
                <View key={i} style={styles.statItem}>
                  <Text style={styles.statValue}>{s.value}</Text>
                  <Text style={styles.statLabel}>{s.label}</Text>
                </View>
              ))}
            </View>
          )}
        </LinearGradient>

        {isProvider && (
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.cardHeader}>
              <Text style={[styles.cardTitle, { color: colors.text }]}>
                Reputação
              </Text>
              <View
                style={[styles.verifiedBadge, { backgroundColor: colors.primaryLight }]}
              >
                <Feather name="check-circle" size={12} color={colors.primary} />
                <Text style={[styles.verifiedText, { color: colors.primary }]}>
                  Verificado
                </Text>
              </View>
            </View>
            <StarRating rating={4.8} count={89} size={16} />
            <View style={styles.ratingBars}>
              {[
                { label: "Qualidade", pct: 95 },
                { label: "Prazo", pct: 88 },
                { label: "Atendimento", pct: 97 },
              ].map((r) => (
                <View key={r.label} style={styles.ratingBarRow}>
                  <Text style={[styles.ratingBarLabel, { color: colors.textSecondary }]}>
                    {r.label}
                  </Text>
                  <View style={[styles.ratingBarBg, { backgroundColor: colors.secondary }]}>
                    <View
                      style={[
                        styles.ratingBarFill,
                        {
                          backgroundColor: colors.primary,
                          width: `${r.pct}%` as any,
                        },
                      ]}
                    />
                  </View>
                  <Text style={[styles.ratingBarPct, { color: colors.text }]}>
                    {r.pct}%
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <View
          style={[
            styles.menu,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          {MENU_ITEMS.map((item, i) => (
            <TouchableOpacity
              key={item.action}
              style={[
                styles.menuItem,
                {
                  borderBottomColor: colors.border,
                  borderBottomWidth: i < MENU_ITEMS.length - 1 ? 1 : 0,
                },
              ]}
              onPress={() => handleMenuAction(item.action)}
            >
              <View
                style={[
                  styles.menuIcon,
                  {
                    backgroundColor: item.destructive
                      ? colors.destructiveLight
                      : colors.primaryLight,
                  },
                ]}
              >
                <Feather
                  name={item.icon}
                  size={18}
                  color={item.destructive ? colors.destructive : colors.primary}
                />
              </View>
              <Text
                style={[
                  styles.menuLabel,
                  { color: item.destructive ? colors.destructive : colors.text },
                ]}
              >
                {item.label}
              </Text>
              {!item.destructive && (
                <Feather
                  name="chevron-right"
                  size={18}
                  color={colors.mutedForeground}
                />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.version, { color: colors.mutedForeground }]}>
          ObraSimples v1.0.0
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { gap: 16 },
  profileHeader: { paddingHorizontal: 24, paddingBottom: 28, alignItems: "center", gap: 10 },
  avatarWrapper: { position: "relative" },
  avatar: { width: 88, height: 88, borderRadius: 44, alignItems: "center", justifyContent: "center", borderWidth: 3, borderColor: "rgba(255,255,255,0.4)" },
  avatarText: { color: "#FFFFFF", fontFamily: "Inter_700Bold", fontSize: 30 },
  editAvatarBtn: { position: "absolute", bottom: 0, right: 0, width: 28, height: 28, borderRadius: 14, backgroundColor: "rgba(0,0,0,0.5)", alignItems: "center", justifyContent: "center" },
  name: { color: "#FFFFFF", fontFamily: "Inter_700Bold", fontSize: 22 },
  typeBadge: { paddingHorizontal: 14, paddingVertical: 5, borderRadius: 20 },
  typeText: { color: "#FFFFFF", fontFamily: "Inter_600SemiBold", fontSize: 13 },
  providerStats: { flexDirection: "row", gap: 32, marginTop: 8 },
  statItem: { alignItems: "center", gap: 2 },
  statValue: { color: "#FFFFFF", fontFamily: "Inter_700Bold", fontSize: 20 },
  statLabel: { color: "rgba(255,255,255,0.7)", fontFamily: "Inter_400Regular", fontSize: 12 },
  card: { marginHorizontal: 16, borderRadius: 16, padding: 16, borderWidth: 1, gap: 12 },
  cardHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  cardTitle: { fontFamily: "Inter_700Bold", fontSize: 16 },
  verifiedBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  verifiedText: { fontFamily: "Inter_600SemiBold", fontSize: 12 },
  ratingBars: { gap: 8 },
  ratingBarRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  ratingBarLabel: { fontFamily: "Inter_400Regular", fontSize: 12, width: 80 },
  ratingBarBg: { flex: 1, height: 6, borderRadius: 3, overflow: "hidden" },
  ratingBarFill: { height: "100%", borderRadius: 3 },
  ratingBarPct: { fontFamily: "Inter_600SemiBold", fontSize: 12, width: 35, textAlign: "right" },
  menu: { marginHorizontal: 16, borderRadius: 16, borderWidth: 1, overflow: "hidden" },
  menuItem: { flexDirection: "row", alignItems: "center", gap: 14, padding: 14 },
  menuIcon: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  menuLabel: { flex: 1, fontFamily: "Inter_400Regular", fontSize: 15 },
  version: { textAlign: "center", fontFamily: "Inter_400Regular", fontSize: 12, paddingBottom: 8 },
});
