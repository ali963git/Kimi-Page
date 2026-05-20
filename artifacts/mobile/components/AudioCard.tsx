import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import type { AudioTrack } from "@/constants/data";

interface AudioCardProps {
  track: AudioTrack;
  isPlaying: boolean;
  onPress: () => void;
}

const TYPE_ICONS: Record<string, keyof typeof Feather.glyphMap> = {
  قرآن: "book-open",
  محاضرة: "mic",
  أذكار: "sun",
  أناشيد: "music",
};

const TYPE_COLORS: Record<string, string> = {
  قرآن: "#C9A227",
  محاضرة: "#4DB6AC",
  أذكار: "#8B5CF6",
  أناشيد: "#F59E0B",
};

export function AudioCard({ track, isPlaying, onPress }: AudioCardProps) {
  const colors = useColors();
  const iconName = TYPE_ICONS[track.type] ?? "music";
  const typeColor = TYPE_COLORS[track.type] ?? colors.teal;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.card,
        {
          backgroundColor: isPlaying ? colors.secondary : colors.card,
          borderColor: isPlaying ? colors.gold : colors.border,
        },
      ]}
    >
      <View style={[styles.iconBox, { backgroundColor: typeColor + "22" }]}>
        <Feather name={iconName} size={20} color={typeColor} />
      </View>
      <View style={styles.info}>
        <Text style={[styles.title, { color: colors.cream }]} numberOfLines={1}>
          {track.title}
        </Text>
        <Text style={[styles.speaker, { color: colors.creamDim }]} numberOfLines={1}>
          {track.speaker}
        </Text>
      </View>
      <View style={styles.right}>
        <Text style={[styles.duration, { color: colors.mutedForeground }]}>
          {track.duration}
        </Text>
        <View
          style={[
            styles.playBtn,
            { backgroundColor: isPlaying ? colors.gold : colors.secondary },
          ]}
        >
          <Feather
            name={isPlaying ? "pause" : "play"}
            size={14}
            color={isPlaying ? colors.deep : colors.cream}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "right",
  },
  speaker: {
    fontSize: 12,
    textAlign: "right",
  },
  right: {
    alignItems: "center",
    gap: 6,
  },
  duration: {
    fontSize: 11,
  },
  playBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
});
