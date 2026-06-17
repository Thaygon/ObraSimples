import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { MarketplaceCard } from "@/components/MarketplaceCard";
import { useColors } from "@/hooks/useColors";
import { MARKETPLACE_ITEMS } from "@/data/mockData";

const MARKET_CATS = ["Todos", "Ferramentas", "Elétrico", "Pintura", "Construção"];

export default function MarketplaceScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = useState("Todos");
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const filtered =
    activeCategory === "Todos"
      ? MARKETPLACE_ITEMS
      : MARKETPLACE_ITEMS.filter((i) => i.category === activeCategory);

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
        <View style={styles.headerTop}>
          <Text style={[styles.title, { color: colors.text }]}>Marketplace</Text>
          <Pressable
            style={[styles.addBtn, { backgroundColor: colors.accent }]}
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
          >
            <Feather name="plus" size={18} color="#FFFFFF" />
            <Text style={styles.addBtnText}>Anunciar</Text>
          </Pressable>
        </View>

        <View
          style={[
            styles.searchBar,
            { backgroundColor: colors.secondary, borderColor: colors.border },
          ]}
        >
          <Feather name="search" size={16} color={colors.mutedForeground} />
          <Text style={[styles.searchText, { color: colors.mutedForeground }]}>
            Buscar produto ou ferramenta...
          </Text>
          <Feather name="sliders" size={16} color={colors.mutedForeground} />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categories}
        >
          {MARKET_CATS.map((cat) => (
            <Pressable
              key={cat}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setActiveCategory(cat);
              }}
              style={[
                styles.catChip,
                {
                  backgroundColor: activeCategory === cat ? colors.primary : colors.secondary,
                  borderColor: activeCategory === cat ? colors.primary : colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.catChipText,
                  { color: activeCategory === cat ? "#FFFFFF" : colors.textSecondary },
                ]}
              >
                {cat}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <View style={{ flex: 1, padding: 4 }}>
            <MarketplaceCard item={item} />
          </View>
        )}
        contentContainerStyle={[
          styles.grid,
          {
            paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 90),
          },
        ]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View style={styles.stats}>
            {[
              { icon: "package" as const, label: `${filtered.length} anúncios` },
              { icon: "map-pin" as const, label: "São Paulo" },
              { icon: "tag" as const, label: "Novos e usados" },
            ].map((s, i) => (
              <View key={i} style={[styles.statItem, { backgroundColor: colors.primaryLight }]}>
                <Feather name={s.icon} size={12} color={colors.primary} />
                <Text style={[styles.statText, { color: colors.primary }]}>{s.label}</Text>
              </View>
            ))}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { borderBottomWidth: 1, paddingHorizontal: 16, paddingBottom: 12, gap: 12 },
  headerTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  title: { fontFamily: "Inter_700Bold", fontSize: 24 },
  addBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  addBtnText: { color: "#FFFFFF", fontFamily: "Inter_600SemiBold", fontSize: 14 },
  searchBar: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 14, paddingVertical: 11, borderRadius: 12, borderWidth: 1 },
  searchText: { fontFamily: "Inter_400Regular", fontSize: 14, flex: 1 },
  categories: { gap: 8, paddingVertical: 4 },
  catChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1 },
  catChipText: { fontFamily: "Inter_500Medium", fontSize: 13 },
  grid: { padding: 12 },
  stats: { flexDirection: "row", gap: 8, marginBottom: 12, flexWrap: "wrap" },
  statItem: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  statText: { fontFamily: "Inter_500Medium", fontSize: 12 },
});
