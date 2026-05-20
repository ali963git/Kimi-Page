import { LESSONS } from "../lib/data";

export default function Lessons() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 style={{ color: "#F5ECD7", fontSize: 26, fontWeight: 800, marginBottom: 8 }}>الدروس العلمية</h1>
      <p style={{ color: "#7A7A9D", fontSize: 14, marginBottom: 28 }}>
        سلسلة من الدروس الشرعية المنتظمة بإشراف علماء متخصصين
      </p>

      <div className="flex flex-col gap-5">
        {LESSONS.map((lesson) => (
          <div
            key={lesson.id}
            className="rounded-2xl p-6"
            style={{ backgroundColor: "#14142A", border: "1px solid #2A2A40" }}
          >
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "rgba(201,162,39,0.12)" }}
              >
                <span style={{ fontSize: 26 }}>🎓</span>
              </div>
              <div className="flex-1">
                <h2 style={{ color: "#F5ECD7", fontSize: 18, fontWeight: 700, marginBottom: 6 }}>
                  {lesson.title}
                </h2>
                <p style={{ color: "#C8B99A", fontSize: 13, marginBottom: 8 }}>
                  {lesson.scholar}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{ backgroundColor: "rgba(201,162,39,0.12)", color: "#C9A227" }}
                  >
                    {lesson.series}
                  </span>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{ backgroundColor: "rgba(77,182,172,0.12)", color: "#4DB6AC" }}
                  >
                    🗓 {lesson.date}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* About Section */}
      <div
        className="rounded-2xl p-8 mt-10 text-center"
        style={{ backgroundColor: "#14142A", border: "1px solid rgba(201,162,39,0.2)" }}
      >
        <h2 style={{ color: "#C9A227", fontSize: 20, fontWeight: 800, marginBottom: 12 }}>
          عن منصة الذاكرون
        </h2>
        <p style={{ color: "#C8B99A", fontSize: 15, lineHeight: 2 }}>
          منصة الذاكرون هي منصة إسلامية شاملة تهدف إلى نشر العلم الشرعي وتيسير الوصول إليه
          عبر المقالات والصوتيات والأخبار والدروس العلمية، خدمةً للمسلمين في كل مكان.
        </p>
        <div className="flex justify-center gap-3 mt-6 flex-wrap">
          <span style={{ color: "#7A7A9D", fontSize: 13 }}>📧 info@althakirun.com</span>
          <span style={{ color: "#2A2A40" }}>|</span>
          <span style={{ color: "#7A7A9D", fontSize: 13 }}>🐦 @althakirun</span>
        </div>
      </div>
    </div>
  );
}
