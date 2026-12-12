import { profile } from "@/lib/data";

// Closing black band: one line of invitation, the email, and the profile links.
export default function Footer() {
  const links = [
    { label: "GitHub", href: profile.socials.github },
    { label: "LinkedIn", href: profile.socials.linkedin },
    { label: "LeetCode", href: profile.socials.leetcode },
    { label: "GeeksforGeeks", href: profile.socials.gfg },
  ];
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-white/10 bg-band text-band-ink">
      <div className="relative mx-auto w-full max-w-[1080px] px-6 pb-10 pt-24 sm:px-10">
        <p className="text-[0.9375rem] text-band-muted">Building something that has to hold up under load?</p>
        <p className="relative mt-4 inline-block pb-3 font-heavy text-[3.25rem] leading-[0.95] tracking-[-0.04em] sm:text-[6.25rem]">
          <span className="heading-reveal inline-block">
            Let’s build
            <br />
            something<span className="text-band-muted">.</span>
          </span>
          <span aria-hidden className="footer-rule absolute inset-x-0 bottom-0 h-[2px] bg-white/30" />
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-amber px-5 py-2.5 font-medium text-band hover:no-underline hover:bg-white/85"
          >
            {profile.email}
          </a>
          <a
            href={profile.resumeUrl}
            className="rounded-full border border-white/20 px-5 py-2.5 font-medium text-band-ink hover:border-white/50 hover:no-underline"
          >
            Download résumé
          </a>
        </div>
        <div className="mt-20 flex flex-wrap items-baseline justify-between gap-4 border-t border-white/10 pt-5 text-[0.875rem] text-band-muted">
          <p>
            {profile.name}, {profile.location}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-band-muted hover:text-band-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
