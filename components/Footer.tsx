
import Link from "next/link";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-8">
      <div className="site-container flex flex-col items-center justify-between gap-5 sm:flex-row">
        <Link href="/" className="text-sm font-bold tracking-wide">
          KELVIN ACHI<span className="text-violet-400">.</span>
        </Link>

        <p className="text-xs text-zinc-500">
          © 2026 Kelvin Achi. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          <Link
            href="/contact"
            aria-label="Contact"
            className="text-zinc-500 transition hover:text-violet-300"
          >
            <Mail size={18} />
          </Link>

          <Link
            href="https://github.com/h3ktorr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-zinc-500 transition hover:text-violet-300"
          >
            GitHub
          </Link>
        </div>
      </div>
    </footer>
  );
}
