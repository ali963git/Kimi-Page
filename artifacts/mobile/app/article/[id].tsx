import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { ARTICLES } from "@/constants/data";

const CATEGORY_COLORS: Record<string, string> = {
  عقيدة: "#8B5CF6",
  فقه: "#3B82F6",
  سيرة: "#10B981",
  تزكية: "#F59E0B",
  "قرآن وحديث": "#EF4444",
};

export default function ArticleDetailScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  const article = ARTICLES.find((a) => a.id === id);
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const catColor = article
    ? CATEGORY_COLORS[article.category] ?? colors.teal
    : colors.teal;

  if (!article) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.notFound, { paddingTop: topPadding + 20 }]}>
          <Feather name="alert-circle" size={40} color={colors.mutedForeground} />
          <Text style={[styles.notFoundText, { color: colors.mutedForeground }]}>
            المقالة غير موجودة
          </Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={[styles.backLink, { color: colors.teal }]}>العودة</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Custom Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: topPadding + 8,
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={[styles.backBtn, { backgroundColor: colors.secondary }]}
        >
          <Feather name="arrow-right" size={20} color={colors.cream} />
        </TouchableOpacity>
        <View style={[styles.catBadge, { backgroundColor: catColor }]}>
          <Text style={styles.catBadgeText}>{article.category}</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom: Platform.OS === "web" ? 60 : insets.bottom + 40,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Title */}
        <Text style={[styles.title, { color: colors.cream }]}>
          {article.title}
        </Text>

        {/* Meta */}
        <View style={[styles.metaRow, { borderColor: colors.border }]}>
          <View style={styles.metaItem}>
            <Feather name="user" size={13} color={colors.mutedForeground} />
            <Text style={[styles.metaText, { color: colors.creamDim }]}>
              {article.author}
            </Text>
          </View>
          <View style={[styles.metaDivider, { backgroundColor: colors.border }]} />
          <View style={styles.metaItem}>
            <Feather name="clock" size={13} color={colors.mutedForeground} />
            <Text style={[styles.metaText, { color: colors.creamDim }]}>
              {article.readTime} دقائق قراءة
            </Text>
          </View>
          <View style={[styles.metaDivider, { backgroundColor: colors.border }]} />
          <View style={styles.metaItem}>
            <Feather name="calendar" size={13} color={colors.mutedForeground} />
            <Text style={[styles.metaText, { color: colors.creamDim }]}>
              {article.date}
            </Text>
          </View>
        </View>

        {/* Description */}
        <View style={[styles.descBox, { backgroundColor: colors.card, borderColor: colors.gold + "44" }]}>
          <View style={[styles.descAccent, { backgroundColor: colors.gold }]} />
          <Text style={[styles.description, { color: colors.creamDim }]}>
            {article.description}
          </Text>
        </View>

        {/* Divider */}
        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Content */}
        <Text style={[styles.body, { color: colors.cream }]}>
          {article.content}
        </Text>

        {/* Share */}
        <TouchableOpacity
          style={[styles.shareBtn, { backgroundColor: colors.secondary, borderColor: colors.border }]}
        >
          <Feather name="share-2" size={16} color={colors.cream} />
          <Text style={[styles.shareBtnText, { color: colors.cream }]}>
            مشاركة المقالة
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  notFound: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  notFoundText: { fontSize: 16 },
  backLink: { fontSize: 15, fontWeight: "600" },
  header: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  catBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  catBadgeText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  content: { paddingHorizontal: 20, paddingTop: 24, gap: 20 },
  title: {
    fontSize: 22,
    fontWeight: "800",
    textAlign: "right",
    lineHeight: 34,
  },
  metaRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 10,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  metaItem: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 5,
  },
  metaText: { fontSize: 12 },
  metaDivider: { width: 1, height: 14 },
  descBox: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 16,
    flexDirection: "row-reverse",
    gap: 12,
  },
  descAccent: { width: 3, borderRadius: 2 },
  description: { flex: 1, fontSize: 14, lineHeight: 24, textAlign: "right" },
  divider: { height: 1 },
  body: {
    fontSize: 16,
    lineHeight: 30,
    textAlign: "right",
    letterSpacing: 0.2,
  },
  shareBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: 12,
    marginTop: 8,
  },
  shareBtnText: { fontSize: 14, fontWeight: "600" },
});
