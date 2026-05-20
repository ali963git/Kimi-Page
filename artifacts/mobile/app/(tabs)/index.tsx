import React from "react";
import {
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { ARTICLES, AUDIO_TRACKS, NEWS, ARTICLE_CATEGORIES } from "@/constants/data";
import { SectionHeader } from "@/components/SectionHeader";
import { ArticleCard } from "@/components/ArticleCard";
import { AudioCard } from "@/components/AudioCard";
import { NewsCard } from "@/components/NewsCard";
import { CategoryPill } from "@/components/CategoryPill";

const VERSE = "وَالذَّاكِرِينَ اللَّهَ كَثِيرًا وَالذَّاكِرَاتِ";
const VERSE_REF = "الأحزاب: ٣٥";

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [playingId, setPlayingId] = React.useState<string | null>(null);

  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const featuredArticle = ARTICLES[0];
  const recentAudio = AUDIO_TRACKS.slice(0, 3);
  const recentNews = NEWS.slice(0, 3);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: topPadding + 12,
          paddingBottom: Platform.OS === "web" ? 34 + 84 : 100,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={[styles.iconBtn, { backgroundColor: colors.secondary }]}
          >
            <Feather name="bell" size={18} color={colors.cream} />
          </TouchableOpacity>
        </View>
        <View style={styles.headerCenter}>
          <Text style={[styles.appName, { color: colors.gold }]}>الذاكرون</Text>
          <Text style={[styles.appSub, { color: colors.mutedForeground }]}>
            منصتك الإسلامية الشاملة
          </Text>
        </View>
        <View style={styles.headerRight} />
      </View>

      {/* Verse Banner */}
      <View style={[styles.verseBanner, { backgroundColor: colors.card, borderColor: colors.gold + "33" }]}>
        <View style={[styles.verseDecoLeft, { backgroundColor: colors.gold }]} />
        <View style={styles.verseContent}>
          <Text style={[styles.verseText, { color: colors.goldLight }]}>{VERSE}</Text>
          <Text style={[styles.verseRef, { color: colors.creamDim }]}>{VERSE_REF}</Text>
        </View>
        <View style={[styles.verseDecoRight, { backgroundColor: colors.gold }]} />
      </View>

      {/* Category Quick Nav */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesRow}
        style={styles.categoriesScroll}
      >
        {ARTICLE_CATEGORIES.slice(1).map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => router.push({ pathname: "/(tabs)/articles", params: { category: cat } })}
            style={[styles.quickCat, { backgroundColor: colors.secondary, borderColor: colors.border }]}
          >
            <Text style={[styles.quickCatText, { color: colors.creamDim }]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Featured Article */}
      <SectionHeader
        title="المقالة المميزة"
        onSeeAll={() => router.push("/(tabs)/articles")}
      />
      <ArticleCard
        article={featuredArticle}
        variant="featured"
        onPress={() => router.push({ pathname: "/article/[id]", params: { id: featuredArticle.id } })}
      />

      <View style={styles.spacer} />

      {/* Recent Audio */}
      <SectionHeader
        title="الصوتيات الحديثة"
        onSeeAll={() => router.push("/(tabs)/audio")}
      />
      {recentAudio.map((track) => (
        <AudioCard
          key={track.id}
          track={track}
          isPlaying={playingId === track.id}
          onPress={() =>
            setPlayingId(playingId === track.id ? null : track.id)
          }
        />
      ))}

      <View style={styles.spacer} />

      {/* Recent News */}
      <SectionHeader
        title="آخر الأخبار"
        onSeeAll={() => router.push("/(tabs)/more")}
      />
      {recentNews.map((item) => (
        <NewsCard key={item.id} item={item} onPress={() => {}} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { gap: 0 },
  header: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  headerLeft: { width: 40 },
  headerRight: { width: 40 },
  headerCenter: { flex: 1, alignItems: "center" },
  appName: { fontSize: 24, fontWeight: "800", letterSpacing: 1 },
  appSub: { fontSize: 11, marginTop: 2 },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  verseBanner: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 10,
  },
  verseDecoLeft: { width: 3, height: 40, borderRadius: 2 },
  verseDecoRight: { width: 3, height: 40, borderRadius: 2 },
  verseContent: { flex: 1, alignItems: "center", gap: 6 },
  verseText: { fontSize: 14, fontWeight: "600", textAlign: "center", lineHeight: 22 },
  verseRef: { fontSize: 11, textAlign: "center" },
  categoriesScroll: { marginBottom: 24 },
  categoriesRow: {
    paddingHorizontal: 16,
    gap: 8,
    flexDirection: "row-reverse",
  },
  quickCat: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  quickCatText: { fontSize: 12, fontWeight: "600" },
  spacer: { height: 24 },
});
