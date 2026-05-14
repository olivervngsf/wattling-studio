import Link from "next/link";
import { Logo } from "./logo";

export function Nav({ active }: { active?: "home" | "about" }) {
  return (
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
      <Link href="/" className="flex items-center gap-3">
        <Logo size={40} />
        <span className="font-display text-lg tracking-tight">
          Wattling <span className="italic text-bone/70">Studio</span>
        </span>
      </Link>
      <div className="hidden items-center gap-10 text-xs uppercase tracking-hairline text-bone/70 md:flex">
        <Link
          href="/"
          className={`transition hover:text-bone ${active === "home" ? "text-bone" : ""}`}
        >
          Work
        </Link>
        <Link
          href="/about"
          className={`transition hover:text-bone ${active === "about" ? "text-bone" : ""}`}
        >
          About
        </Link>
        <Link href="/#contact" className="transition hover:text-bone">
          Contact
        </Link>
      </div>
      <Link
        href="/#contact"
        className="rounded-full border border-bone/15 px-4 py-2 text-xs uppercase tracking-hairline text-bone/80 transition hover:border-bone/40 hover:text-bone"
      >
        Book a session
      </Link>
    </nav>
  );
}
