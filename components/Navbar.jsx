import Link from "next/link";
import { BookOpenText } from "lucide-react";
import { navLinks } from "@/utils/landingContent";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-3 font-semibold text-slate-900">
          <span className="flex size-9 items-center justify-center rounded-lg bg-amber-500 text-white">
            <BookOpenText size={20} aria-hidden="true" />
          </span>
          <span>History Genius</span>
        </a>

        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-slate-950">
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/explore"
          className="inline-flex h-10 items-center justify-center rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Explore
        </Link>
      </nav>
    </header>
  );
}
