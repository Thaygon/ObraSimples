import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useColors } from "@/hooks/useColors";
import type { MarketplaceItem } from "@/data/mockData";

interface MarketplaceCardProps {
  item: MarketplaceItem;
}

export function MarketplaceCard({ item }: MarketplaceCardProps) {
  const colors = useColors();

  function handlePress() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.92 : 1,
          transform: [{ scale: pressed ? 0.97 : 1 }],
        },
      ]}
    >
      <LinearGradient
        colors={item.gradientColors}
        style={styles.image}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View
          style={[
            styles.conditionBadge,
            {
              backgroundColor:
                item.condition === "Novo"
                  ? "rgba(22, 163, 74, 0.9)"
                  : "rgba(0,0,0,0.5)",
            },
          ]}
        >
          <Text style={styles.conditionText}>{item.condition}</Text>
        </View>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>
      </LinearGradient>

      <View style={styles.info}>
        <Text
          style={[styles.title, { color: colors.text }]}
          numberOfLines={2}
        >
          {item.title}
        </Text>
        <Text style={[styles.price, { color: colors.primary }]}>
          {item.price}
        </Text>
        <View style={styles.footer}>
          <View style={styles.locationRow}>
            <Feather name="map-pin" size={11} color={colors.mutedForeground} />
            <Text
              style={[styles.location, { color: colors.mutedForeground }]}
              numberOfLines={1}
            >
              {item.location}
            </Text>
          </View>
          <View style={styles.sellerRow}>
            <Feather name="user" size={11} color={colors.mutedForeground} />
            <Text style={[styles.seller, { color: colors.mutedForeground }]}>
              {item.seller}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
    flex: 1,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.07,
        shadowRadius: 6,
      },
      android: { elevation: 2 },
    }),
  },
  image: {
    height: 110,
    justifyContent: "space-between",
    padding: 8,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  conditionBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  conditionText: {
    color: "#FFFFFF",
    fontFamily: "Inter_600SemiBold",
    fontSize: 10,
  },
  categoryBadge: {
    backgroundColor: "rgba(0,0,0,0.35)",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 20,
  },
  categoryText: {
    color: "#FFFFFF",
    fontFamily: "Inter_500Medium",
    fontSize: 10,
  },
  info: {
    padding: 10,
    gap: 4,
  },
  title: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    lineHeight: 17,
  },
  price: {
    fontFamily: "Inter_700Bold",
    fontSize: 15,
  },
  footer: {
    gap: 2,
    marginTop: 2,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  location: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    flex: 1,
  },
  sellerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  seller: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
  },
});
