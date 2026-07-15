import Link from "next/link";

const links = [
  { href: "/services", label: "الخدمات" },
  { href: "/editors", label: "المونتيرين" },
  { href: "/portfolio", label: "أعمالنا" },
  { href: "/pricing", label: "الأسعار" },
  { href: "/about", label: "من نحن" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-ink/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-extrabold text-paper">
          <span className="text-amber">Edit</span>Bridge
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-sm text-paper/80 transition hover:text-amber"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden text-sm text-paper/80 hover:text-amber sm:block"
          >
            تسجيل دخول
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-amber px-5 py-2 text-sm font-bold text-ink transition hover:brightness-110"
          >
            ابدأ مشروعك
          </Link>
        </div>
      </nav>
    </header>
  );
}
