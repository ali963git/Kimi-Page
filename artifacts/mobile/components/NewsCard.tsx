import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import type { NewsItem } from "@/constants/data";

interface NewsCardProps {
  item: NewsItem;
  onPress: () => void;
}

export function NewsCard({ item, onPress }: NewsCardProps) {
  const colors = useColors();
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={[styles.source, { color: colors.teal }]}>{item.source}</Text>
          <Text style={[styles.date, { color: colors.mutedForeground }]}>{item.date}</Text>
        </View>
        <Text style={[styles.title, { color: colors.cream }]} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={[styles.summary, { color: colors.creamDim }]} numberOfLines={2}>
          {item.summary}
        </Text>
      </View>
      <Feather name="chevron-left" size={16} color={colors.mutedForeground} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
  },
  content: {
    flex: 1,
    gap: 6,
  },
  topRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
  },
  source: {
    fontSize: 11,
    fontWeight: "700",
  },
  date: {
    fontSize: 11,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    textAlign: "right",
    lineHeight: 22,
  },
  summary: {
    fontSize: 12,
    textAlign: "right",
    lineHeight: 18,
  },
});
