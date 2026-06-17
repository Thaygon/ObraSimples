import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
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

import { ProfessionalCard } from "@/components/ProfessionalCard";
import { ServiceRequestCard } from "@/components/ServiceRequestCard";
import { useColors } from "@/hooks/useColors";
import { PROFESSIONALS, SERVICE_REQUESTS } from "@/data/mockData";
import { useApp } from "@/context/AppContext";

const TABS = ["Solicitar", "Minhas Solicitações", "Propostas"];

export default function ServicesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState(0);

  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          {
            backgroundColor: colors.card,
            borderBottomColor: colors.border,
            paddingTop: topPadding + 16,
          },
        ]}
      >
        <Text style={[styles.title, { color: colors.text }]}>Serviços</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabs}
          contentContainerStyle={styles.tabsContent}
        >
          {TABS.map((tab, i) => (
            <Pressable
              key={tab}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setActiveTab(i);
              }}
              style={[
                styles.tab,
                {
                  borderBottomColor: activeTab === i ? colors.primary : "transparent",
                  borderBottomWidth: 2,
                },
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  {
                    color: activeTab === i ? colors.primary : colors.mutedForeground,
                    fontFamily: activeTab === i ? "Inter_600SemiBold" : "Inter_400Regular",
                  },
                ]}
              >
                {tab}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 90) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === 0 && (
          <>
            <Pressable
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                router.push("/service/request");
              }}
              style={({ pressed }) => [
                styles.requestBanner,
                {
                  backgroundColor: colors.primary,
                  opacity: pressed ? 0.9 : 1,
                  transform: [{ scale: pressed ? 0.99 : 1 }],
                },
              ]}
            >
              <View style={styles.bannerIcon}>
                <Feather name="plus-circle" size={28} color="#FFFFFF" />
              </View>
              <View style={styles.bannerText}>
                <Text style={styles.bannerTitle}>Solicitar Serviço</Text>
                <Text style={styles.bannerSubtitle}>
                  Crie uma solicitação e receba propostas
                </Text>
              </View>
              <Feather name="arrow-right" size={20} color="#FFFFFF" />
            </Pressable>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Categorias populares
              </Text>
            </View>

            <View style={styles.categoriesGrid}>
              {[
                { name: "Eletricista", icon: "zap" as const, color: "#F59E0B" },
                { name: "Encanador", icon: "droplet" as const, color: "#3B82F6" },
                { name: "Pintor", icon: "edit-2" as const, color: "#EC4899" },
                { name: "Faxineiro", icon: "home" as const, color: "#10B981" },
                { name: "Mecânico", icon: "settings" as const, color: "#8B5CF6" },
                { name: "Técnico TI", icon: "monitor" as const, color: "#F97316" },
              ].map((cat) => (
                <Pressable
                  key={cat.name}
                  style={({ pressed }) => [
                    styles.categoryCard,
                    {
                      backgroundColor: colors.card,
                      borderColor: colors.border,
                      opacity: pressed ? 0.9 : 1,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.categoryIcon,
                      { backgroundColor: cat.color + "20" },
                    ]}
                  >
                    <Feather name={cat.icon} size={22} color={cat.color} />
                  </View>
                  <Text
                    style={[styles.categoryName, { color: colors.text }]}
                    numberOfLines={1}
                  >
                    {cat.name}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Disponíveis agora
              </Text>
              <TouchableOpacity>
                <Text style={[styles.seeAll, { color: colors.primary }]}>
                  Ver todos
                </Text>
              </TouchableOpacity>
            </View>

            {PROFESSIONALS.filter((p) => p.online).map((p) => (
              <ProfessionalCard key={p.id} professional={p} />
            ))}
          </>
        )}

        {activeTab === 1 && (
          <>
            {SERVICE_REQUESTS.length === 0 ? (
              <View style={styles.empty}>
                <Feather name="inbox" size={48} color={colors.mutedForeground} />
                <Text style={[styles.emptyTitle, { color: colors.text }]}>
                  Nenhuma solicitação
                </Text>
                <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
                  Crie sua primeira solicitação de serviço
                </Text>
                <Pressable
                  style={[styles.emptyBtn, { backgroundColor: colors.primary }]}
                  onPress={() => router.push("/service/request")}
                >
                  <Text style={styles.emptyBtnText}>Solicitar serviço</Text>
                </Pressable>
              </View>
            ) : (
              SERVICE_REQUESTS.map((r) => (
                <ServiceRequestCard key={r.id} request={r} />
              ))
            )}
          </>
        )}

        {activeTab === 2 && (
          <View style={styles.empty}>
            <Feather name="file-text" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              Nenhuma proposta recebida
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
              Solicite um serviço para receber propostas de profissionais
            </Text>
          </View>
        )}
      </ScrollView>

      <Pressable
        style={[
          styles.fab,
          {
            backgroundColor: colors.accent,
            bottom: insets.bottom + (Platform.OS === "web" ? 34 : 88),
            ...Platform.select({ ios: { shadowColor: colors.accent, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8 }, android: { elevation: 6 } }),
          },
        ]}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          router.push("/service/request");
        }}
      >
        <Feather name="plus" size={24} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    borderBottomWidth: 1,
    paddingHorizontal: 16,
    paddingBottom: 0,
    gap: 12,
  },
  title: { fontFamily: "Inter_700Bold", fontSize: 24 },
  tabs: {},
  tabsContent: { gap: 4 },
  tab: { paddingHorizontal: 4, paddingVertical: 12, marginRight: 16 },
  tabText: { fontSize: 15 },
  content: { padding: 16, gap: 0 },
  requestBanner: {
    borderRadius: 16,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 20,
  },
  bannerIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: "rgba(255,255,255,0.2)", alignItems: "center", justifyContent: "center" },
  bannerText: { flex: 1 },
  bannerTitle: { color: "#FFFFFF", fontFamily: "Inter_700Bold", fontSize: 17 },
  bannerSubtitle: { color: "rgba(255,255,255,0.8)", fontFamily: "Inter_400Regular", fontSize: 13, marginTop: 2 },
  section: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12, marginTop: 4 },
  sectionTitle: { fontFamily: "Inter_700Bold", fontSize: 17 },
  seeAll: { fontFamily: "Inter_500Medium", fontSize: 14 },
  categoriesGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 20 },
  categoryCard: { width: "30%", flexGrow: 1, borderRadius: 14, padding: 14, alignItems: "center", gap: 8, borderWidth: 1 },
  categoryIcon: { width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" },
  categoryName: { fontFamily: "Inter_500Medium", fontSize: 12, textAlign: "center" },
  empty: { alignItems: "center", paddingVertical: 60, gap: 12 },
  emptyTitle: { fontFamily: "Inter_600SemiBold", fontSize: 17 },
  emptySubtitle: { fontFamily: "Inter_400Regular", fontSize: 14, textAlign: "center", paddingHorizontal: 32 },
  emptyBtn: { marginTop: 8, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  emptyBtnText: { color: "#FFFFFF", fontFamily: "Inter_600SemiBold", fontSize: 15 },
  fab: { position: "absolute", right: 20, width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center" },
});
