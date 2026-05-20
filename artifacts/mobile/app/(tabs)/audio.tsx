import React, { useState } from "react";
import {
  FlatList,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { AUDIO_TRACKS, AUDIO_TYPES } from "@/constants/data";
import { AudioCard } from "@/components/AudioCard";
import { CategoryPill } from "@/components/CategoryPill";

export default function AudioScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [selectedType, setSelectedType] = useState("الكل");
  const [playingId, setPlayingId] = useState<string | null>(null);

  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const filtered = AUDIO_TRACKS.filter(
    (t) => selectedType === "الكل" || t.type === selectedType
  );

  const playing = AUDIO_TRACKS.find((t) => t.id === playingId);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: topPadding + 12,
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.title, { color: colors.gold }]}>الصوتيات</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          {filtered.length} مقطع صوتي
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesRow}
        >
          {AUDIO_TYPES.map((type) => (
            <CategoryPill
              key={type}
              label={type}
              active={selectedType === type}
              onPress={() => setSelectedType(type)}
            />
          ))}
        </ScrollView>
      </View>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AudioCard
            track={item}
            isPlaying={playingId === item.id}
            onPress={() =>
              setPlayingId(playingId === item.id ? null : item.id)
            }
          />
        )}
        contentContainerStyle={[
          styles.list,
          {
            paddingBottom: playing
              ? Platform.OS === "web"
                ? 34 + 84 + 90
                : 190
              : Platform.OS === "web"
              ? 34 + 84
              : 100,
          },
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <Feather name="headphones" size={40} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              لا توجد مقاطع صوتية
            </Text>
          </View>
        )}
      />

      {/* Mini Player */}
      {playing && (
        <View
          style={[
            styles.miniPlayer,
            {
              backgroundColor: colors.card,
              borderTopColor: colors.gold,
              bottom: Platform.OS === "web" ? 34 + 84 : insets.bottom + 80,
            },
          ]}
        >
          <TouchableOpacity
            onPress={() => setPlayingId(null)}
            style={styles.closeBtn}
          >
            <Feather name="x" size={16} color={colors.mutedForeground} />
          </TouchableOpacity>
          <View style={styles.miniInfo}>
            <Text style={[styles.miniTitle, { color: colors.cream }]} numberOfLines={1}>
              {playing.title}
            </Text>
            <Text style={[styles.miniSpeaker, { color: colors.creamDim }]} numberOfLines={1}>
              {playing.speaker}
            </Text>
          </View>
          <View style={styles.miniControls}>
            <TouchableOpacity
              style={[styles.miniBtn, { backgroundColor: colors.secondary }]}
            >
              <Feather name="skip-back" size={14} color={colors.cream} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.mainBtn, { backgroundColor: colors.gold }]}
              onPress={() => setPlayingId(null)}
            >
              <Feather name="pause" size={18} color={colors.deep} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.miniBtn, { backgroundColor: colors.secondary }]}
            >
              <Feather name="skip-forward" size={14} color={colors.cream} />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    gap: 8,
  },
  title: { fontSize: 26, fontWeight: "800", textAlign: "right" },
  subtitle: { fontSize: 13, textAlign: "right" },
  categoriesRow: {
    flexDirection: "row-reverse",
    gap: 4,
    paddingVertical: 4,
  },
  list: { paddingTop: 16 },
  empty: { alignItems: "center", paddingTop: 60, gap: 12 },
  emptyText: { fontSize: 15 },
  miniPlayer: {
    position: "absolute",
    left: 16,
    right: 16,
    borderRadius: 16,
    borderTopWidth: 2,
    padding: 14,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  closeBtn: {
    padding: 4,
  },
  miniInfo: {
    flex: 1,
    gap: 2,
  },
  miniTitle: {
    fontSize: 13,
    fontWeight: "600",
    textAlign: "right",
  },
  miniSpeaker: {
    fontSize: 11,
    textAlign: "right",
  },
  miniControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  miniBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  mainBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
});
