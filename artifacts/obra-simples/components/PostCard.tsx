import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useColors } from "@/hooks/useColors";
import type { Post } from "@/data/mockData";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const colors = useColors();
  const [liked, setLiked] = useState(post.liked);
  const [likeCount, setLikeCount] = useState(post.likes);

  function handleLike() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  }

  function handleProfessionalPress() {
    router.push(`/professional/${post.professionalId}`);
  }

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <TouchableOpacity
        style={styles.author}
        onPress={handleProfessionalPress}
        activeOpacity={0.7}
      >
        <View
          style={[styles.avatar, { backgroundColor: post.avatarColor }]}
        >
          <Text style={styles.avatarText}>{post.initials}</Text>
        </View>
        <View style={styles.authorInfo}>
          <Text style={[styles.authorName, { color: colors.text }]}>
            {post.professionalName}
          </Text>
          <View style={styles.metaRow}>
            <View
              style={[
                styles.categoryBadge,
                { backgroundColor: colors.primaryLight },
              ]}
            >
              <Text style={[styles.categoryText, { color: colors.primary }]}>
                {post.category}
              </Text>
            </View>
            <Text style={[styles.time, { color: colors.mutedForeground }]}>
              {post.timestamp}
            </Text>
          </View>
        </View>
        <Feather name="more-horizontal" size={20} color={colors.mutedForeground} />
      </TouchableOpacity>

      <LinearGradient
        colors={post.imageGradient}
        style={styles.image}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.imageBadge}>
          <Text style={styles.imageBadgeText}>{post.category}</Text>
        </View>
      </LinearGradient>

      <View style={styles.body}>
        <Text style={[styles.description, { color: colors.text }]}>
          {post.description}
        </Text>
      </View>

      <View style={[styles.actions, { borderTopColor: colors.border }]}>
        <TouchableOpacity style={styles.actionBtn} onPress={handleLike}>
          <Feather
            name="heart"
            size={20}
            color={liked ? "#EF4444" : colors.mutedForeground}
          />
          <Text
            style={[
              styles.actionText,
              {
                color: liked ? "#EF4444" : colors.mutedForeground,
              },
            ]}
          >
            {likeCount}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <Feather name="message-circle" size={20} color={colors.mutedForeground} />
          <Text style={[styles.actionText, { color: colors.mutedForeground }]}>
            {post.comments}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <Feather name="send" size={20} color={colors.mutedForeground} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.hireBtn, { backgroundColor: colors.primary }]}
          onPress={handleProfessionalPress}
        >
          <Text style={styles.hireBtnText}>Contratar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: { elevation: 2 },
    }),
  },
  author: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 10,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
    fontSize: 14,
  },
  authorInfo: {
    flex: 1,
    gap: 3,
  },
  authorName: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 20,
  },
  categoryText: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
  },
  time: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
  },
  image: {
    height: 200,
    width: "100%",
    justifyContent: "flex-end",
    padding: 12,
  },
  imageBadge: {
    backgroundColor: "rgba(0,0,0,0.4)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  imageBadgeText: {
    color: "#FFFFFF",
    fontFamily: "Inter_600SemiBold",
    fontSize: 12,
  },
  body: {
    padding: 14,
    paddingTop: 10,
  },
  description: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    lineHeight: 20,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
    gap: 12,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  actionText: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
  },
  hireBtn: {
    marginLeft: "auto",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  hireBtnText: {
    color: "#FFFFFF",
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
  },
});
