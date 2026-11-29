import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowRight, ArrowUpRight, ArrowLeft, Check, Send, ShieldCheck, KeyRound, Scale, BadgeCheck,
  MessageCircle, FileText, Clock, Cloud, Plug, Code2, type LucideIcon,
} from "lucide-react";
import {
  siHtml5, siCss, siJavascript, siTypescript, siReact, siNextdotjs, siTailwindcss, siNodedotjs,
  siWordpress, siFirebase, siPostgresql, siMongodb, siDocker, siVercel, siFigma, type SimpleIcon,
} from "simple-icons";
import { Section, SectionHeader, FadeIn, CountUp } from "./Section";
import { sendEnquiry, EnquiryServiceOptions } from "./Sections";
import { SERVICES, INDUSTRIES, CASE_STUDIES, TECH_GROUPS } from "@/data/services";
import { PROJECTS } from "@/data/projects";

const YEARS = new Date().getFullYear() - 2018;

/* ============ Services (detailed) ============ */
export function ServicesDetailed() {
  return (
    <Section id="services">
      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-16 items-end mb-14 lg:mb-16">
        <SectionHeader
          center={false}
          badge="What we do"
          title={<>A full range of services for <span className="gradient-hero-text">every stage of your business</span></>}
          subtitle="From your first website to a complete business system — designed, built, hosted and maintained by one team in Sri Lanka."
        />
        <FadeIn className="lg:mb-16 flex items-center gap-5 rounded-2xl border border-border bg-gradient-to-br from-[#f7f8ff] to-[#f3f0ff] p-6">
          <span className="font-display font-black text-6xl lg:text-7xl tracking-tighter gradient-hero-text leading-none">
            <CountUp to={YEARS} />
          </span>
          <span className="text-text-secondary leading-snug">
            years of building custom software, websites and systems for businesses across Sri Lanka and beyond.
          </span>
        </FadeIn>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICES.map((s, i) => (
          <FadeIn key={s.slug} delay={(i % 3) * 0.06} className="h-full">
            <article id={`service-${s.slug}`} className="card-neon group rounded-2xl p-7 h-full flex flex-col">
              <div className="flex items-center gap-4">
                <span className="icon-circle shrink-0 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                  <s.icon className="w-5 h-5" />
                </span>
                <h3 className="font-display font-bold text-xl text-foreground">
                  <a href={`/services/${s.slug}`} className="hover:text-neon transition">{s.title}</a>
                </h3>
              </div>
              <p className="mt-4 text-sm text-text-secondary leading-relaxed">{s.summary}</p>
              <ul className="mt-5 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check className="w-4 h-4 mt-0.5 text-neon shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-border flex flex-wrap gap-1.5">
                {s.tech.map((t) => (
                  <span key={t} className="text-[11px] px-2.5 py-1 rounded-md bg-[#f4f6ff] text-text-secondary font-semibold">
                    {t}
                  </span>
                ))}
              </div>
              <a href={`/services/${s.slug}`} className="mt-auto pt-6 inline-flex items-center gap-1 text-sm font-semibold text-neon">
                Learn more<span className="sr-only"> about {s.title}</span> <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

/* ============ Free estimate band ============ */
const field =
  "w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-foreground placeholder:text-text-muted transition focus:outline-none focus:border-neon focus:ring-4 focus:ring-neon/10";

export function EstimateBand() {
  return (
    <section id="estimate" className="px-3 sm:px-5">
      <div className="relative isolate overflow-hidden rounded-[1.75rem] lg:rounded-[2.25rem] bg-[#070b18] text-white">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute inset-0 hero-grid opacity-60 [filter:invert(1)]" />
          <div className="mesh-blob animate-blob w-[480px] h-[480px] -top-40 -left-32 bg-[#2563ff] !opacity-35" />
          <div className="mesh-blob animate-blob w-[420px] h-[420px] -bottom-40 right-0 bg-[#7c5cff] !opacity-30" style={{ animationDelay: "-7s" }} />
        </div>
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8ea8ff]">Get a free estimate</span>
            <h2 className="mt-4 font-display font-extrabold text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] tracking-[-0.03em]">
              Want to grow your business? <span className="hero-gradient-text">Let's plan it together.</span>
            </h2>
            <p className="mt-5 text-white/70 text-lg leading-relaxed max-w-xl">
              Tell us what you need. We'll map out the right solution, timeline and a clear, fixed quote — free and with no obligation.
            </p>
            <ol className="mt-10 space-y-5">
              {[
                { i: MessageCircle, t: "Tell us about your project", d: "A few lines is enough to start." },
                { i: Clock, t: "We reply within hours", d: "On WhatsApp, phone or email — your choice." },
                { i: FileText, t: "Get a clear quote", d: "Scope, timeline and exact cost. No surprises." },
              ].map((s, n) => (
                <li key={s.t} className="flex gap-4">
                  <span className="relative w-11 h-11 shrink-0 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center">
                    <s.i className="w-5 h-5 text-[#8ea8ff]" />
                    <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-gradient-to-br from-[#2563ff] to-[#7c5cff] text-[10px] font-bold flex items-center justify-center">{n + 1}</span>
                  </span>
                  <span>
                    <span className="block font-semibold">{s.t}</span>
                    <span className="block text-sm text-white/60">{s.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <FadeIn>
            <form onSubmit={sendEnquiry} className="rounded-3xl bg-white text-foreground p-6 lg:p-9 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
              <h3 className="font-display font-bold text-2xl">Free project estimate</h3>
              <p className="mt-1 text-sm text-text-secondary">We usually reply within a few hours.</p>
              <div className="mt-7 grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm font-medium">Full name *</span>
                  <input name="name" required autoComplete="name" className={`${field} mt-1.5`} placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="text-sm font-medium">Phone / WhatsApp</span>
                  <input name="phone" type="tel" autoComplete="tel" className={`${field} mt-1.5`} placeholder="+94 7X XXX XXXX" />
                </label>
              </div>
              <label className="block mt-4">
                <span className="text-sm font-medium">What do you need? *</span>
                <select name="service" required defaultValue="" className={`${field} mt-1.5`}>
                  <option value="" disabled>Choose a service</option>
                  <EnquiryServiceOptions />
                </select>
              </label>
              <label className="block mt-4">
                <span className="text-sm font-medium">Project details *</span>
                <textarea name="message" required rows={4} className={`${field} mt-1.5 resize-y`} placeholder="Tell us about your business and goals…" />
              </label>
              <button type="submit" className="group mt-6 w-full btn-primary rounded-xl px-6 py-4 font-semibold inline-flex items-center justify-center gap-2">
                Get my free estimate <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <p className="mt-3 text-center text-xs text-text-muted">Opens WhatsApp with your details ready to send.</p>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ============ Case studies (slider) ============ */
export function CaseStudies() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "center" });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    onSelect();
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla]);

  useEffect(() => {
    if (!embla || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => embla.scrollNext(), 6500);
    return () => clearInterval(t);
  }, [embla, paused]);

  return (
    <Section id="portfolio" alt>
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between lg:gap-6">
        <SectionHeader
          center={false}
          badge="Case studies"
          title={<>{PROJECTS.length}+ projects shipped, <span className="gradient-hero-text">built to perform</span></>}
          subtitle="A closer look at some of the websites, platforms and products we've designed, built and still maintain."
        />
        <div className="flex items-center gap-3 -mt-6 mb-10 lg:mt-0 lg:mb-16">
          <button onClick={() => embla?.scrollPrev()} aria-label="Previous case study" className="w-12 h-12 rounded-full border border-border bg-white flex items-center justify-center hover:border-neon/40 hover:text-neon transition">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button onClick={() => embla?.scrollNext()} aria-label="Next case study" className="w-12 h-12 rounded-full btn-primary flex items-center justify-center">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        className="overflow-hidden -mx-4 sm:mx-0"
        ref={emblaRef}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        <div className="flex">
          {CASE_STUDIES.map((c, i) => (
            <div key={c.name} className="min-w-0 shrink-0 grow-0 basis-[92%] sm:basis-[85%] lg:basis-[80%] px-2 sm:px-3">
              <article
                className={`grid lg:grid-cols-[1.15fr_1fr] rounded-3xl border border-border bg-white overflow-hidden transition-all duration-500 ${i === selected ? "opacity-100 shadow-[0_40px_80px_-40px_rgba(37,99,255,0.45)]" : "opacity-50 scale-[0.97]"}`}
              >
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="group relative block bg-[#eef1fb] p-4 sm:p-6">
                  <div className="rounded-xl overflow-hidden border border-border bg-white shadow-lg">
                    <div className="flex items-center gap-1.5 px-3 py-2 border-b border-border bg-[#fafbff]">
                      <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                      <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
                      <span className="w-2 h-2 rounded-full bg-[#28c840]" />
                      <span className="ml-2 text-[10px] text-text-muted truncate">{c.url.replace(/^https?:\/\//, "")}</span>
                    </div>
                    <div className="relative aspect-[16/10] bg-gradient-to-br from-[#f1f3fd] to-[#e9ecfb] overflow-hidden">
                      <img
                        src={`https://s0.wp.com/mshots/v1/${encodeURIComponent(c.shot ?? c.url)}?w=1200&h=750`}
                        alt={`${c.name} — built by ESYSTEMLK`}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </a>
                <div className="p-7 lg:p-10 flex flex-col">
                  <div className="flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <span key={t} className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#eef1ff] text-neon">{t}</span>
                    ))}
                  </div>
                  <h3 className="mt-5 font-display font-extrabold text-2xl lg:text-3xl tracking-tight text-foreground">{c.name}</h3>
                  <p className="mt-3 text-text-secondary leading-relaxed">{c.summary}</p>
                  <div className="mt-6 text-xs font-semibold uppercase tracking-widest text-text-muted">What we delivered</div>
                  <ul className="mt-3 space-y-2">
                    {c.delivered.map((d) => (
                      <li key={d} className="flex items-center gap-2.5 text-sm text-foreground">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />{d}
                      </li>
                    ))}
                  </ul>
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="group mt-auto pt-8 inline-flex items-center gap-1.5 font-semibold text-neon">
                    Visit live site <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex gap-2">
          {CASE_STUDIES.map((c, i) => (
            <button
              key={c.name}
              onClick={() => embla?.scrollTo(i)}
              aria-label={`Show ${c.name}`}
              className={`h-2 rounded-full transition-all duration-300 ${i === selected ? "w-8 bg-gradient-to-r from-[#2563ff] to-[#7c5cff]" : "w-2 bg-[#cfd5ea] hover:bg-[#aab3d4]"}`}
            />
          ))}
        </div>
        <a href="/projects" className="group inline-flex items-center gap-2 font-semibold text-foreground hover:text-neon transition">
          All {PROJECTS.length} projects <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </Section>
  );
}

/* ============ Industries ============ */
export function Industries() {
  return (
    <Section id="industries">
      <SectionHeader
        badge="Industries"
        title={<>Experience across <span className="gradient-hero-text">many industries</span></>}
        subtitle="We've built for schools, logistics firms, builders, tour operators, retailers and government — and we learn your business before we write a line of code."
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {INDUSTRIES.map((ind, i) => (
          <FadeIn key={ind.title} delay={(i % 4) * 0.05} className="h-full">
            <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-white p-5 sm:p-6 transition-all duration-500 hover:border-transparent hover:shadow-[0_30px_60px_-30px_rgba(37,99,255,0.6)]">
              <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-[#2563ff] to-[#7c5cff] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <span className="icon-circle transition-colors duration-500 group-hover:!bg-white/15 group-hover:!border-white/25 group-hover:!text-white">
                  <ind.icon className="w-5 h-5" />
                </span>
                <h3 className="mt-5 font-display font-bold text-foreground group-hover:text-white transition-colors duration-500">{ind.title}</h3>
                <p className="mt-1 text-xs sm:text-sm text-text-muted group-hover:text-white/80 transition-colors duration-500">e.g. {ind.example}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

/* ============ Technologies (tabs) ============ */
// Official brand marks (simple-icons). AWS isn't in simple-icons (trademark removal), so it and
// non-brand entries fall back to a neutral icon.
const BRAND_LOGOS: Record<string, SimpleIcon> = {
  HTML: siHtml5, CSS: siCss, JavaScript: siJavascript, TypeScript: siTypescript, React: siReact,
  "Next.js": siNextdotjs, "Tailwind CSS": siTailwindcss, "Node.js": siNodedotjs, WordPress: siWordpress,
  Firebase: siFirebase, "Firebase Hosting": siFirebase, PostgreSQL: siPostgresql, MongoDB: siMongodb,
  Docker: siDocker, Vercel: siVercel, Figma: siFigma,
};
const FALLBACK_LOGOS: Record<string, LucideIcon> = { AWS: Cloud, "REST APIs": Plug };

function TechLogo({ name }: { name: string }) {
  const brand = BRAND_LOGOS[name];
  if (brand) {
    return (
      <span
        aria-hidden
        className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: `#${brand.hex}14` }}
      >
        <svg viewBox="0 0 24 24" className="w-7 h-7" fill={`#${brand.hex}`}>
          <path d={brand.path} />
        </svg>
      </span>
    );
  }
  const Icon = FALLBACK_LOGOS[name] ?? Code2;
  return (
    <span aria-hidden className="w-14 h-14 rounded-2xl bg-[#eef1ff] text-neon flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
      <Icon className="w-7 h-7" />
    </span>
  );
}

export function TechTabs() {
  const groups = Object.keys(TECH_GROUPS);
  const [tab, setTab] = useState(groups[0]);
  return (
    <Section id="tech" alt>
      <SectionHeader
        badge="Technology"
        title={<>Technologies & platforms <span className="gradient-hero-text">we work with</span></>}
        subtitle="Modern, proven tools — chosen for speed, security and easy maintenance, not hype."
      />
      <div role="tablist" aria-label="Technology groups" className="flex flex-wrap justify-center gap-1 border-b border-border max-w-3xl mx-auto">
        {groups.map((g) => (
          <button
            key={g}
            role="tab"
            aria-selected={tab === g}
            onClick={() => setTab(g)}
            className={`relative px-4 sm:px-5 py-3 text-sm font-semibold uppercase tracking-wider transition-colors ${tab === g ? "text-foreground" : "text-text-muted hover:text-foreground"}`}
          >
            {g}
            {tab === g && (
              <motion.span layoutId="tech-tab" className="absolute left-0 right-0 -bottom-px h-0.5 bg-gradient-to-r from-[#2563ff] to-[#7c5cff]" />
            )}
          </button>
        ))}
      </div>
      <motion.ul
        key={tab}
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
        className="mt-10 flex flex-wrap justify-center gap-4 max-w-4xl mx-auto"
      >
        {TECH_GROUPS[tab].map((t) => (
          <motion.li
            key={t}
            variants={{ hidden: { opacity: 0, y: 12, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1 } }}
            className="group card-neon rounded-2xl w-[132px] sm:w-[150px] py-6 flex flex-col items-center gap-3"
          >
            <TechLogo name={t} />
            <span className="text-sm font-semibold text-foreground text-center px-2">{t}</span>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}

/* ============ Security & trust ============ */
const TRUST = [
  { i: ShieldCheck, t: "Security built in", d: "Every project ships with protection against the basics — and we keep it patched.", points: ["SSL on every site", "Firewalls & encryption", "Secure user logins"] },
  { i: KeyRound, t: "You stay in control", d: "Your business, your data, your domain. We never hold you hostage.", points: ["Hosting & domain transferable any time", "NDA available on request", "No lock-in contracts"] },
  { i: Scale, t: "Fair, clear terms", d: "Honest pricing and policies written in plain language.", points: ["Free consultation, no upfront fee", "Refunds before development starts", "Fixed quote before we begin"] },
  { i: BadgeCheck, t: "Quality assurance", d: "Nothing goes live until it works properly on real devices.", points: ["Tested on real phones & browsers", "Uptime monitoring", "Regular backups"] },
];

export function Trust() {
  return (
    <Section id="trust">
      <SectionHeader
        badge="Security & trust"
        title={<>Your project is <span className="gradient-hero-text">safe with us</span></>}
        subtitle="We protect your data, your code and your investment — before, during and long after launch."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TRUST.map((c, i) => (
          <FadeIn key={c.t} delay={i * 0.06} className="h-full">
            <div className="card-neon rounded-2xl p-7 h-full">
              <span className="icon-circle"><c.i className="w-5 h-5" /></span>
              <h3 className="mt-5 font-display font-bold text-lg text-foreground">{c.t}</h3>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">{c.d}</p>
              <ul className="mt-5 pt-5 border-t border-border space-y-2.5">
                {c.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" />{p}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
