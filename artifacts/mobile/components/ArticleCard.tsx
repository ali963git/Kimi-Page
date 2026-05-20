import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useColors } from "@/hooks/useColors";
import type { Article } from "@/constants/data";

interface ArticleCardProps {
  article: Article;
  onPress: () => void;
  variant?: "featured" | "compact";
}

const CATEGORY_COLORS: Record<string, string> = {
  عقيدة: "#8B5CF6",
  فقه: "#3B82F6",
  سيرة: "#10B981",
  تزكية: "#F59E0B",
  "قرآن وحديث": "#EF4444",
};

export function ArticleCard({
  article,
  onPress,
  variant = "compact",
}: ArticleCardProps) {
  const colors = useColors();
  const catColor = CATEGORY_COLORS[article.category] ?? colors.teal;

  if (variant === "featured") {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        style={[styles.featured, { backgroundColor: colors.card, borderColor: colors.border }]}
      >
        <View style={[styles.featuredBadge, { backgroundColor: catColor }]}>
          <Text style={styles.badgeText}>{article.category}</Text>
        </View>
        <View style={[styles.goldBar, { backgroundColor: colors.gold }]} />
        <Text style={[styles.featuredTitle, { color: colors.cream }]} numberOfLines={2}>
          {article.title}
        </Text>
        <Text style={[styles.featuredDesc, { color: colors.creamDim }]} numberOfLines={3}>
          {article.description}
        </Text>
        <View style={styles.meta}>
          <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
            {article.readTime} دقائق قراءة
          </Text>
          <Text style={[styles.metaDot, { color: colors.mutedForeground }]}>•</Text>
          <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
            {article.author}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.compact, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
      <View style={styles.compactContent}>
        <View style={[styles.catDot, { backgroundColor: catColor }]} />
        <View style={styles.compactText}>
          <View style={styles.compactTopRow}>
            <Text style={[styles.compactCat, { color: catColor }]}>{article.category}</Text>
            <Text style={[styles.compactRead, { color: colors.mutedForeground }]}>
              {article.readTime} د
            </Text>
          </View>
          <Text style={[styles.compactTitle, { color: colors.cream }]} numberOfLines={2}>
            {article.title}
          </Text>
          <Text style={[styles.compactAuthor, { color: colors.mutedForeground }]} numberOfLines={1}>
            {article.author} — {article.date}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  featured: {
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    gap: 10,
  },
  featuredBadge: {
    alignSelf: "flex-end",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
  },
  goldBar: {
    height: 2,
    width: 40,
    borderRadius: 1,
    alignSelf: "flex-end",
  },
  featuredTitle: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "right",
    lineHeight: 30,
  },
  featuredDesc: {
    fontSize: 14,
    lineHeight: 22,
    textAlign: "right",
  },
  meta: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 6,
  },
  metaText: {
    fontSize: 12,
  },
  metaDot: {
    fontSize: 12,
  },
  compact: {
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
  },
  compactContent: {
    flexDirection: "row-reverse",
    gap: 12,
    alignItems: "flex-start",
  },
  catDot: {
    width: 4,
    height: "100%",
    borderRadius: 2,
    minHeight: 60,
  },
  compactText: {
    flex: 1,
    gap: 4,
  },
  compactTopRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
  },
  compactCat: {
    fontSize: 11,
    fontWeight: "700",
  },
  compactRead: {
    fontSize: 11,
  },
  compactTitle: {
    fontSize: 15,
    fontWeight: "600",
    textAlign: "right",
    lineHeight: 22,
  },
  compactAuthor: {
    fontSize: 12,
    textAlign: "right",
  },
});
