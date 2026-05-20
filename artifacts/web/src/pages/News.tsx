import { NEWS } from "../lib/data";

export default function News() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 style={{ color: "#F5ECD7", fontSize: 26, fontWeight: 800, marginBottom: 24 }}>الأخبار</h1>
      <div className="flex flex-col gap-4">
        {NEWS.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl p-6 transition-all hover:border-yellow-700"
            style={{ backgroundColor: "#14142A", border: "1px solid #2A2A40" }}
          >
            <h2 style={{ color: "#F5ECD7", fontSize: 17, fontWeight: 700, marginBottom: 10, lineHeight: 1.6 }}>
              {item.title}
            </h2>
            <p style={{ color: "#C8B99A", fontSize: 14, lineHeight: 1.8, marginBottom: 14 }}>
              {item.summary}
            </p>
            <div className="flex items-center gap-4">
              <span
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{ backgroundColor: "rgba(77,182,172,0.15)", color: "#4DB6AC" }}
              >
                {item.source}
              </span>
              <span style={{ color: "#7A7A9D", fontSize: 12 }}>{item.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
