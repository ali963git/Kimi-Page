import { Link } from "wouter";
import { ARTICLES } from "../lib/data";

export default function ArticleDetail({ params }: { params: { id: string } }) {
  const article = ARTICLES.find((a) => a.id === params.id);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p style={{ color: "#7A7A9D", fontSize: 18 }}>المقالة غير موجودة</p>
        <Link href="/articles">
          <span style={{ color: "#C9A227", fontSize: 14, cursor: "pointer", marginTop: 16, display: "inline-block" }}>
            ← العودة إلى المقالات
          </span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link href="/articles">
        <span style={{ color: "#C9A227", fontSize: 13, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4, marginBottom: 24 }}>
          ← العودة إلى المقالات
        </span>
      </Link>

      {/* Header */}
      <div
        className="rounded-2xl p-8 mb-8"
        style={{ backgroundColor: "#14142A", border: "1px solid #2A2A40" }}
      >
        <div className="flex items-center gap-3 mb-4">
          <span
            className="px-3 py-1 rounded-full text-xs font-bold"
            style={{ backgroundColor: "rgba(201,162,39,0.15)", color: "#C9A227" }}
          >
            {article.category}
          </span>
          <span style={{ color: "#7A7A9D", fontSize: 12 }}>{article.date}</span>
        </div>
        <h1 style={{ color: "#F5ECD7", fontSize: 24, fontWeight: 800, lineHeight: 1.6, marginBottom: 16 }}>
          {article.title}
        </h1>
        <p style={{ color: "#C8B99A", fontSize: 15, lineHeight: 1.8, marginBottom: 20 }}>
          {article.description}
        </p>
        <div
          className="flex items-center gap-5 pt-4"
          style={{ borderTop: "1px solid #2A2A40" }}
        >
          <span style={{ color: "#C8B99A", fontSize: 13 }}>✍️ {article.author}</span>
          <span style={{ color: "#7A7A9D", fontSize: 13 }}>🕐 {article.readTime} دقائق للقراءة</span>
        </div>
      </div>

      {/* Content */}
      <div
        className="rounded-2xl p-8"
        style={{ backgroundColor: "#14142A", border: "1px solid #2A2A40" }}
      >
        <div
          style={{
            color: "#F5ECD7",
            fontSize: 16,
            lineHeight: 2.2,
            whiteSpace: "pre-wrap",
          }}
        >
          {article.content}
        </div>
      </div>
    </div>
  );
}
