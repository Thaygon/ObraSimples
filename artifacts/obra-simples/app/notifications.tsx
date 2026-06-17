import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

interface Notification {
  id: string;
  type: "proposal" | "message" | "review" | "promo";
  title: string;
  body: string;
  time: string;
  read: boolean;
}

const NOTIFICATIONS: Notification[] = [
  { id: "1", type: "proposal", title: "Nova proposta recebida", body: "Carlos Mendes enviou uma proposta para o seu serviço de elétrica.", time: "5 min", read: false },
  { id: "2", type: "message", title: "Nova mensagem", body: "Ana Paula Lima: Posso atender amanhã às 14h.", time: "1h", read: false },
  { id: "3", type: "review", title: "Avaliação recebida", body: "Você recebeu uma avaliação de 5 estrelas de Pedro A.", time: "3h", read: true },
  { id: "4", type: "proposal", title: "Proposta aceita!", body: "Roberto Silva aceitou sua contraproposta de R$ 150.", time: "1d", read: true },
  { id: "5", type: "promo", title: "Profissionais próximos", body: "3 eletricistas disponíveis agora na sua região.", time: "2d", read: true },
];

const TYPE_CONFIG = {
  proposal: { icon: "file-text" as const, color: "#1B4FD8", bg: "#EEF2FF" },
  message: { icon: "message-circle" as const, color: "#10B981", bg: "#DCFCE7" },
  review: { icon: "star" as const, color: "#F59E0B", bg: "#FEF3C7" },
  promo: { icon: "zap" as const, color: "#F97316", bg: "#FFF7ED" },
};

export default function NotificationsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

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
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>Notificações</Text>
        <TouchableOpacity>
          <Text style={[styles.markAll, { color: colors.primary }]}>Marcar todas</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={NOTIFICATIONS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const config = TYPE_CONFIG[item.type];
          return (
            <TouchableOpacity
              style={[
                styles.notification,
                {
                  backgroundColor: item.read ? colors.card : colors.primaryLight,
                  borderBottomColor: colors.border,
                },
              ]}
            >
              <View style={[styles.iconBadge, { backgroundColor: config.bg }]}>
                <Feather name={config.icon} size={20} color={config.color} />
              </View>
              <View style={styles.notifContent}>
                <View style={styles.notifHeader}>
                  <Text style={[styles.notifTitle, { color: colors.text }]}>
                    {item.title}
                  </Text>
                  {!item.read && (
                    <View style={[styles.unreadDot, { backgroundColor: colors.primary }]} />
                  )}
                </View>
                <Text style={[styles.notifBody, { color: colors.textSecondary }]} numberOfLines={2}>
                  {item.body}
                </Text>
                <Text style={[styles.notifTime, { color: colors.mutedForeground }]}>
                  {item.time}
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
        contentContainerStyle={{ paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 20) }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingBottom: 14, borderBottomWidth: 1 },
  backBtn: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  title: { fontFamily: "Inter_700Bold", fontSize: 20 },
  markAll: { fontFamily: "Inter_500Medium", fontSize: 14 },
  notification: { flexDirection: "row", alignItems: "flex-start", padding: 16, gap: 12, borderBottomWidth: 1 },
  iconBadge: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center", flexShrink: 0 },
  notifContent: { flex: 1, gap: 3 },
  notifHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  notifTitle: { fontFamily: "Inter_600SemiBold", fontSize: 14, flex: 1 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, marginLeft: 8 },
  notifBody: { fontFamily: "Inter_400Regular", fontSize: 13, lineHeight: 18 },
  notifTime: { fontFamily: "Inter_400Regular", fontSize: 12 },
});
