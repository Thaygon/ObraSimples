import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as Location from "expo-location";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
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

import { MapComponent } from "@/components/MapComponent";
import { StarRating } from "@/components/StarRating";
import { useColors } from "@/hooks/useColors";
import { PROFESSIONALS, type Professional } from "@/data/mockData";

export default function MapScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<Professional | null>(null);
  const [hasLocation, setHasLocation] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Todos");
  const slideAnim = useRef(new Animated.Value(0)).current;

  const filters = ["Todos", "Eletricista", "Encanador", "Pintor", "Faxineiro"];

  useEffect(() => {
    Location.requestForegroundPermissionsAsync().then(({ status }) => {
      if (status === "granted") setHasLocation(true);
    });
  }, []);

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: selected ? 1 : 0,
      useNativeDriver: true,
      tension: 100,
      friction: 12,
    }).start();
  }, [selected]);

  function handleMarkerPress(p: Professional) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelected(p);
  }

  const filtered =
    activeFilter === "Todos"
      ? PROFESSIONALS
      : PROFESSIONALS.filter((p) => p.profession === activeFilter);

  const topPadding = insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <MapComponent
        professionals={filtered}
        selected={selected}
        hasLocation={hasLocation}
        onMarkerPress={handleMarkerPress}
      />

      <View style={[styles.topBar, { paddingTop: topPadding + 8, paddingHorizontal: 16 }]}>
        <View style={[styles.searchBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Feather name="search" size={16} color={colors.mutedForeground} />
          <Text style={[styles.searchText, { color: colors.mutedForeground }]}>
            Buscar profissional...
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.locBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <Feather name="navigation" size={18} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[styles.filterRow, { top: topPadding + 70 }]}
        contentContainerStyle={styles.filterContent}
      >
        {filters.map((f) => (
          <Pressable
            key={f}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setActiveFilter(f);
              setSelected(null);
            }}
            style={[
              styles.filterChip,
              {
                backgroundColor: activeFilter === f ? colors.primary : colors.card,
                borderColor: activeFilter === f ? colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.filterChipText,
                { color: activeFilter === f ? "#FFFFFF" : colors.text },
              ]}
            >
              {f}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View
        style={[
          styles.countBadge,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            bottom: insets.bottom + 100 + (selected ? 200 : 0),
          },
        ]}
      >
        <Text style={[styles.countText, { color: colors.text }]}>
          {filtered.length} profissionais
        </Text>
      </View>

      {selected && (
        <Animated.View
          style={[
            styles.bottomCard,
            {
              backgroundColor: colors.card,
              borderTopColor: colors.border,
              paddingBottom: insets.bottom + 80,
              transform: [
                {
                  translateY: slideAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [300, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={styles.cardDrag}>
            <View style={[styles.dragBar, { backgroundColor: colors.border }]} />
          </View>
          <View style={styles.cardContent}>
            <View style={styles.cardHeader}>
              <View style={[styles.cardAvatar, { backgroundColor: selected.avatarColor }]}>
                <Text style={styles.cardAvatarText}>{selected.initials}</Text>
                {selected.online && (
                  <View style={[styles.onlineDot, { backgroundColor: colors.success }]} />
                )}
              </View>
              <View style={styles.cardInfo}>
                <View style={styles.cardNameRow}>
                  <Text style={[styles.cardName, { color: colors.text }]}>
                    {selected.name}
                  </Text>
                  {selected.verified && (
                    <Feather name="check-circle" size={14} color={colors.primary} />
                  )}
                </View>
                <Text style={[styles.cardProfession, { color: colors.primary }]}>
                  {selected.profession}
                </Text>
                <StarRating rating={selected.rating} count={selected.reviewCount} size={12} />
              </View>
              <TouchableOpacity onPress={() => setSelected(null)}>
                <Feather name="x" size={22} color={colors.mutedForeground} />
              </TouchableOpacity>
            </View>

            <View style={styles.cardMeta}>
              {[
                { icon: "map-pin" as const, text: selected.distance },
                { icon: "clock" as const, text: selected.responseTime },
                { icon: "briefcase" as const, text: `${selected.completedJobs} serviços` },
              ].map((m, i) => (
                <View key={i} style={[styles.metaItem, { backgroundColor: colors.primaryLight }]}>
                  <Feather name={m.icon} size={12} color={colors.primary} />
                  <Text style={[styles.metaText, { color: colors.primary }]}>{m.text}</Text>
                </View>
              ))}
            </View>

            <View style={styles.cardActions}>
              <TouchableOpacity
                style={[styles.chatBtn, { borderColor: colors.border }]}
                onPress={() => router.push(`/chat/${selected.id}`)}
              >
                <Feather name="message-circle" size={18} color={colors.primary} />
                <Text style={[styles.chatBtnText, { color: colors.primary }]}>Chat</Text>
              </TouchableOpacity>
              <Pressable
                style={({ pressed }) => [
                  styles.hireBtn,
                  { backgroundColor: colors.primary, opacity: pressed ? 0.9 : 1, flex: 1 },
                ]}
                onPress={() => router.push(`/professional/${selected.id}`)}
              >
                <Text style={styles.hireBtnText}>Ver perfil</Text>
              </Pressable>
            </View>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: { position: "absolute", left: 0, right: 0, flexDirection: "row", gap: 10, zIndex: 10 },
  searchBox: {
    flex: 1, flexDirection: "row", alignItems: "center", gap: 10,
    paddingHorizontal: 14, paddingVertical: 11, borderRadius: 12, borderWidth: 1,
    ...Platform.select({ ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 6 }, android: { elevation: 4 } }),
  },
  searchText: { fontFamily: "Inter_400Regular", fontSize: 14 },
  locBtn: {
    width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center", borderWidth: 1,
    ...Platform.select({ ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 6 }, android: { elevation: 4 } }),
  },
  filterRow: { position: "absolute", left: 0, right: 0, zIndex: 10 },
  filterContent: { paddingHorizontal: 16, gap: 8 },
  filterChip: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1,
    ...Platform.select({ ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 4 }, android: { elevation: 2 } }),
  },
  filterChipText: { fontFamily: "Inter_500Medium", fontSize: 13 },
  countBadge: {
    position: "absolute", alignSelf: "center", paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1,
    ...Platform.select({ ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 6 }, android: { elevation: 3 } }),
  },
  countText: { fontFamily: "Inter_600SemiBold", fontSize: 13 },
  bottomCard: {
    position: "absolute", bottom: 0, left: 0, right: 0, borderTopWidth: 1, borderRadius: 24,
    ...Platform.select({ ios: { shadowColor: "#000", shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.1, shadowRadius: 12 }, android: { elevation: 8 } }),
  },
  cardDrag: { alignItems: "center", paddingTop: 10 },
  dragBar: { width: 40, height: 4, borderRadius: 2 },
  cardContent: { paddingHorizontal: 16, paddingVertical: 12, gap: 12 },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 12 },
  cardAvatar: { width: 52, height: 52, borderRadius: 26, alignItems: "center", justifyContent: "center", position: "relative" },
  cardAvatarText: { color: "#FFFFFF", fontFamily: "Inter_700Bold", fontSize: 16 },
  onlineDot: { position: "absolute", bottom: 2, right: 2, width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: "#FFFFFF" },
  cardInfo: { flex: 1, gap: 2 },
  cardNameRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  cardName: { fontFamily: "Inter_600SemiBold", fontSize: 15 },
  cardProfession: { fontFamily: "Inter_500Medium", fontSize: 13 },
  cardMeta: { flexDirection: "row", gap: 8 },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 20 },
  metaText: { fontFamily: "Inter_500Medium", fontSize: 11 },
  cardActions: { flexDirection: "row", gap: 10 },
  chatBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, borderWidth: 1.5 },
  chatBtnText: { fontFamily: "Inter_600SemiBold", fontSize: 14 },
  hireBtn: { borderRadius: 12, paddingVertical: 12, alignItems: "center" },
  hireBtnText: { color: "#FFFFFF", fontFamily: "Inter_700Bold", fontSize: 15 },
});
