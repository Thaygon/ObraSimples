import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

interface StarRatingProps {
  rating: number;
  count?: number;
  size?: number;
  showCount?: boolean;
}

export function StarRating({
  rating,
  count,
  size = 14,
  showCount = true,
}: StarRatingProps) {
  const colors = useColors();

  return (
    <View style={styles.container}>
      <Feather name="star" size={size} color="#F59E0B" />
      <Text style={[styles.rating, { color: colors.text, fontSize: size }]}>
        {rating.toFixed(1)}
      </Text>
      {showCount && count !== undefined && (
        <Text
          style={[
            styles.count,
            { color: colors.mutedForeground, fontSize: size - 2 },
          ]}
        >
          ({count})
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  rating: {
    fontFamily: "Inter_600SemiBold",
  },
  count: {
    fontFamily: "Inter_400Regular",
  },
});
