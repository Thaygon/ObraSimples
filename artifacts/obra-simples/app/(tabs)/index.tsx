import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PostCard } from "@/components/PostCard";
import { ProfessionalCard } from "@/components/ProfessionalCard";
import { useColors } from "@/hooks/useColors";
import { getFeed, getProfessionals, type ApiFeedPost, type ApiProfessional } from "@/services/api";

const FILTER_ITEMS = ["Todos", "Elétrica", "Hidráulica", "Pintura", "Limpeza", "Marcenaria"];

export default function FeedScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [posts, setPosts] = useState<ApiFeedPost[]>([]);
  const [professionals, setProfessionals] = useState<ApiProfessional[]>([]);
  const [loading, setLoading] = useState(true);

  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  useEffect(() => {
    async function load() {
      try {
        const [feedData, profsData] = await Promise.all([
          getFeed(),
          getProfessionals(),
        ]);
        setPosts(feedData);
        setProfessionals(profsData);
      } catch (e) {
        console.warn("Erro ao carregar feed:", e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function handleFilterPress(f: string) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setActiveFilter(f);
  }

  const filteredPosts =
    activeFilter === "Todos"
      ? posts
      : posts.filter((p) => p.category === activeFilter);

  const onlineProfessionals = professionals.filter((p) => p.online);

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
        <View style={styles.headerTop}>
          <View>
            <Text style={[styles.greeting, { color: colors.textSecondary }]}>
              Boa tarde
            </Text>
            <Text style={[styles.locationRow, { color: colors.text }]}>
              <Feather name="map-pin" size={14} color={colors.primary} />
              {"  São Paulo, SP"}
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.notifBtn, { backgroundColor: colors.primaryLight }]}
            onPress={() => router.push("/notifications")}
          >
            <Feather name="bell" size={20} color={colors.primary} />
            <View style={[styles.notifDot, { backgroundColor: colors.accent }]} />
          </TouchableOpacity>
        </View>

        <View style={[styles.searchBar, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
          <Feather name="search" size={18} color={colors.mutedForeground} />
          <Text style={[styles.searchPlaceholder, { color: colors.mutedForeground }]}>
            Buscar serviços ou profissionais...
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filters}
          contentContainerStyle={styles.filtersContent}
        >
          {FILTER_ITEMS.map((f) => (
            <Pressable
              key={f}
              onPress={() => handleFilterPress(f)}
              style={[
                styles.filterChip,
                {
                  backgroundColor: activeFilter === f ? colors.primary : colors.secondary,
                  borderColor: activeFilter === f ? colors.primary : colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.filterChipText,
                  { color: activeFilter === f ? "#FFFFFF" : colors.textSecondary },
                ]}
              >
                {f}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {loading ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <FlatList
          data={filteredPosts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <PostCard post={item} />}
          contentContainerStyle={[
            styles.list,
            { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 80) },
          ]}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={() => (
            <View>
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Profissionais próximos
                </Text>
                <TouchableOpacity>
                  <Text style={[styles.seeAll, { color: colors.primary }]}>Ver todos</Text>
                </TouchableOpacity>
              </View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalList}
              >
                {onlineProfessionals.map((p) => (
                  <ProfessionalCard key={p.id} professional={p} compact />
                ))}
              </ScrollView>
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Feed de serviços
                </Text>
              </View>
            </View>
          )}
          ListEmptyComponent={() => (
            <View style={styles.emptyBox}>
              <Feather name="inbox" size={36} color={colors.mutedForeground} />
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                Nenhuma publicação encontrada
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    borderBottomWidth: 1,
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 12,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  greeting: { fontFamily: "Inter_400Regular", fontSize: 13 },
  locationRow: { fontFamily: "Inter_700Bold", fontSize: 16 },
  notifBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  notifDot: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderWidth: 1,
    gap: 10,
  },
  searchPlaceholder: { fontFamily: "Inter_400Regular", fontSize: 14, flex: 1 },
  filters: {},
  filtersContent: { gap: 8, paddingVertical: 4 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterChipText: { fontFamily: "Inter_500Medium", fontSize: 13 },
  list: { padding: 16, gap: 0 },
  section: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionTitle: { fontFamily: "Inter_700Bold", fontSize: 17 },
  seeAll: { fontFamily: "Inter_500Medium", fontSize: 14 },
  horizontalList: { paddingBottom: 16 },
  loadingBox: { flex: 1, alignItems: "center", justifyContent: "center" },
  emptyBox: { alignItems: "center", gap: 12, paddingTop: 40 },
  emptyText: { fontFamily: "Inter_400Regular", fontSize: 15 },
});
