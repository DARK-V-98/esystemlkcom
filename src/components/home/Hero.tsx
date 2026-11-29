import { useRef, type CSSProperties, type PointerEvent } from "react";
import { ArrowRight, ArrowUpRight, Shield, Zap, Clock, Check } from "lucide-react";
import { CountUp, Magnetic } from "./Section";

const TRUST = [
  { icon: Shield, label: "Lifetime free maintenance" },
  { icon: Zap, label: "Live in 2–4 weeks" },
  { icon: Clock, label: "24/7 support" },
  { icon: Check, label: "No lock-in contracts" },
];

const CLIENTS = [
  "SmartLabs", "FlyCargo Lanka", "BigCosta Constructions", "Josh Tours",
  "Aaryahardware", "Tourism Export", "Needlyy", "Colombo District Election Dept",
];

const STATS = [
  { to: 25, suffix: "+", label: "Businesses served" },
  { to: 260, suffix: "+", label: "Projects delivered" },
  { to: 99, suffix: "%", label: "Uptime" },
  { to: new Date().getFullYear() - 2018, suffix: "+", label: "Years building" },
];

const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

// One hexagon tile (pointy-top), repeated through an SVG pattern.
const HEX = "M28 0 L56 16 L56 48 L28 64 L0 48 L0 16 Z";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  // Cursor spotlight via CSS vars: no React re-render per mouse move.
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section className="relative bg-white px-3 sm:px-5 pt-3">
      <div
        ref={ref}
        onPointerMove={onPointerMove}
        className="relative isolate overflow-hidden rounded-[1.75rem] lg:rounded-[2.25rem] bg-[#070b18] text-white"
      >
        {/* ── Animated backdrop ── */}
        <div aria-hidden className="absolute inset-0 -z-10">
          <svg className="absolute inset-0 w-full h-full [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,black_20%,transparent_100%)]">
            <defs>
              <pattern id="hero-hex" width="56" height="96" patternUnits="userSpaceOnUse">
                <path d={HEX} fill="none" stroke="rgba(148,163,255,0.14)" strokeWidth="1" />
                <path d={HEX} transform="translate(-28 48)" fill="none" stroke="rgba(148,163,255,0.14)" strokeWidth="1" />
                <path d={HEX} transform="translate(28 48)" fill="none" stroke="rgba(148,163,255,0.14)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect className="hex-drift" x="-112" y="-192" width="140%" height="160%" fill="url(#hero-hex)" />
          </svg>
          <div className="absolute -top-10 -left-10 w-[420px] h-[420px] halftone [mask-image:radial-gradient(circle_at_0%_0%,black_10%,transparent_65%)]" />
          <div className="absolute -bottom-10 -right-10 w-[420px] h-[420px] halftone [mask-image:radial-gradient(circle_at_100%_100%,black_10%,transparent_65%)]" />
          <div className="mesh-blob animate-blob w-[520px] h-[520px] -top-56 left-[30%] bg-[#2563ff] !opacity-35" />
          <div className="mesh-blob animate-blob w-[380px] h-[380px] bottom-0 -left-24 bg-[#7c5cff] !opacity-25" style={delay(-6)} />
          <div className="mesh-blob animate-blob w-[380px] h-[380px] top-20 -right-24 bg-[#0ea5e9] !opacity-20" style={delay(-10)} />
          <div className="absolute inset-0 bg-[radial-gradient(600px_circle_at_var(--mx,50%)_var(--my,30%),rgba(124,92,255,0.18),transparent_60%)]" />
        </div>

        <div className="mx-auto max-w-5xl px-5 sm:px-8 pt-20 lg:pt-28 pb-16 lg:pb-20 text-center">
          <span
            className="rise inline-flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur text-xs font-semibold text-white/80"
            style={delay(0)}
          >
            <span className="relative flex w-5 h-5 items-center justify-center rounded-full bg-emerald-400/15">
              <span className="absolute w-2 h-2 rounded-full bg-emerald-400 ping-soft" />
              <span className="relative w-2 h-2 rounded-full bg-emerald-400" />
            </span>
            Sri Lankan software company · Since 2018
          </span>

          <h1
            className="rise-soft mt-8 font-display font-extrabold text-[clamp(2.4rem,6vw,4.9rem)] leading-[1.03] tracking-[-0.035em] [text-wrap:balance]"
            style={delay(0.05)}
          >
            Websites, apps &amp; software that <span className="hero-gradient-text">win you customers.</span>
          </h1>

          <p className="rise mt-7 text-lg lg:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed" style={delay(0.15)}>
            ESYSTEMLK designs, builds and maintains websites, web apps, mobile apps and custom business
            systems for growing companies — with lifetime free maintenance and a team that still picks up the phone.
          </p>

          <div className="rise mt-10 flex flex-col sm:flex-row items-center justify-center gap-4" style={delay(0.25)}>
            <Magnetic>
              <a href="#estimate" className="btn-primary group inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold">
                Get a free estimate
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white border border-white/20 bg-white/5 backdrop-blur hover:bg-white/10 hover:border-white/35 transition"
            >
              See our work
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <ul className="rise mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3" style={delay(0.35)}>
            {TRUST.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm text-white/65">
                <Icon className="w-4 h-4 text-[#8ea8ff] shrink-0" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* ── Client strip ── */}
        <div className="relative border-t border-white/10 bg-white/[0.03] py-6 marquee-pause">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-white/40 mb-4">
            Trusted by growing businesses across Sri Lanka
          </p>
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="flex w-max gap-14 animate-marquee whitespace-nowrap">
              {[...CLIENTS, ...CLIENTS].map((c, i) => (
                <span
                  key={i}
                  aria-hidden={i >= CLIENTS.length}
                  className="font-display font-bold text-lg text-white/45 hover:text-white transition-colors"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="mx-auto max-w-6xl px-1 sm:px-6 lg:px-8">
        <dl
          className="rise mt-8 grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl border border-border bg-border overflow-hidden shadow-[0_20px_50px_-30px_rgba(37,99,255,0.35)]"
          style={delay(0.45)}
        >
          {STATS.map(({ to, suffix, label }) => (
            <div key={label} className="bg-white px-6 py-7 text-center">
              <dt className="sr-only">{label}</dt>
              <dd className="font-display font-extrabold text-4xl lg:text-5xl tracking-tight gradient-hero-text">
                <CountUp to={to} suffix={suffix} />
              </dd>
              <dd className="mt-1.5 text-sm text-text-muted font-medium" aria-hidden>
                {label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
