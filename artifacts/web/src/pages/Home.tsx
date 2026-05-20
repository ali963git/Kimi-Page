import { Link } from "wouter";
import { ARTICLES, AUDIO_TRACKS, NEWS, ARTICLE_CATEGORIES } from "../lib/data";

const VERSE = "وَالذَّاكِرِينَ اللَّهَ كَثِيرًا وَالذَّاكِرَاتِ";
const VERSE_REF = "الأحزاب: ٣٥";

const categoryIcons: Record<string, string> = {
  "عقيدة": "📖",
  "فقه": "⚖️",
  "سيرة": "🕌",
  "تزكية": "🌙",
  "قرآن وحديث": "📿",
};

export default function Home() {
  const featured = ARTICLES[0];
  const recentAudio = AUDIO_TRACKS.slice(0, 3);
  const recentNews = NEWS.slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Verse Banner */}
      <div
        className="rounded-2xl p-8 mb-10 text-center relative overflow-hidden"
        style={{ backgroundColor: "#14142A", border: "1px solid rgba(201,162,39,0.25)" }}
      >
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{ background: "linear-gradient(90deg, transparent, #C9A227, transparent)" }}
        />
        <p style={{ color: "#E8C84D", fontSize: 22, fontWeight: 700, lineHeight: 1.8, marginBottom: 8 }}>
          {VERSE}
        </p>
        <p style={{ color: "#C8B99A", fontSize: 14 }}>{VERSE_REF}</p>
        <div
          className="absolute bottom-0 left-0 right-0 h-1"
          style={{ background: "linear-gradient(90deg, transparent, #C9A227, transparent)" }}
        />
      </div>

      {/* Categories */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 style={{ color: "#F5ECD7", fontSize: 18, fontWeight: 700 }}>تصفح حسب الموضوع</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {ARTICLE_CATEGORIES.slice(1).map((cat) => (
            <Link key={cat} href={`/articles?category=${encodeURIComponent(cat)}`}>
              <div
                className="rounded-xl p-4 text-center cursor-pointer transition-all hover:scale-105"
                style={{ backgroundColor: "#1E1E36", border: "1px solid #2A2A40" }}
              >
                <div style={{ fontSize: 24, marginBottom: 6 }}>{categoryIcons[cat] || "📚"}</div>
                <p style={{ color: "#C8B99A", fontSize: 13, fontWeight: 600 }}>{cat}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Article */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 style={{ color: "#F5ECD7", fontSize: 18, fontWeight: 700 }}>المقالة المميزة</h2>
          <Link href="/articles">
            <span style={{ color: "#C9A227", fontSize: 13, cursor: "pointer" }}>عرض الكل ←</span>
          </Link>
        </div>
        <Link href={`/articles/${featured.id}`}>
          <div
            className="rounded-2xl p-6 cursor-pointer transition-all hover:border-yellow-600"
            style={{ backgroundColor: "#14142A", border: "1px solid #2A2A40" }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span
                className="px-3 py-1 rounded-full text-xs font-bold"
                style={{ backgroundColor: "rgba(201,162,39,0.15)", color: "#C9A227" }}
              >
                {featured.category}
              </span>
              <span style={{ color: "#7A7A9D", fontSize: 12 }}>{featured.date}</span>
            </div>
            <h3 style={{ color: "#F5ECD7", fontSize: 20, fontWeight: 700, marginBottom: 10, lineHeight: 1.6 }}>
              {featured.title}
            </h3>
            <p style={{ color: "#C8B99A", fontSize: 14, lineHeight: 1.8, marginBottom: 16 }}>
              {featured.description}
            </p>
            <div className="flex items-center gap-4">
              <span style={{ color: "#7A7A9D", fontSize: 12 }}>✍️ {featured.author}</span>
              <span style={{ color: "#7A7A9D", fontSize: 12 }}>🕐 {featured.readTime} دقائق</span>
            </div>
          </div>
        </Link>
      </div>

      {/* Two column grid: Audio + News */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Recent Audio */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 style={{ color: "#F5ECD7", fontSize: 18, fontWeight: 700 }}>الصوتيات الحديثة</h2>
            <Link href="/audio">
              <span style={{ color: "#C9A227", fontSize: 13, cursor: "pointer" }}>عرض الكل ←</span>
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {recentAudio.map((track) => (
              <div
                key={track.id}
                className="rounded-xl p-4 flex items-center gap-4"
                style={{ backgroundColor: "#14142A", border: "1px solid #2A2A40" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "rgba(201,162,39,0.15)" }}
                >
                  <span style={{ color: "#C9A227", fontSize: 16 }}>▶</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p style={{ color: "#F5ECD7", fontSize: 14, fontWeight: 600, marginBottom: 3 }} className="truncate">
                    {track.title}
                  </p>
                  <p style={{ color: "#7A7A9D", fontSize: 12 }}>{track.speaker} • {track.duration}</p>
                </div>
                <span
                  className="px-2 py-1 rounded-full text-xs flex-shrink-0"
                  style={{ backgroundColor: "#1E1E36", color: "#C8B99A" }}
                >
                  {track.type}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent News */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 style={{ color: "#F5ECD7", fontSize: 18, fontWeight: 700 }}>آخر الأخبار</h2>
            <Link href="/news">
              <span style={{ color: "#C9A227", fontSize: 13, cursor: "pointer" }}>عرض الكل ←</span>
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {recentNews.map((item) => (
              <div
                key={item.id}
                className="rounded-xl p-4"
                style={{ backgroundColor: "#14142A", border: "1px solid #2A2A40" }}
              >
                <p style={{ color: "#F5ECD7", fontSize: 14, fontWeight: 600, marginBottom: 6, lineHeight: 1.6 }}>
                  {item.title}
                </p>
                <p style={{ color: "#7A7A9D", fontSize: 12 }}>{item.source} • {item.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
