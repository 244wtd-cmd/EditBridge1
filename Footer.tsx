import Link from "next/link";

const columns = [
  {
    title: "المنصة",
    links: [
      { href: "/services", label: "الخدمات" },
      { href: "/pricing", label: "الأسعار" },
      { href: "/editors", label: "انضم كمونتير" },
    ],
  },
  {
    title: "الشركة",
    links: [
      { href: "/about", label: "من نحن" },
      { href: "/blog", label: "المدونة" },
      { href: "/careers", label: "وظائف" },
    ],
  },
  {
    title: "الدعم",
    links: [
      { href: "/contact", label: "تواصل معنا" },
      { href: "/faq", label: "الأسئلة الشائعة" },
      { href: "/terms", label: "الشروط والأحكام" },
      { href: "/privacy", label: "سياسة الخصوصية" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line/60 bg-panel/40">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <p className="font-display text-lg font-extrabold text-paper">
              <span className="text-amber">Edit</span>Bridge
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/60">
              الجسر بين المونتيرين العرب المحترفين وعملاء العالم.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-bold text-paper/90">{col.title}</p>
              <ul className="mt-4 space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-paper/60 transition hover:text-amber"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 border-t border-line/60 pt-6 text-xs text-paper/40 timecode">
          © {new Date().getFullYear()} EditBridge — جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  );
}
