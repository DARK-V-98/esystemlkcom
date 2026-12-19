import { ArrowRight, Check, Send, MessageCircle, FileText, Clock } from "lucide-react";
import { Section, SectionHeader, FadeIn, CountUp } from "./Section";
import { sendEnquiry, EnquiryServiceOptions } from "./Sections";
import { SERVICES, INDUSTRIES } from "@/data/services";

const YEARS = new Date().getFullYear() - 2018;

/* ============ Services (detailed) ============ */
export function ServicesDetailed() {
  return (
    <Section id="services">
      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-16 items-end mb-14 lg:mb-16">
        <SectionHeader
          center={false}
          badge="What we do"
          title={
            <>
              A full range of services for{" "}
              <span className="gradient-hero-text">every stage of your business</span>
            </>
          }
          subtitle="From your first website to a complete business system — designed, built, hosted and maintained by one team in Sri Lanka."
        />
        <FadeIn className="lg:mb-16 flex items-center gap-5 rounded-2xl border border-border bg-gradient-to-br from-[#171336] to-[#0b0b22] p-6">
          <span className="font-display font-black text-6xl lg:text-7xl tracking-tighter gradient-hero-text leading-none">
            <CountUp to={YEARS} />
          </span>
          <span className="text-text-secondary leading-snug">
            years of building custom software, websites and systems for businesses across Sri Lanka
            and beyond.
          </span>
        </FadeIn>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICES.map((s, i) => (
          <FadeIn key={s.slug} delay={(i % 3) * 0.06} className="h-full">
            <article
              id={`service-${s.slug}`}
              className="card-neon group rounded-2xl p-7 h-full flex flex-col"
            >
              <div className="flex items-center gap-4">
                <span className="icon-circle shrink-0 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                  <s.icon className="w-5 h-5" />
                </span>
                <h3 className="font-display font-bold text-xl text-foreground">
                  <a href={`/services/${s.slug}`} className="hover:text-neon transition">
                    {s.title}
                  </a>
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
                  <span
                    key={t}
                    className="text-[11px] px-2.5 py-1 rounded-md bg-secondary text-text-secondary font-semibold"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={`/services/${s.slug}`}
                className="mt-auto pt-6 inline-flex items-center gap-1 text-sm font-semibold text-neon"
              >
                Learn more<span className="sr-only"> about {s.title}</span>{" "}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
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
  "w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-text-muted transition focus:outline-none focus:border-neon focus:ring-4 focus:ring-neon/10";

export function EstimateBand() {
  return (
    <section id="estimate" className="px-3 sm:px-5">
      <div className="relative isolate overflow-hidden rounded-[1.75rem] lg:rounded-[2.25rem] bg-[#0c0a24] text-white">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute inset-0 hero-grid opacity-60 [filter:invert(1)]" />
          <div className="mesh-blob animate-blob w-[480px] h-[480px] -top-40 -left-32 bg-[#7138e6] !opacity-35" />
          <div
            className="mesh-blob animate-blob w-[420px] h-[420px] -bottom-40 right-0 bg-[#7c5cff] !opacity-30"
            style={{ animationDelay: "-7s" }}
          />
        </div>
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c5b4ff]">
              Get a free estimate
            </span>
            <h2 className="mt-4 font-display font-extrabold text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] tracking-[-0.03em]">
              Want to grow your business?{" "}
              <span className="hero-gradient-text">Let's plan it together.</span>
            </h2>
            <p className="mt-5 text-white/70 text-lg leading-relaxed max-w-xl">
              Tell us what you need. We'll map out the right solution, timeline and a clear, fixed
              quote — free and with no obligation.
            </p>
            <ol className="mt-10 space-y-5">
              {[
                {
                  i: MessageCircle,
                  t: "Tell us about your project",
                  d: "A few lines is enough to start.",
                },
                {
                  i: Clock,
                  t: "We reply within hours",
                  d: "On WhatsApp, phone or email — your choice.",
                },
                {
                  i: FileText,
                  t: "Get a clear quote",
                  d: "Scope, timeline and exact cost. No surprises.",
                },
              ].map((s, n) => (
                <li key={s.t} className="flex gap-4">
                  <span className="relative w-11 h-11 shrink-0 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center">
                    <s.i className="w-5 h-5 text-[#c5b4ff]" />
                    <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-gradient-to-br from-[#7138e6] to-[#47209a] text-[10px] font-bold flex items-center justify-center">
                      {n + 1}
                    </span>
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
            <form
              onSubmit={sendEnquiry}
              className="rounded-3xl bg-card text-foreground p-6 lg:p-9 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]"
            >
              <h3 className="font-display font-bold text-2xl">Free project estimate</h3>
              <p className="mt-1 text-sm text-text-secondary">
                We usually reply within a few hours.
              </p>
              <div className="mt-7 grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm font-medium">Full name *</span>
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    className={`${field} mt-1.5`}
                    placeholder="Your name"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium">Phone / WhatsApp</span>
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className={`${field} mt-1.5`}
                    placeholder="+94 7X XXX XXXX"
                  />
                </label>
              </div>
              <label className="block mt-4">
                <span className="text-sm font-medium">What do you need? *</span>
                <select name="service" required defaultValue="" className={`${field} mt-1.5`}>
                  <option value="" disabled>
                    Choose a service
                  </option>
                  <EnquiryServiceOptions />
                </select>
              </label>
              <label className="block mt-4">
                <span className="text-sm font-medium">Project details *</span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className={`${field} mt-1.5 resize-y`}
                  placeholder="Tell us about your business and goals…"
                />
              </label>
              <button
                type="submit"
                className="group mt-6 w-full btn-primary rounded-xl px-6 py-4 font-semibold inline-flex items-center justify-center gap-2"
              >
                Get my free estimate{" "}
                <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <p className="mt-3 text-center text-xs text-text-muted">
                Opens WhatsApp with your details ready to send.
              </p>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ============ Industries ============ */
export function Industries() {
  return (
    <Section id="industries">
      <SectionHeader
        badge="Industries"
        title={
          <>
            Experience across <span className="gradient-hero-text">many industries</span>
          </>
        }
        subtitle="We've built for schools, logistics firms, builders, tour operators, retailers and government — and we learn your business before we write a line of code."
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {INDUSTRIES.map((ind, i) => (
          <FadeIn key={ind.title} delay={(i % 4) * 0.05} className="h-full">
            <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-6 transition-all duration-500 hover:border-transparent hover:shadow-[0_30px_60px_-30px_rgba(109,53,255,0.6)]">
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-br from-[#7138e6] to-[#47209a] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
              <div className="relative">
                <span className="icon-circle transition-colors duration-500 group-hover:!bg-white/15 group-hover:!border-white/25 group-hover:!text-white">
                  <ind.icon className="w-5 h-5" />
                </span>
                <h3 className="mt-5 font-display font-bold text-foreground group-hover:text-white transition-colors duration-500">
                  {ind.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-text-muted group-hover:text-white/80 transition-colors duration-500">
                  e.g. {ind.example}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
