
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full border-b border-white/6 bg-[#09090d]/80 backdrop-blur-xl">
        <nav className="site-container flex h-19 items-center justify-between">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="text-lg font-bold tracking-tight"
          >
            KELVIN ACHI<span className="text-violet-400">.</span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-9 text-sm text-zinc-400 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition hover:text-violet-400"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition hover:border-violet-400/40 hover:text-violet-300 md:hidden"
          >
            <Menu size={22} />
          </button>
        </nav>
      </header>

      {/* Backdrop */}
      <div
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile sidebar */}
      <aside
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={`fixed right-0 top-0 z-[70] flex h-dvh w-[min(320px,85vw)] flex-col border-l border-white/10 bg-[#0d0b13] p-7 shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <span className="text-lg font-bold tracking-tight">
            KELVIN ACHI<span className="text-violet-400">.</span>
          </span>

          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-zinc-400 transition hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mt-10 flex flex-col">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="border-b border-white/[0.06] py-5 text-lg font-medium text-zinc-300 transition hover:text-violet-300"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </aside>
    </>
  );
}
