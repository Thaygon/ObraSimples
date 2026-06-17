import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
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

import { StarRating } from "@/components/StarRating";
import { useColors } from "@/hooks/useColors";
import { PROFESSIONALS } from "@/data/mockData";

const PORTFOLIO_GRADIENTS: [string, string][] = [
  ["#1B4FD8", "#0D3BB5"],
  ["#F97316", "#EA580C"],
  ["#10B981", "#059669"],
  ["#8B5CF6", "#7C3AED"],
  ["#EC4899", "#BE185D"],
  ["#F59E0B", "#D97706"],
];

const REVIEWS = [
  { id: "1", author: "Maria S.", rating: 5, text: "Excelente profissional! Trabalho impecável, pontual e preço justo.", date: "há 3 dias" },
  { id: "2", author: "Pedro A.", rating: 5, text: "Super recomendo! Resolveu o problema rapidamente.", date: "há 1 semana" },
  { id: "3", author: "Lucas M.", rating: 4, text: "Bom trabalho, mas demorou um pouco mais do previsto.", date: "há 2 semanas" },
];

export default function ProfessionalDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [followed, setFollowed] = useState(false);
  const professional = PROFESSIONALS.find((p) => p.id === id) ?? PROFESSIONALS[0];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 100),
        }}
      >
        <LinearGradient
          colors={["#1B4FD8", "#0D3BB5"]}
          style={[styles.hero, { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 0) + 16 }]}
        >
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.back()}
          >
            <Feather name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.heroContent}>
            <View style={[styles.avatar, { backgroundColor: professional.avatarColor }]}>
              <Text style={styles.avatarText}>{professional.initials}</Text>
              {professional.online && (
                <View style={[styles.onlineDot, { backgroundColor: colors.success }]} />
              )}
            </View>
            <Text style={styles.heroName}>{professional.name}</Text>
            <Text style={styles.heroProfession}>{professional.profession}</Text>
            <View style={styles.heroBadges}>
              {professional.verified && (
                <View style={styles.verifiedBadge}>
                  <Feather name="check-circle" size={12} color="#FFFFFF" />
                  <Text style={styles.verifiedText}>Verificado</Text>
                </View>
              )}
              {professional.online && (
                <View style={[styles.verifiedBadge, { backgroundColor: "rgba(22,163,74,0.8)" }]}>
                  <View style={styles.onlineDotSmall} />
                  <Text style={styles.verifiedText}>Online agora</Text>
                </View>
              )}
            </View>
            <StarRating rating={professional.rating} count={professional.reviewCount} size={15} />
          </View>
        </LinearGradient>

        <View style={styles.statsBar}>
          {[
            { label: "Serviços", value: professional.completedJobs.toString() },
            { label: "Resposta", value: professional.responseTime },
            { label: "Membro", value: professional.memberSince },
            { label: "Área", value: "5km" },
          ].map((s) => (
            <View key={s.label} style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.text }]}>{s.value}</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{s.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Sobre</Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            {professional.description}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Especialidades</Text>
          <View style={styles.specialties}>
            {professional.specialties.map((s) => (
              <View key={s} style={[styles.specialty, { backgroundColor: colors.primaryLight }]}>
                <Text style={[styles.specialtyText, { color: colors.primary }]}>{s}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Portfólio</Text>
            <Text style={[styles.seeAll, { color: colors.primary }]}>Ver todos</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.portfolio}>
            {PORTFOLIO_GRADIENTS.map((g, i) => (
              <LinearGradient key={i} colors={g} style={styles.portfolioItem} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                <Feather name="image" size={20} color="rgba(255,255,255,0.6)" />
              </LinearGradient>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Avaliações</Text>
            <StarRating rating={professional.rating} count={professional.reviewCount} size={13} />
          </View>
          {REVIEWS.map((r) => (
            <View key={r.id} style={[styles.review, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.reviewHeader}>
                <View style={[styles.reviewAvatar, { backgroundColor: colors.secondary }]}>
                  <Text style={[styles.reviewInitial, { color: colors.textSecondary }]}>{r.author[0]}</Text>
                </View>
                <View style={styles.reviewInfo}>
                  <Text style={[styles.reviewAuthor, { color: colors.text }]}>{r.author}</Text>
                  <StarRating rating={r.rating} size={11} showCount={false} />
                </View>
                <Text style={[styles.reviewDate, { color: colors.mutedForeground }]}>{r.date}</Text>
              </View>
              <Text style={[styles.reviewText, { color: colors.textSecondary }]}>{r.text}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.priceSection, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View>
            <Text style={[styles.priceLabel, { color: colors.mutedForeground }]}>Valor estimado</Text>
            <Text style={[styles.price, { color: colors.text }]}>{professional.priceRange}</Text>
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.actionBar,
          {
            backgroundColor: colors.card,
            borderTopColor: colors.border,
            paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 0),
          },
        ]}
      >
        <TouchableOpacity
          style={[styles.followBtn, { borderColor: colors.border }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            setFollowed((f) => !f);
          }}
        >
          <Feather
            name="heart"
            size={20}
            color={followed ? "#EF4444" : colors.mutedForeground}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.chatBtn, { borderColor: colors.primary }]}
          onPress={() => router.push(`/chat/${professional.id}`)}
        >
          <Feather name="message-circle" size={18} color={colors.primary} />
          <Text style={[styles.chatBtnText, { color: colors.primary }]}>Chat</Text>
        </TouchableOpacity>

        <Pressable
          style={({ pressed }) => [
            styles.hireBtn,
            { backgroundColor: colors.accent, opacity: pressed ? 0.9 : 1 },
          ]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            router.push("/service/request");
          }}
        >
          <Text style={styles.hireBtnText}>Contratar agora</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingHorizontal: 16, paddingBottom: 28, position: "relative" },
  backBtn: { width: 40, height: 40, alignItems: "center", justifyContent: "center", marginBottom: 16 },
  heroContent: { alignItems: "center", gap: 8 },
  avatar: { width: 84, height: 84, borderRadius: 42, alignItems: "center", justifyContent: "center", borderWidth: 3, borderColor: "rgba(255,255,255,0.4)", position: "relative" },
  avatarText: { color: "#FFFFFF", fontFamily: "Inter_700Bold", fontSize: 28 },
  onlineDot: { position: "absolute", bottom: 3, right: 3, width: 14, height: 14, borderRadius: 7, borderWidth: 2, borderColor: "#1B4FD8" },
  onlineDotSmall: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#FFFFFF" },
  heroName: { color: "#FFFFFF", fontFamily: "Inter_700Bold", fontSize: 22 },
  heroProfession: { color: "rgba(255,255,255,0.8)", fontFamily: "Inter_500Medium", fontSize: 15 },
  heroBadges: { flexDirection: "row", gap: 8 },
  verifiedBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.2)" },
  verifiedText: { color: "#FFFFFF", fontFamily: "Inter_500Medium", fontSize: 12 },
  statsBar: { flexDirection: "row", backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#E2E8F0" },
  statItem: { flex: 1, alignItems: "center", paddingVertical: 14, gap: 2 },
  statValue: { fontFamily: "Inter_700Bold", fontSize: 16 },
  statLabel: { fontFamily: "Inter_400Regular", fontSize: 11 },
  section: { padding: 16, gap: 12 },
  sectionHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  sectionTitle: { fontFamily: "Inter_700Bold", fontSize: 17 },
  seeAll: { fontFamily: "Inter_500Medium", fontSize: 14 },
  description: { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 21 },
  specialties: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  specialty: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  specialtyText: { fontFamily: "Inter_500Medium", fontSize: 13 },
  portfolio: { gap: 10 },
  portfolioItem: { width: 120, height: 100, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  review: { borderRadius: 12, padding: 12, borderWidth: 1, gap: 8, marginBottom: 8 },
  reviewHeader: { flexDirection: "row", alignItems: "center", gap: 10 },
  reviewAvatar: { width: 34, height: 34, borderRadius: 17, alignItems: "center", justifyContent: "center" },
  reviewInitial: { fontFamily: "Inter_700Bold", fontSize: 14 },
  reviewInfo: { flex: 1, gap: 2 },
  reviewAuthor: { fontFamily: "Inter_600SemiBold", fontSize: 13 },
  reviewDate: { fontFamily: "Inter_400Regular", fontSize: 12 },
  reviewText: { fontFamily: "Inter_400Regular", fontSize: 13, lineHeight: 19 },
  priceSection: { marginHorizontal: 16, marginBottom: 8, borderRadius: 14, padding: 14, borderWidth: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  priceLabel: { fontFamily: "Inter_400Regular", fontSize: 12 },
  price: { fontFamily: "Inter_700Bold", fontSize: 18 },
  actionBar: { paddingHorizontal: 16, paddingTop: 12, flexDirection: "row", alignItems: "center", gap: 10, borderTopWidth: 1 },
  followBtn: { width: 46, height: 46, borderRadius: 12, borderWidth: 1.5, alignItems: "center", justifyContent: "center" },
  chatBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, borderWidth: 1.5 },
  chatBtnText: { fontFamily: "Inter_600SemiBold", fontSize: 15 },
  hireBtn: { flex: 1, borderRadius: 12, paddingVertical: 13, alignItems: "center" },
  hireBtnText: { color: "#FFFFFF", fontFamily: "Inter_700Bold", fontSize: 16 },
});
