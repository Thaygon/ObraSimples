import { Feather } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";
import type { Professional } from "@/data/mockData";

interface Props {
  professionals: Professional[];
  selected: Professional | null;
  hasLocation: boolean;
  onMarkerPress: (p: Professional) => void;
}

export function MapComponent({ professionals, selected, onMarkerPress }: Props) {
  const colors = useColors();
  return (
    <View style={[styles.container, { backgroundColor: "#D1DCF5" }]}>
      <View style={styles.gridLayer}>
        {Array.from({ length: 12 }).map((_, i) => (
          <View key={i} style={[styles.gridLine, { borderColor: "rgba(27,79,216,0.08)" }]} />
        ))}
      </View>
      {professionals.map((p, i) => (
        <Pressable
          key={p.id}
          style={[
            styles.marker,
            {
              backgroundColor: selected?.id === p.id ? colors.accent : colors.primary,
              top: 40 + (i % 3) * 85 + (i % 2) * 15,
              left: 20 + (i % 4) * 75,
            },
          ]}
          onPress={() => onMarkerPress(p)}
        >
          <Text style={styles.markerText}>{p.initials}</Text>
        </Pressable>
      ))}
      <View
        style={[
          styles.badge,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Feather name="map-pin" size={13} color={colors.primary} />
        <Text style={[styles.badgeText, { color: colors.textSecondary }]}>
          Mapa interativo no app nativo
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { ...StyleSheet.absoluteFillObject, overflow: "hidden" },
  gridLayer: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: "row",
  },
  gridLine: {
    flex: 1,
    borderRightWidth: 1,
    height: "100%",
  },
  marker: {
    position: "absolute",
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2.5,
    borderColor: "#FFFFFF",
  },
  markerText: {
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
    fontSize: 11,
  },
  badge: {
    position: "absolute",
    bottom: 10,
    right: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  badgeText: { fontFamily: "Inter_500Medium", fontSize: 11 },
});
