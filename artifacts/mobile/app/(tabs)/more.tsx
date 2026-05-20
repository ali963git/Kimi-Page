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
import { NEWS, LESSONS } from "@/constants/data";
import { NewsCard } from "@/components/NewsCard";
import { SectionHeader } from "@/components/SectionHeader";

type Tab = "news" | "lessons" | "about";

export default function MoreScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<Tab>("news");

  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const tabs: { key: Tab; label: string; icon: keyof typeof Feather.glyphMap }[] = [
    { key: "news", label: "الأخبار", icon: "rss" },
    { key: "lessons", label: "الدروس", icon: "calendar" },
    { key: "about", label: "عن المنصة", icon: "info" },
  ];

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
        <Text style={[styles.title, { color: colors.gold }]}>المزيد</Text>

        {/* Tab Bar */}
        <View style={[styles.tabBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              style={[
                styles.tabItem,
                activeTab === tab.key && {
                  backgroundColor: colors.gold,
                  borderRadius: 8,
                },
              ]}
            >
              <Feather
                name={tab.icon}
                size={15}
                color={activeTab === tab.key ? colors.deep : colors.mutedForeground}
              />
              <Text
                style={[
                  styles.tabLabel,
                  { color: activeTab === tab.key ? colors.deep : colors.mutedForeground },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Content */}
      {activeTab === "news" && (
        <FlatList
          data={NEWS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <NewsCard item={item} onPress={() => {}} />}
          contentContainerStyle={[
            styles.list,
            { paddingBottom: Platform.OS === "web" ? 34 + 84 : 100 },
          ]}
          showsVerticalScrollIndicator={false}
        />
      )}

      {activeTab === "lessons" && (
        <ScrollView
          contentContainerStyle={[
            styles.list,
            { paddingBottom: Platform.OS === "web" ? 34 + 84 : 100 },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <SectionHeader title="الدروس العلمية" />
          {LESSONS.map((lesson) => (
            <TouchableOpacity
              key={lesson.id}
              activeOpacity={0.8}
              style={[
                styles.lessonCard,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <View style={[styles.lessonIconBox, { backgroundColor: colors.gold + "22" }]}>
                <Feather name="book" size={20} color={colors.gold} />
              </View>
              <View style={styles.lessonInfo}>
                <Text style={[styles.lessonSeries, { color: colors.teal }]}>
                  {lesson.series}
                </Text>
                <Text style={[styles.lessonTitle, { color: colors.cream }]}>
                  {lesson.title}
                </Text>
                <Text style={[styles.lessonScholar, { color: colors.creamDim }]}>
                  {lesson.scholar}
                </Text>
                <View style={styles.lessonDateRow}>
                  <Feather name="clock" size={11} color={colors.mutedForeground} />
                  <Text style={[styles.lessonDate, { color: colors.mutedForeground }]}>
                    {lesson.date}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {activeTab === "about" && (
        <ScrollView
          contentContainerStyle={[
            styles.list,
            { paddingBottom: Platform.OS === "web" ? 34 + 84 : 100 },
          ]}
          showsVerticalScrollIndicator={false}
        >
          {/* Logo area */}
          <View style={styles.aboutHero}>
            <View style={[styles.aboutLogo, { backgroundColor: colors.card, borderColor: colors.gold + "44" }]}>
              <Text style={[styles.aboutLogoText, { color: colors.gold }]}>الذاكرون</Text>
            </View>
            <Text style={[styles.aboutVerse, { color: colors.goldLight }]}>
              {"وَالذَّاكِرِينَ اللَّهَ كَثِيرًا وَالذَّاكِرَاتِ"}
            </Text>
            <Text style={[styles.aboutDesc, { color: colors.creamDim }]}>
              منصتك الإسلامية الشاملة للعلم والإيمان
            </Text>
          </View>

          {/* Features */}
          {[
            { icon: "book-open" as const, title: "المقالات الشرعية", desc: "مقالات موثوقة في العقيدة والفقه والسيرة والتزكية" },
            { icon: "headphones" as const, title: "الصوتيات الإسلامية", desc: "تلاوات قرآنية ومحاضرات وأذكار وأناشيد إسلامية" },
            { icon: "video" as const, title: "المرئيات الدعوية", desc: "دروس مصورة ومحاضرات وبرامج إسلامية متنوعة" },
            { icon: "rss" as const, title: "الأخبار الإسلامية", desc: "آخر مستجدات العالم الإسلامي من مصادر موثوقة" },
          ].map((f) => (
            <View
              key={f.title}
              style={[styles.featureCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <View style={[styles.featureIcon, { backgroundColor: colors.gold + "22" }]}>
                <Feather name={f.icon} size={22} color={colors.gold} />
              </View>
              <View style={styles.featureText}>
                <Text style={[styles.featureTitle, { color: colors.cream }]}>{f.title}</Text>
                <Text style={[styles.featureDesc, { color: colors.creamDim }]}>{f.desc}</Text>
              </View>
            </View>
          ))}

          {/* Contact */}
          <View style={[styles.contactCard, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
            <Text style={[styles.contactTitle, { color: colors.cream }]}>تواصل معنا</Text>
            <TouchableOpacity style={[styles.contactBtn, { backgroundColor: colors.gold }]}>
              <Feather name="mail" size={16} color={colors.deep} />
              <Text style={[styles.contactBtnText, { color: colors.deep }]}>
                info@althakirun.com
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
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
    gap: 12,
  },
  title: { fontSize: 26, fontWeight: "800", textAlign: "right" },
  tabBar: {
    flexDirection: "row-reverse",
    borderRadius: 10,
    borderWidth: 1,
    padding: 4,
  },
  tabItem: {
    flex: 1,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    gap: 5,
  },
  tabLabel: { fontSize: 12, fontWeight: "600" },
  list: { paddingTop: 16, gap: 0 },
  lessonCard: {
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    flexDirection: "row-reverse",
    gap: 14,
  },
  lessonIconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  lessonInfo: { flex: 1, gap: 4 },
  lessonSeries: { fontSize: 11, fontWeight: "700", textAlign: "right" },
  lessonTitle: { fontSize: 15, fontWeight: "700", textAlign: "right" },
  lessonScholar: { fontSize: 12, textAlign: "right" },
  lessonDateRow: { flexDirection: "row-reverse", alignItems: "center", gap: 4 },
  lessonDate: { fontSize: 11 },
  aboutHero: { alignItems: "center", padding: 28, gap: 14 },
  aboutLogo: {
    width: 100,
    height: 100,
    borderRadius: 24,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  aboutLogoText: { fontSize: 18, fontWeight: "800" },
  aboutVerse: { fontSize: 14, textAlign: "center", lineHeight: 24 },
  aboutDesc: { fontSize: 14, textAlign: "center" },
  featureCard: {
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 14,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  featureText: { flex: 1, gap: 4 },
  featureTitle: { fontSize: 15, fontWeight: "700", textAlign: "right" },
  featureDesc: { fontSize: 12, textAlign: "right", lineHeight: 18 },
  contactCard: {
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 12,
    borderWidth: 1,
    padding: 20,
    alignItems: "center",
    gap: 14,
  },
  contactTitle: { fontSize: 16, fontWeight: "700" },
  contactBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    gap: 8,
  },
  contactBtnText: { fontSize: 13, fontWeight: "600" },
});
