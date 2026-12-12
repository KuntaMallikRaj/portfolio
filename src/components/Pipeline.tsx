// The CDC pipeline Mallik built and runs at eSentire, drawn as a vertical flow
// on the black hero band. One white event travels down the rail; it stops when
// reduced motion is on.

import CountUp from "@/components/CountUp";

const stages = [
  { name: "Postgres triggers + Snowflake", detail: "Every write to a finding becomes a change event" },
  { name: "Amazon SNS", detail: "Fans each event out to the services that need it" },
  { name: "WebSocket service", detail: "Redis locks, presence, rate limits, tenant isolation" },
  { name: "SOC analysts and customers", detail: "See each other's edits without refreshing" },
];

const figures = [
  { value: "4.5M+", label: "events a month" },
  { value: "~200ms", label: "edit to screen" },
  { value: "2,000+", label: "tenants" },
];

export default function Pipeline() {
  return (
    <figure className="rounded-xl border border-white/10 bg-band p-6 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)] backdrop-blur">
      <figcaption className="flex items-center justify-between text-[0.875rem] text-band-muted">
        <span>The real-time pipeline I built at eSentire</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
          in production
        </span>
      </figcaption>
      <ol className="relative mt-6 space-y-5">
        <span aria-hidden className="absolute bottom-3 left-[7px] top-3 w-px bg-white/15" />
        <span
          aria-hidden
          className="event-dot absolute left-[3.5px] h-2 w-2 rounded-full bg-amber shadow-[0_0_14px_3px_rgb(255_255_255/0.45)]"
        />
        {stages.map((s, i) => (
          <li key={s.name} className="relative flex gap-4">
            <span
              aria-hidden
              className="stage-box mt-[0.4rem] h-[15px] w-[15px] shrink-0 rounded-[4px] border border-white/25 bg-band"
              style={{ animationDelay: `${[0.15, 1.35, 2.25, 3.3][i]}s` }}
            />
            <div>
              <p className="text-[0.9375rem] font-medium leading-snug text-band-ink">{s.name}</p>
              <p className="text-[0.875rem] leading-snug text-band-muted">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <dl className="figure mt-7 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
        {figures.map((f) => (
          <div key={f.label} className="flex flex-col-reverse">
            <dt className="mt-1 text-[0.8125rem] text-band-muted">{f.label}</dt>
            <dd className="font-display text-[2rem] leading-none text-white"><CountUp value={f.value} /></dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
