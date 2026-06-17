import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router, useLocalSearchParams } from "expo-router";
import React, { useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { PROFESSIONALS, MOCK_MESSAGES, type Message } from "@/data/mockData";

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const professional = PROFESSIONALS.find((p) => p.id === id) ?? PROFESSIONALS[0];
  const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES[id ?? "1"] ?? []);
  const [text, setText] = useState("");
  const flatRef = useRef<FlatList>(null);
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  function handleSend() {
    if (!text.trim()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const msg: Message = {
      id: (Date.now() + Math.random()).toString().slice(0, 12),
      text: text.trim(),
      sender: "me",
      timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, msg]);
    setText("");
    setTimeout(() => flatRef.current?.scrollToEnd({ animated: true }), 100);

    setTimeout(() => {
      const reply: Message = {
        id: (Date.now() + Math.random()).toString().slice(0, 12),
        text: "Entendido! Vou verificar minha agenda e confirmar em breve.",
        sender: "other",
        timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, reply]);
      setTimeout(() => flatRef.current?.scrollToEnd({ animated: true }), 100);
    }, 1200);
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={0}
    >
      <View
        style={[
          styles.header,
          {
            backgroundColor: colors.card,
            borderBottomColor: colors.border,
            paddingTop: topPadding + 10,
          },
        ]}
      >
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={[styles.headerAvatar, { backgroundColor: professional.avatarColor }]}>
          <Text style={styles.headerAvatarText}>{professional.initials}</Text>
          {professional.online && (
            <View style={[styles.headerOnline, { backgroundColor: colors.success }]} />
          )}
        </View>
        <View style={styles.headerInfo}>
          <Text style={[styles.headerName, { color: colors.text }]}>
            {professional.name}
          </Text>
          <Text style={[styles.headerStatus, { color: professional.online ? colors.success : colors.mutedForeground }]}>
            {professional.online ? "Online agora" : "Offline"}
          </Text>
        </View>
        <TouchableOpacity style={styles.callBtn}>
          <Feather name="phone" size={20} color={colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Feather name="more-vertical" size={20} color={colors.mutedForeground} />
        </TouchableOpacity>
      </View>

      <FlatList
        ref={flatRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.messageWrapper,
              { justifyContent: item.sender === "me" ? "flex-end" : "flex-start" },
            ]}
          >
            {item.sender === "other" && (
              <View style={[styles.msgAvatar, { backgroundColor: professional.avatarColor }]}>
                <Text style={styles.msgAvatarText}>{professional.initials}</Text>
              </View>
            )}
            <View
              style={[
                styles.bubble,
                item.sender === "me"
                  ? { backgroundColor: colors.primary, borderBottomRightRadius: 4 }
                  : { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, borderBottomLeftRadius: 4 },
              ]}
            >
              <Text
                style={[
                  styles.bubbleText,
                  { color: item.sender === "me" ? "#FFFFFF" : colors.text },
                ]}
              >
                {item.text}
              </Text>
              <Text
                style={[
                  styles.bubbleTime,
                  { color: item.sender === "me" ? "rgba(255,255,255,0.7)" : colors.mutedForeground },
                ]}
              >
                {item.timestamp}
              </Text>
            </View>
          </View>
        )}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
      />

      <View
        style={[
          styles.inputBar,
          {
            backgroundColor: colors.card,
            borderTopColor: colors.border,
            paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 8),
          },
        ]}
      >
        <TouchableOpacity style={styles.attachBtn}>
          <Feather name="paperclip" size={20} color={colors.mutedForeground} />
        </TouchableOpacity>

        <View
          style={[
            styles.inputWrapper,
            { backgroundColor: colors.secondary, borderColor: colors.border },
          ]}
        >
          <TextInput
            style={[styles.input, { color: colors.text }]}
            value={text}
            onChangeText={setText}
            placeholder="Mensagem..."
            placeholderTextColor={colors.mutedForeground}
            multiline
            maxLength={500}
          />
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.sendBtn,
            {
              backgroundColor: text.trim() ? colors.primary : colors.secondary,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
          onPress={handleSend}
          disabled={!text.trim()}
        >
          <Feather
            name="send"
            size={18}
            color={text.trim() ? "#FFFFFF" : colors.mutedForeground}
          />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingBottom: 12, gap: 10, borderBottomWidth: 1 },
  backBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  headerAvatar: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center", position: "relative" },
  headerAvatarText: { color: "#FFFFFF", fontFamily: "Inter_700Bold", fontSize: 14 },
  headerOnline: { position: "absolute", bottom: 1, right: 1, width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: "#FFFFFF" },
  headerInfo: { flex: 1 },
  headerName: { fontFamily: "Inter_600SemiBold", fontSize: 15 },
  headerStatus: { fontFamily: "Inter_400Regular", fontSize: 12 },
  callBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  messagesList: { padding: 16, gap: 12 },
  messageWrapper: { flexDirection: "row", alignItems: "flex-end", gap: 8 },
  msgAvatar: { width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center", flexShrink: 0 },
  msgAvatarText: { color: "#FFFFFF", fontFamily: "Inter_700Bold", fontSize: 10 },
  bubble: { maxWidth: "75%", borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10, gap: 4 },
  bubbleText: { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 20 },
  bubbleTime: { fontFamily: "Inter_400Regular", fontSize: 10, alignSelf: "flex-end" },
  inputBar: { flexDirection: "row", alignItems: "flex-end", paddingHorizontal: 14, paddingTop: 10, gap: 8, borderTopWidth: 1 },
  attachBtn: { width: 38, height: 38, alignItems: "center", justifyContent: "center" },
  inputWrapper: { flex: 1, borderRadius: 20, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 8, minHeight: 40, maxHeight: 120 },
  input: { fontFamily: "Inter_400Regular", fontSize: 15, lineHeight: 20 },
  sendBtn: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
});
