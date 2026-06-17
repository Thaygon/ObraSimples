import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Animated,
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
import { PROFESSIONALS, type Professional } from "@/data/mockData";

export default function MapScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [selected, setSelected] = useState<Professional | null>(null);
  const topPadding = 67 + insets.top;

  const filters = ["Todos", "Eletricista", "Encanador", "Pintor", "Faxineiro"];

  const filtered =
    activeFilter === "Todos"
      ? PROFESSIONALS
      : PROFESSIONALS.filter((p) => p.profession === activeFilter);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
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
        <Text style={[styles.title, { color: colors.text }]}>Mapa</Text>
        <View
          style={[
            styles.searchBar,
            { backgroundColor: colors.secondary, borderColor: colors.border },
          ]}
        >
          <Feather name="search" size={16} color={colors.mutedForeground} />
          <Text
            style={[styles.searchText, { color: colors.mutedForeground }]}
          >
            Buscar profissional...
          </Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContent}
        >
          {filters.map((f) => (
            <Pressable
              key={f}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setActiveFilter(f);
              }}
              style={[
                styles.filterChip,
                {
                  backgroundColor:
                    activeFilter === f ? colors.primary : colors.secondary,
                  borderColor:
                    activeFilter === f ? colors.primary : colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.filterChipText,
                  {
                    color:
                      activeFilter === f ? "#FFFFFF" : colors.textSecondary,
                  },
                ]}
              >
                {f}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View
        style={[
          styles.mapPlaceholder,
          { backgroundColor: "#D1DCF5" },
        ]}
      >
        <View style={styles.mapGrid}>
          {Array.from({ length: 20 }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.gridLine,
                { borderColor: "rgba(27,79,216,0.1)" },
              ]}
            />
          ))}
        </View>
        {filtered.map((p, i) => (
          <Pressable
            key={p.id}
            style={[
              styles.mapMarker,
              {
                backgroundColor:
                  selected?.id === p.id ? colors.accent : colors.primary,
                top: 40 + (i % 3) * 80 + Math.sin(i) * 20,
                left: 30 + (i % 4) * 70,
              },
            ]}
            onPress={() => setSelected(p)}
          >
            <Text style={styles.markerText}>{p.initials}</Text>
          </Pressable>
        ))}
        <View
          style={[
            styles.mapBadge,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Feather name="map-pin" size={14} color={colors.primary} />
          <Text style={[styles.mapBadgeText, { color: colors.text }]}>
            Mapa disponível no app nativo
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.list,
          { paddingBottom: insets.bottom + 34 + 20 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.listTitle, { color: colors.text }]}>
          {filtered.length} profissionais encontrados
        </Text>
        {filtered.map((p) => (
          <Pressable
            key={p.id}
            style={[
              styles.proCard,
              {
                backgroundColor: colors.card,
                borderColor:
                  selected?.id === p.id ? colors.primary : colors.border,
                borderWidth: selected?.id === p.id ? 2 : 1,
              },
            ]}
            onPress={() => setSelected(p)}
          >
            <View
              style={[styles.proAvatar, { backgroundColor: p.avatarColor }]}
            >
              <Text style={styles.proAvatarText}>{p.initials}</Text>
              {p.online && (
                <View
                  style={[
                    styles.onlineDot,
                    { backgroundColor: colors.success },
                  ]}
                />
              )}
            </View>
            <View style={styles.proInfo}>
              <View style={styles.proNameRow}>
                <Text style={[styles.proName, { color: colors.text }]}>
                  {p.name}
                </Text>
                {p.verified && (
                  <Feather
                    name="check-circle"
                    size={13}
                    color={colors.primary}
                  />
                )}
              </View>
              <Text style={[styles.proProfession, { color: colors.primary }]}>
                {p.profession}
              </Text>
              <StarRating
                rating={p.rating}
                count={p.reviewCount}
                size={12}
              />
            </View>
            <View style={styles.proMeta}>
              <Text style={[styles.proDistance, { color: colors.mutedForeground }]}>
                {p.distance}
              </Text>
              <Pressable
                style={[
                  styles.viewBtn,
                  { backgroundColor: colors.primary },
                ]}
                onPress={() => router.push(`/professional/${p.id}`)}
              >
                <Text style={styles.viewBtnText}>Ver</Text>
              </Pressable>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    borderBottomWidth: 1,
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 10,
  },
  title: { fontFamily: "Inter_700Bold", fontSize: 24 },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
  },
  searchText: { fontFamily: "Inter_400Regular", fontSize: 14 },
  filterContent: { gap: 8, paddingVertical: 4 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterChipText: { fontFamily: "Inter_500Medium", fontSize: 13 },
  mapPlaceholder: {
    height: 200,
    overflow: "hidden",
    position: "relative",
  },
  mapGrid: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  gridLine: {
    width: "10%",
    height: "100%",
    borderRightWidth: 1,
  },
  mapMarker: {
    position: "absolute",
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  markerText: {
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
    fontSize: 10,
  },
  mapBadge: {
    position: "absolute",
    bottom: 8,
    right: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  mapBadgeText: { fontFamily: "Inter_500Medium", fontSize: 12 },
  list: { padding: 16, gap: 10 },
  listTitle: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
    marginBottom: 4,
  },
  proCard: {
    borderRadius: 14,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  proAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  proAvatarText: {
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
    fontSize: 15,
  },
  onlineDot: {
    position: "absolute",
    bottom: 1,
    right: 1,
    width: 11,
    height: 11,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  proInfo: { flex: 1, gap: 2 },
  proNameRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  proName: { fontFamily: "Inter_600SemiBold", fontSize: 14 },
  proProfession: { fontFamily: "Inter_500Medium", fontSize: 12 },
  proMeta: { alignItems: "flex-end", gap: 6 },
  proDistance: { fontFamily: "Inter_400Regular", fontSize: 12 },
  viewBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  viewBtnText: {
    color: "#FFFFFF",
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
  },
});
