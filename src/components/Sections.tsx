import type { ReactNode } from "react";
import {
  profile,
  experience,
  products,
  tools,
  vscodeExtension,
  projects,
  stories,
  storiesBlogUrl,
  articles,
  articlesBlogUrl,
  publications,
  openSource,
  achievements,
  talks,
  skills,
} from "@/lib/data";
import CopyButton from "@/components/CopyButton";
import Pipeline from "@/components/Pipeline";
import Mascot from "@/components/Mascot";
import CountUp from "@/components/CountUp";

// -----------------------------------------------------------------------------
// Layout primitives
// -----------------------------------------------------------------------------

type Level = "h1" | "h2";

export function Page({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-[1080px] px-6 sm:px-10">{children}</div>;
}

function Section({
  id,
  title,
  level = "h2",
  note,
  children,
}: {
  id: string;
  title: string;
  level?: Level;
  note?: ReactNode;
  children: ReactNode;
}) {
  const Heading = level;
  return (
    <section id={id} className="mt-24 first:mt-16 sm:mt-32">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <Heading
          className={
            level === "h1"
              ? "font-heavy text-[2.75rem] leading-none tracking-[-0.035em] sm:text-[4.25rem]"
              : "font-heavy text-[2.5rem] leading-none tracking-[-0.035em] sm:text-[3.75rem]"
          }
        >
          <span className="heading-reveal inline-block">
            {title}
            <span aria-hidden className="text-muted">.</span>
          </span>
        </Heading>
        {note && <p className="max-w-[28ch] text-[0.9375rem] text-muted sm:text-right">{note}</p>}
      </div>
      {children}
    </section>
  );
}

// Two-column row: a narrow margin for the figure or date, then the prose.
function Entry({ aside, children }: { aside?: ReactNode; children: ReactNode }) {
  return (
    <div className="grid gap-x-10 gap-y-1 sm:grid-cols-[11rem_minmax(0,1fr)]">
      <div className="figure text-[0.875rem] leading-6 text-muted sm:pt-[0.15rem] sm:text-right">{aside}</div>
      <div className="max-w-[66ch]">{children}</div>
    </div>
  );
}

function Panel({ children, className = "", padded = true }: { children: ReactNode; className?: string; padded?: boolean }) {
  return (
    <div
      className={`rounded-2xl border border-rule bg-surface panel backdrop-blur-md transition-colors duration-300 hover:border-muted/45 ${padded ? "p-6" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

function Title({ children, href, size = "base" }: { children: ReactNode; href?: string; size?: "base" | "lg" }) {
  const cls = size === "lg" ? "text-[1.25rem] font-medium leading-snug" : "font-medium leading-snug";
  return (
    <h3 className={cls}>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground underline decoration-rule underline-offset-4 hover:decoration-foreground"
        >
          {children}
        </a>
      ) : (
        children
      )}
    </h3>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
      {items.map((t) => (
        <li key={t} className="rounded-[4px] border border-rule bg-background px-2 py-0.5 text-[0.8125rem] leading-5 text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Links({ links }: { links: { label: string; href: string }[] }) {
  if (!links.length) return null;
  return (
    <p className="mt-4 flex flex-wrap gap-x-5 text-[0.9375rem]">
      {links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
          {l.label}
        </a>
      ))}
    </p>
  );
}

function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "good" }) {
  const cls =
    tone === "good"
      ? "border-foreground text-foreground"
      : "border-rule text-muted";
  return <span className={`inline-block rounded-full border px-2 py-px text-[0.75rem] leading-5 ${cls}`}>{children}</span>;
}

// -----------------------------------------------------------------------------
// Sections
// -----------------------------------------------------------------------------

// A paper plane loops across the hero on a dotted flight path, behind the name.
function HeroFlight() {
  const path = "M -60 330 C 200 400, 330 90, 600 150 S 960 380, 1260 70";
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-x-[-10vw] -top-10 h-[calc(100%+5rem)] w-[calc(100%+20vw)] text-muted"
    >
      <path d={path} fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.6" strokeDasharray="0.5 9" strokeLinecap="round" />
      <g className="hero-plane text-foreground">
        <g transform="rotate(45) translate(-12 -12)">
          <path d="M21 3 3 10.5l6.8 2.7L12.5 21 21 3Zm-9.9 9.4L17 7l-4.7 6.9-1.2-1.5Z" fill="currentColor" />
        </g>
        <animateMotion dur="14s" repeatCount="indefinite" rotate="auto" path={path} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.55 1" />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.06;0.92;1" dur="14s" repeatCount="indefinite" />
      </g>
    </svg>
  );
}

export function Intro() {
  const first = profile.name.split(" ")[0];
  const rest = profile.name.slice(first.length + 1);
  return (
    <section className="relative -mt-[4.5rem] overflow-hidden pt-[4.5rem]">
      <div className="relative mx-auto w-full max-w-[1180px] px-6 pb-20 pt-14 sm:px-10 sm:pt-20">
        {profile.openToWork && (
          <p className="enter mx-auto flex w-fit items-center gap-2.5 rounded-full border border-rule bg-surface py-1 pl-1 pr-4 text-[0.875rem] text-muted shadow-[0_6px_20px_-12px_rgb(14_23_28/0.3)] backdrop-blur">
            <span className="relative shrink-0">
              <Mascot size={32} />
              <span aria-hidden className="absolute -bottom-px -right-px h-2.5 w-2.5 rounded-full border-2 border-background bg-emerald-500" />
            </span>
            Open to backend and distributed-systems roles
          </p>
        )}
        <div className="relative mt-8 text-center">
          <HeroFlight />
          <h1 className="relative leading-[0.86]">
            <span className="enter font-heavy block text-[1.5rem] tracking-[-0.02em] text-muted sm:text-[2.25rem]" style={{ animationDelay: "120ms" }}>{first}</span>{" "}
            <span className="sr-only">{rest}</span>
            <span
              aria-hidden
              className="block overflow-hidden whitespace-nowrap pb-[0.04em] font-heavy-wide text-[clamp(2.5rem,11.6vw,10.75rem)] uppercase tracking-[-0.04em]"
            >
              {Array.from(rest).map((ch, i) => (
                <span key={i} className="letter" style={{ animationDelay: `${220 + i * 45}ms` }}>
                  {ch === " " ? "\u00a0" : ch}
                </span>
              ))}
            </span>
          </h1>
          <p style={{ animationDelay: "800ms" }} className="enter relative mt-7 text-[1.25rem] font-medium tracking-[-0.01em] text-muted sm:text-[1.625rem]">
            <span className="sr-only">I build real-time systems, event-driven backends, and products people use.</span>
            <span aria-hidden>
              I build{" "}
              <span className="rotator text-foreground">
                <span>real-time systems.</span>
                <span>event-driven backends.</span>
                <span>products people use.</span>
              </span>
            </span>
          </p>
        </div>
        <div className="mt-14 grid items-start gap-14 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
          <div className="enter max-w-[58ch]" style={{ animationDelay: "950ms" }}>
            <p className="text-[1.375rem] font-medium leading-snug tracking-[-0.01em]">
              {experience.role} at {experience.company}, building real-time backend systems in{" "}
              {profile.location.split(",")[0]}.
            </p>
            <p className="mt-5 text-muted">{profile.bio}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={profile.resumeUrl}
                className="rounded-full bg-foreground px-5 py-2.5 text-[0.9375rem] font-medium text-background hover:no-underline hover:opacity-85"
              >
                Download résumé
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full border border-rule bg-background px-5 py-2.5 text-[0.9375rem] font-medium text-foreground hover:border-foreground hover:no-underline"
              >
                Email me
              </a>
              <span className="ml-2 flex gap-5 text-[0.9375rem]">
                <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground">
                  GitHub
                </a>
                <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground">
                  LinkedIn
                </a>
              </span>
            </div>
          </div>
          <div className="enter" style={{ animationDelay: "1100ms" }}>
            <div data-tilt>
              <Pipeline />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection({ level }: { level?: Level }) {
  return (
    <Section id="experience" title="Experience" level={level}>
      <div className="flight relative">
        <span aria-hidden className="flight-fill absolute left-0 top-0 w-[2px] -translate-x-1/2 rounded-full bg-foreground sm:left-[13.5rem]" />
        {/* Paper plane that flies down the dotted path as you scroll (static where unsupported). */}
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="plane absolute left-[-11px] z-10 h-[22px] w-[22px] rotate-[135deg] text-foreground drop-shadow-[0_4px_6px_rgb(0_0_0/0.2)] sm:left-[calc(13.5rem-11px)]"
          fill="currentColor"
        >
          <path d="M21 3 3 10.5l6.8 2.7L12.5 21 21 3Zm-9.9 9.4L17 7l-4.7 6.9-1.2-1.5Z" />
        </svg>
        <Entry aside={experience.period.replace("–", "to")}>
          <div className="relative pb-8 pl-8">
            <span aria-hidden className="flight-rail absolute bottom-0 left-[-4px] top-6 w-[9px]" />
            <span aria-hidden className="absolute -left-[6px] top-[0.35rem] h-[13px] w-[13px] rounded-full border-2 border-foreground bg-foreground" />
            <Title size="lg">
              {experience.role}, {experience.company}
            </Title>
            <p className="text-muted">{experience.type}</p>
            <p className="mt-3">{experience.summary}</p>
          </div>
        </Entry>
        {experience.highlights.map((h, i) => (
          <Entry key={h.text} aside={<span className="font-display text-[1.625rem] leading-none text-figure"><CountUp value={h.metric} /></span>}>
            <div className={`relative pl-8 ${i === experience.highlights.length - 1 ? "pb-1" : "pb-7"}`}>
              {i < experience.highlights.length - 1 && (
                <span aria-hidden className="flight-rail absolute bottom-0 left-[-4px] top-[1.1rem] w-[9px]" />
              )}
              <span aria-hidden className="absolute -left-[4px] top-[0.5rem] h-[9px] w-[9px] rounded-full border-2 border-foreground bg-background" />
              <p>{h.text}</p>
            </div>
          </Entry>
        ))}
      </div>
    </Section>
  );
}

export function ProductsSection({ level }: { level?: Level }) {
  return (
    <Section id="products" title="Products I founded" level={level} note="Built and run on my own time">
      <div className="space-y-8">
        {products.map((p, i) => (
          <Panel key={p.name} padded={false} className="grid gap-8 overflow-hidden lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
            <div className="p-6 pb-0 lg:p-8 lg:pr-0">
              <div className="flex items-center gap-3">
                <Title href={p.links[0]?.href} size="lg">
                  {p.name}
                </Title>
                {p.status === "live" && <Badge tone="good">Live</Badge>}
              </div>
              <p className="mt-1 text-muted">{p.tagline}</p>
              {p.metrics && (
                <dl className="figure mt-6 flex flex-wrap gap-x-8 gap-y-3">
                  {p.metrics.map((m) => (
                    <div key={m.label} className="flex flex-col-reverse">
                      <dt className="mt-1 text-[0.8125rem] text-muted">{m.label}</dt>
                      <dd className="font-display text-[2.5rem] leading-none text-figure"><CountUp value={m.value} /></dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="mt-6">{p.description}</p>
              <Tags items={p.stack} />
            </div>
            {p.image && (
              <a
                href={p.links[0]?.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block self-center px-8 pb-10 lg:py-10 lg:pl-0 lg:pr-10"
                aria-label={`Open ${p.name}`}
              >
                <div
                  className="photo-card rounded-[4px] bg-white p-2.5 pb-9 shadow-[0_22px_45px_-18px_rgb(13_21_34/0.45)] transition-transform duration-500"
                  style={{ "--tilt": i % 2 ? "2deg" : "-2deg" } as React.CSSProperties}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={`${p.name} home page`}
                    loading="lazy"
                    className="aspect-[16/10] w-full rounded-[2px] object-cover object-top grayscale transition duration-500 group-hover:grayscale-0"
                  />
                  <p className="mt-2.5 px-1 text-[0.8125rem] text-[#5a6779]">{p.links[0]?.label}</p>
                </div>
              </a>
            )}
          </Panel>
        ))}
      </div>
    </Section>
  );
}

export function ProjectsSection({ level }: { level?: Level }) {
  return (
    <Section id="projects" title="Projects" level={level}>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <Panel key={p.name} className="flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <Title>{p.name}</Title>
              {p.status === "wip" && <Badge>In progress</Badge>}
            </div>
            <p className="mt-2 text-[0.9375rem]">{p.description}</p>
            {p.highlights.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-[0.9375rem] text-muted marker:text-rule">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
            <div className="mt-auto">
              <Tags items={p.stack} />
              <Links links={p.links} />
            </div>
          </Panel>
        ))}
      </div>
    </Section>
  );
}

export function OpenSourceSection({ level }: { level?: Level }) {
  const status = {
    merged: <Badge tone="good">Merged</Badge>,
    open: <Badge>Open PR</Badge>,
    published: <Badge tone="good">Published</Badge>,
  } as const;
  return (
    <Section id="open-source" title="Developer tools and open source" level={level}>
      <h3 className="mb-4 text-[0.9375rem] font-medium text-muted">VS Code extension</h3>
      <Panel padded={false} className="mb-12 grid gap-8 overflow-hidden lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="p-6 pb-0 lg:p-8 lg:pr-0">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={vscodeExtension.icon} alt="" width={36} height={36} className="h-9 w-9 rounded-md" />
            <Title href={vscodeExtension.links[0].href} size="lg">
              {vscodeExtension.fullName}
            </Title>
          </div>
          <p className="mt-2 text-muted">{vscodeExtension.tagline}</p>
          <p className="mt-5">{vscodeExtension.description}</p>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-[0.9375rem] text-muted marker:text-rule">
            {vscodeExtension.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <Tags items={vscodeExtension.stack} />
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <code className="text-[0.8125rem]">{vscodeExtension.install}</code>
            <CopyButton text={vscodeExtension.install} />
          </div>
          <Links links={vscodeExtension.links} />
        </div>
        <div className="self-start px-6 pb-6 lg:px-0 lg:pb-0 lg:pt-8">
          <video
            src={vscodeExtension.video}
            poster={vscodeExtension.poster}
            controls
            muted
            loop
            playsInline
            preload="none"
            aria-label="DevDeck demo: pick a category, open its projects, then see your progress"
            className="aspect-[1000/626] w-full rounded-md border border-rule bg-background lg:rounded-r-none lg:border-r-0"
          />
        </div>
      </Panel>

      <h3 className="mb-4 text-[0.9375rem] font-medium text-muted">Python packages on PyPI</h3>
      <div className="grid gap-5 md:grid-cols-3">
        {tools.map((t) => (
          <Panel key={t.name} className="flex flex-col">
            <Title href={t.links[0]?.href}>{t.name}</Title>
            <p className="mt-2 text-[0.9375rem] text-muted">{t.description}</p>
            <div className="mt-auto flex items-center justify-between gap-3 pt-5">
              <code className="text-[0.8125rem]">{t.install}</code>
              <CopyButton text={t.install} />
            </div>
          </Panel>
        ))}
      </div>

      <h3 className="mb-4 mt-12 text-[0.9375rem] font-medium text-muted">Contributions</h3>
      <ul className="divide-y divide-rule border-y border-rule">
        {openSource.map((c) => (
          <li key={c.href} className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[11rem_minmax(0,1fr)]">
            <div className="sm:pt-0.5 sm:text-right">{status[c.status]}</div>
            <div className="max-w-[66ch]">
              <Title href={c.href}>{c.title}</Title>
              <p className="text-[0.9375rem] text-muted">
                {c.repo}, {c.repoNote}
              </p>
              <p className="mt-1 text-[0.9375rem]">{c.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function WritingList({
  heading,
  href,
  items,
}: {
  heading: string;
  href: string;
  items: { title: string; summary: string; href: string; metric?: string }[];
}) {
  return (
    <div>
      <h3 className="mb-2 text-[0.9375rem] font-medium text-muted">
        <a href={href} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground">
          {heading}
        </a>
      </h3>
      <ul className="divide-y divide-rule border-t border-rule">
        {items.map((it) => (
          <li key={it.href} className="py-4">
            <div className="flex items-start justify-between gap-4">
              <Title href={it.href}>{it.title}</Title>
              {it.metric && <span className="figure shrink-0 text-[0.875rem] font-medium">{it.metric}</span>}
            </div>
            <p className="mt-1 line-clamp-2 text-[0.9375rem] text-muted">{it.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function WritingSection({ level }: { level?: Level }) {
  return (
    <Section id="writing" title="Writing" level={level} note="Published on Hashnode">
      <div className="grid gap-10 lg:grid-cols-2">
        <WritingList heading="Production case studies" href={storiesBlogUrl} items={stories} />
        <WritingList heading="Distributed-systems notes" href={articlesBlogUrl} items={articles} />
      </div>
    </Section>
  );
}

export function PublicationsSection({ level }: { level?: Level }) {
  return (
    <Section id="publications" title="Publications" level={level}>
      <div className="space-y-8">
        {publications.map((p) => (
          <Entry
            key={p.title}
            aside={
              p.status === "In progress" ? (
                <Badge>In progress</Badge>
              ) : (
                <>
                  {p.venue}
                  {p.date ? `, ${p.date}` : ""}
                </>
              )
            }
          >
            <Title href={p.href}>{p.title}</Title>
            <p className="mt-1 text-[0.9375rem]">{p.abstract}</p>
          </Entry>
        ))}
      </div>
    </Section>
  );
}

export function AboutSection({ level }: { level?: Level }) {
  return (
    <Section id="about" title={level === "h1" ? "About me" : "Skills, education and recognition"} level={level}>
      {level === "h1" && (
        <div className="mb-16 grid items-center gap-10 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:gap-14">
          <div className="panel relative mx-auto w-full max-w-[300px] overflow-hidden rounded-[28px] border border-rule bg-gradient-to-b from-[var(--photo-top)] to-[var(--photo-bottom)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.photo} alt={`Photo of ${profile.name}`} className="relative mx-auto mt-6 w-[92%]" />
          </div>
          <div className="max-w-[60ch]">
            <p className="font-heavy text-[1.75rem] leading-tight tracking-[-0.02em] sm:text-[2.125rem]">
              Hi, I&rsquo;m Mallik. I build backend systems that hold up when the traffic shows up.
            </p>
            <p className="mt-5 text-muted">{profile.bio}</p>
            <p className="mt-5 text-[0.9375rem] text-muted">
              Based in {profile.location}.{" "}
              <a href={`mailto:${profile.email}`} className="text-foreground underline decoration-rule underline-offset-4 hover:decoration-foreground">
                {profile.email}
              </a>
            </p>
          </div>
        </div>
      )}
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          {skills.map((g) => (
            <div key={g.group}>
              <h3 className="text-[0.9375rem] font-medium text-muted">{g.group}</h3>
              <Tags items={g.items} />
            </div>
          ))}
        </div>
        <div>
          <h3 className="text-[0.9375rem] font-medium text-muted">Highlights</h3>
          <ul className="mt-4 space-y-3">
            {achievements.map((a) => (
              <li key={a} className="border-l-2 border-rule pl-4 text-[0.9375rem]">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {talks.length > 0 && (
        <div className="mt-14">
          <h3 className="text-[0.9375rem] font-medium text-muted">Talks</h3>
          <div className="mt-4 space-y-6">
            {talks.map((t) => (
              <Entry key={t.title} aside={`${t.venue}, ${t.date}`}>
                <Title href={t.href}>{t.title}</Title>
                <p className="mt-1 text-[0.9375rem]">{t.summary}</p>
                {t.images && (
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {t.images.map((im) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={im.src}
                        src={im.src}
                        alt={im.alt}
                        loading="lazy"
                        className="aspect-[16/10] w-full rounded-xl border border-rule object-cover"
                      />
                    ))}
                  </div>
                )}
              </Entry>
            ))}
          </div>
        </div>
      )}
    </Section>
  );
}

export function ContactSection({ level }: { level?: Level }) {
  return (
    <Section id="contact" title="Contact" level={level}>
      <Entry aside="Email">
        <p>
          The fastest way to reach me is <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </p>
      </Entry>
      <div className="mt-6">
        <Entry aside="Elsewhere">
          <p className="flex flex-wrap gap-x-6 gap-y-1">
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={profile.socials.leetcode} target="_blank" rel="noopener noreferrer">
              LeetCode
            </a>
            <a href={profile.socials.gfg} target="_blank" rel="noopener noreferrer">
              GeeksforGeeks
            </a>
          </p>
        </Entry>
      </div>
    </Section>
  );
}
