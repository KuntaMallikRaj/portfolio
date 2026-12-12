import Link from "next/link";
import { nav, profile } from "@/lib/data";
import ThemeToggle from "@/components/ThemeToggle";

// Floating pill navigation that stays near the top of the window while you scroll.
export default function Header() {
  return (
    <header className="sticky top-0 z-30 px-4 pt-4">
      <nav className="nav-pill mx-auto flex w-fit max-w-full items-center gap-1 whitespace-nowrap rounded-full border border-rule bg-background/75 p-1.5 text-[0.9375rem] shadow-[0_10px_30px_-14px_rgb(14_23_28/0.28)] backdrop-blur-md">
        <Link
          href="/"
          aria-label={`${profile.name}, home`}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foreground text-[0.9375rem] font-bold leading-none text-background hover:no-underline"
        >
          K
        </Link>
        <ul className="no-scrollbar flex min-w-0 items-center overflow-x-auto">
          {nav.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                className="block rounded-full px-3 py-1 text-muted hover:bg-surface hover:text-foreground hover:no-underline"
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <a
          href={profile.resumeUrl}
          className="hidden shrink-0 rounded-full bg-foreground px-3.5 py-1 font-medium sm:inline-block text-background hover:no-underline hover:opacity-85"
        >
          Résumé
        </a>
        <ThemeToggle />
      </nav>
    </header>
  );
}
