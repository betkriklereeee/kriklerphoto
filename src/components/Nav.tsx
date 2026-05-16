"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-12 py-5 ${
        isHome
          ? "bg-gradient-to-b from-black/60 to-transparent"
          : "bg-canvas border-b border-white/10"
      }`}
    >
      <Link
        href="/"
        className="font-playfair text-xl tracking-widest uppercase text-white hover:text-white/70 transition-colors"
      >
        Krikler
      </Link>

      <ul className="flex gap-7 text-xs tracking-[0.2em] uppercase font-light text-white/70">
        {["Travel", "Portrait", "Street", "Nature"].map((cat) => (
          <li key={cat}>
            <Link
              href={`/${cat.toLowerCase()}`}
              className="hover:text-white transition-colors"
            >
              {cat}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
