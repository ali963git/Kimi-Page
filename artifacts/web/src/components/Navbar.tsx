import { useState } from "react";
import { Link, useLocation } from "wouter";

const navLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/articles", label: "المقالات" },
  { href: "/audio", label: "الصوتيات" },
  { href: "/news", label: "الأخبار" },
  { href: "/lessons", label: "الدروس" },
];

export default function Navbar() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <nav style={{ backgroundColor: "#14142A", borderBottom: "1px solid #2A2A40" }}
      className="sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <div className="flex flex-col cursor-pointer">
            <span style={{ color: "#C9A227", fontSize: 22, fontWeight: 800, letterSpacing: 1 }}>الذاكرون</span>
            <span style={{ color: "#7A7A9D", fontSize: 10 }}>منصتك الإسلامية الشاملة</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = location === link.href || (link.href !== "/" && location.startsWith(link.href));
            return (
              <Link key={link.href} href={link.href}>
                <span
                  className="px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors"
                  style={{
                    color: active ? "#C9A227" : "#C8B99A",
                    backgroundColor: active ? "rgba(201,162,39,0.1)" : "transparent",
                  }}
                >
                  {link.label}
                </span>
              </Link>
            );
          })}
        </div>

        <button
          className="md:hidden p-2 rounded-lg"
          style={{ color: "#C8B99A" }}
          onClick={() => setOpen(!open)}
        >
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {open
              ? <path d="M6 18L18 6M6 6l12 12" />
              : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div style={{ backgroundColor: "#14142A", borderTop: "1px solid #2A2A40" }} className="md:hidden px-4 pb-4">
          {navLinks.map((link) => {
            const active = location === link.href || (link.href !== "/" && location.startsWith(link.href));
            return (
              <Link key={link.href} href={link.href}>
                <div
                  onClick={() => setOpen(false)}
                  className="py-3 border-b cursor-pointer text-sm font-medium"
                  style={{
                    color: active ? "#C9A227" : "#C8B99A",
                    borderColor: "#2A2A40",
                  }}
                >
                  {link.label}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
