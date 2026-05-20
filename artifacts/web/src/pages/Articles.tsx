import { useState, useEffect } from "react";
import { Link, useSearch } from "wouter";
import { ARTICLES, ARTICLE_CATEGORIES, Article } from "../lib/data";

export default function Articles() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const initialCategory = params.get("category") || "الكل";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const filtered = ARTICLES.filter((a) => {
    const matchCat = selectedCategory === "الكل" || a.category === selectedCategory;
    const matchQ = !query || a.title.includes(query) || a.author.includes(query);
    return matchCat && matchQ;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 style={{ color: "#F5ECD7", fontSize: 26, fontWeight: 800, marginBottom: 24 }}>المقالات</h1>

      {/* Search */}
      <div className="relative mb-6">
        <input
          type="text"
          placeholder="ابحث عن مقالة..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-xl px-4 py-3 text-sm outline-none"
          style={{
            backgroundColor: "#14142A",
            border: "1px solid #2A2A40",
            color: "#F5ECD7",
          }}
        />
        <span className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "#7A7A9D" }}>🔍</span>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap mb-8">
        {ARTICLE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className="px-4 py-2 rounded-full text-sm font-medium transition-all"
            style={{
              backgroundColor: selectedCategory === cat ? "#C9A227" : "#1E1E36",
              color: selectedCategory === cat ? "#0C0C1A" : "#C8B99A",
              border: `1px solid ${selectedCategory === cat ? "#C9A227" : "#2A2A40"}`,
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16" style={{ color: "#7A7A9D" }}>لا توجد مقالات</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}

function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/articles/${article.id}`}>
      <div
        className="rounded-2xl p-5 h-full cursor-pointer transition-all hover:border-yellow-700 flex flex-col"
        style={{ backgroundColor: "#14142A", border: "1px solid #2A2A40" }}
      >
        <div className="flex items-center gap-2 mb-3">
          <span
            className="px-2 py-1 rounded-full text-xs font-bold"
            style={{ backgroundColor: "rgba(201,162,39,0.15)", color: "#C9A227" }}
          >
            {article.category}
          </span>
          <span style={{ color: "#7A7A9D", fontSize: 11 }}>{article.date}</span>
        </div>
        <h3 style={{ color: "#F5ECD7", fontSize: 15, fontWeight: 700, marginBottom: 8, lineHeight: 1.6 }}>
          {article.title}
        </h3>
        <p style={{ color: "#C8B99A", fontSize: 13, lineHeight: 1.7, marginBottom: 16, flex: 1 }}>
          {article.description}
        </p>
        <div className="flex items-center gap-3 mt-auto">
          <span style={{ color: "#7A7A9D", fontSize: 11 }}>✍️ {article.author}</span>
          <span style={{ color: "#7A7A9D", fontSize: 11 }}>🕐 {article.readTime} د</span>
        </div>
      </div>
    </Link>
  );
}
