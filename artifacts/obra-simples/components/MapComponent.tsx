import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import MapView, { Marker, PROVIDER_DEFAULT } from "react-native-maps";

import { useColors } from "@/hooks/useColors";
import type { Professional } from "@/data/mockData";

const SP_REGION = {
  latitude: -23.5505,
  longitude: -46.6333,
  latitudeDelta: 0.04,
  longitudeDelta: 0.04,
};

interface Props {
  professionals: Professional[];
  selected: Professional | null;
  hasLocation: boolean;
  onMarkerPress: (p: Professional) => void;
}

export function MapComponent({ professionals, selected, hasLocation, onMarkerPress }: Props) {
  const colors = useColors();
  return (
    <MapView
      provider={PROVIDER_DEFAULT}
      style={StyleSheet.absoluteFill}
      initialRegion={SP_REGION}
      showsUserLocation={hasLocation}
      showsMyLocationButton={false}
    >
      {professionals.map((p) => (
        <Marker
          key={p.id}
          coordinate={{ latitude: p.lat, longitude: p.lng }}
          onPress={() => onMarkerPress(p)}
        >
          <View
            style={[
              styles.markerBubble,
              {
                backgroundColor: selected?.id === p.id ? colors.accent : colors.primary,
              },
            ]}
          >
            <Text style={styles.markerText}>{p.initials}</Text>
          </View>
        </Marker>
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  markerBubble: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2.5,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  markerText: {
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
    fontSize: 11,
  },
});
