
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/6 bg-[#09090d]/80 backdrop-blur-xl">
      <nav className="site-container flex h-19 items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight">
          KELVIN ACHI<span className="text-violet-400">.</span>
        </Link>

        <div className="hidden items-center gap-9 text-sm text-zinc-400 md:flex">
          <Link href="/" className="text-white transition hover:text-violet-400">
            Home
          </Link>
          <Link href="/about" className="transition hover:text-white">
            About
          </Link>
          <Link href="/projects" className="transition hover:text-white">
            Projects
          </Link>
          <Link href="/contact" className="transition hover:text-white">
            Contact
          </Link>
        </div>

        <Link
          href="/contact"
          className="secondary-button hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium sm:flex"
        >
          Let's talk <ArrowUpRight size={15} />
        </Link>

        <Link href="/projects" className="text-sm text-violet-300 md:hidden">
          My work <ArrowUpRight size={15} className="inline" />
        </Link>
      </nav>
    </header>
  );
}
