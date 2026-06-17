import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { StarRating } from "@/components/StarRating";
import { useColors } from "@/hooks/useColors";
import type { Professional } from "@/data/mockData";

interface ProfessionalCardProps {
  professional: Professional;
  compact?: boolean;
}

export function ProfessionalCard({
  professional,
  compact = false,
}: ProfessionalCardProps) {
  const colors = useColors();

  function handlePress() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/professional/${professional.id}`);
  }

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.95 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
          width: compact ? 160 : undefined,
          marginRight: compact ? 12 : 0,
        },
      ]}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.avatar,
            { backgroundColor: professional.avatarColor },
          ]}
        >
          <Text style={styles.avatarText}>{professional.initials}</Text>
          {professional.online && (
            <View
              style={[
                styles.onlineDot,
                { backgroundColor: colors.success, borderColor: colors.card },
              ]}
            />
          )}
        </View>
        <View style={styles.headerInfo}>
          <View style={styles.nameRow}>
            <Text
              style={[styles.name, { color: colors.text }]}
              numberOfLines={1}
            >
              {professional.name}
            </Text>
            {professional.verified && (
              <Feather name="check-circle" size={14} color={colors.primary} />
            )}
          </View>
          <Text style={[styles.profession, { color: colors.primary }]}>
            {professional.profession}
          </Text>
          <StarRating
            rating={professional.rating}
            count={professional.reviewCount}
            size={12}
          />
        </View>
      </View>

      {!compact && (
        <Text
          style={[styles.description, { color: colors.textSecondary }]}
          numberOfLines={2}
        >
          {professional.description}
        </Text>
      )}

      <View style={styles.footer}>
        <View style={styles.footerItem}>
          <Feather name="map-pin" size={12} color={colors.mutedForeground} />
          <Text style={[styles.footerText, { color: colors.mutedForeground }]}>
            {professional.distance}
          </Text>
        </View>
        <View
          style={[styles.priceBadge, { backgroundColor: colors.primaryLight }]}
        >
          <Text style={[styles.priceText, { color: colors.primary }]}>
            {professional.priceRange}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: "#1B4FD8",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: { elevation: 3 },
    }),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 10,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  avatarText: {
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
    fontSize: 16,
  },
  onlineDot: {
    position: "absolute",
    bottom: 1,
    right: 1,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
  },
  headerInfo: {
    flex: 1,
    gap: 2,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  name: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
    flex: 1,
  },
  profession: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
  },
  description: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 10,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  footerItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  footerText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
  },
  priceBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  priceText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 12,
  },
});
