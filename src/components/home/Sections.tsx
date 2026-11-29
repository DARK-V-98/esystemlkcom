import { motion, useScroll, useSpring } from "framer-motion";
import { useState, useEffect, useRef, type FormEvent } from "react";
import {
  Globe, Smartphone, MonitorCog, LayoutDashboard, Database, Palette,
  Cloud, ShieldCheck, Wrench, Rocket, BarChart3, Cable, Briefcase,
  MessageSquare, QrCode, Sliders, ArrowRight, ArrowUpRight, Check,
  Infinity as InfinityIcon, Zap, Clock, BadgeCheck, Cpu, UserCheck,
  RefreshCw, Users, FileText, ArrowLeftRight, Plug, ImageIcon, Lock,
  Mail, Phone, MapPin, Linkedin, Facebook, Instagram, Plus, Minus,
  Scissors, Grid, Key, Code2, Type, Hash, Send, CheckCheck,
} from "lucide-react";
import { Section, SectionHeader, FadeIn, CountUp, Magnetic } from "./Section";
import { SERVICES } from "@/data/services";

const YEARS = new Date().getFullYear() - 2018;
const WHATSAPP = "94765711396";

/* ============ Portfolio ============ */
export function ProjectCard({ name, url }: { name: string; url: string }) {
  const [imgStatus, setImgStatus] = useState<"loading" | "loaded" | "error">("loading");
  const displayUrl = url.replace(/^https?:\/\//, "");
  const screenshotSrc = `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1200&h=800`;

  useEffect(() => {
    const t = setTimeout(() => setImgStatus((s) => (s === "loading" ? "error" : s)), 15000);
    return () => clearTimeout(t);
  }, []);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-neon rounded-2xl overflow-hidden flex flex-col group h-full"
    >
      {/* Browser chrome bar */}
      <div className="bg-[#fafbff] px-3 py-2.5 flex items-center gap-2 border-b border-border shrink-0">
        <div className="flex gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="flex-1 bg-white rounded-md text-[11px] text-text-muted px-2 py-0.5 truncate border border-border">
          {displayUrl}
        </span>
      </div>

      {/* Preview area */}
      <div className="relative overflow-hidden bg-[#f6f7fe] aspect-[16/10]">
        <img
          src={screenshotSrc}
          alt={`${name} website built by ESYSTEMLK`}
          loading="lazy"
          decoding="async"
          onLoad={() => setImgStatus("loaded")}
          onError={() => setImgStatus("error")}
          className="absolute inset-0 w-full h-full object-cover object-top transition-[transform,opacity] duration-700 ease-out group-hover:scale-[1.04]"
          style={{ opacity: imgStatus === "loaded" ? 1 : 0 }}
        />

        {imgStatus === "loading" && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#f1f3fd] to-[#e9ecfb]" />
        )}

        {imgStatus === "error" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#eef1ff] to-[#f3eeff] select-none">
            <div className="font-display font-black text-2xl tracking-[-0.04em] text-foreground">
              ESYSTEM<span className="text-neon">LK</span>
            </div>
            <div className="mt-2 text-text-secondary text-sm font-semibold">{name}</div>
          </div>
        )}

        {/* hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1020]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-lg translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          Visit site <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>

      <div className="px-5 py-4 flex items-center justify-between bg-white shrink-0">
        <span className="font-display font-bold text-foreground truncate">{name}</span>
        <ArrowUpRight className="w-4 h-4 text-text-muted shrink-0 transition-all group-hover:text-neon group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </a>
  );
}

/* ============ Central System (hub) ============ */
const HUB_NODES = [
  { icon: Globe, label: "Websites", x: 20, y: 22 },
  { icon: Smartphone, label: "Mobile Apps", x: 80, y: 22 },
  { icon: MonitorCog, label: "Software Systems", x: 20, y: 78 },
  { icon: LayoutDashboard, label: "Analytics", x: 80, y: 78 },
];

export function CentralSystem() {
  return (
    <Section id="central">
      <SectionHeader
        badge="First in Sri Lanka"
        title={<>One dashboard. Every system. <span className="gradient-hero-text">Total control.</span></>}
        subtitle="Every website, app and software we build connects to one central hub, so you manage everything from cs.esystemlk.com."
      />

      <div className="relative mx-auto max-w-4xl aspect-square sm:aspect-[16/9]">
        {/* connections */}
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <defs>
            <linearGradient id="hub-line" x1="0" x2="1">
              <stop offset="0" stopColor="#2563ff" />
              <stop offset="1" stopColor="#7c5cff" />
            </linearGradient>
          </defs>
          {HUB_NODES.map((n) => (
            <g key={n.label}>
              <line x1="50" y1="50" x2={n.x} y2={n.y} stroke="#e1e5f4" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <line x1="50" y1="50" x2={n.x} y2={n.y} stroke="url(#hub-line)" strokeWidth="2" vectorEffect="non-scaling-stroke" className="dash-flow" />
            </g>
          ))}
        </svg>

        {/* core */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div aria-hidden className="absolute inset-0 -m-10 rounded-full border border-dashed border-neon/30 spin-slow" />
          <div aria-hidden className="absolute inset-0 rounded-full bg-neon/20 ping-soft" />
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-[#2563ff] to-[#7c5cff] text-white flex flex-col items-center justify-center shadow-[0_20px_60px_-10px_rgba(37,99,255,0.6)]">
            <LayoutDashboard className="w-6 h-6 sm:w-7 sm:h-7" />
            <span className="mt-1.5 font-display font-extrabold text-xs sm:text-sm tracking-tight">ESYSTEMLK Hub</span>
          </div>
        </div>

        {/* nodes */}
        {HUB_NODES.map((n, i) => (
          <motion.div
            key={n.label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.15 + i * 0.1, type: "spring", stiffness: 160, damping: 16 }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            <div className="card-neon rounded-2xl px-3 py-3 sm:px-5 sm:py-4 flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
              <span className="icon-circle !w-9 !h-9 sm:!w-11 sm:!h-11"><n.icon className="w-4 h-4 sm:w-5 sm:h-5" /></span>
              <span className="font-semibold text-foreground text-xs sm:text-sm whitespace-nowrap">{n.label}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto mt-14">
        {[
          { v: 25, l: "Businesses connected", suffix: "+" },
          { v: 1, l: "Central hub", suffix: "" },
          { v: YEARS, l: "Years experience", suffix: "+" },
        ].map((s) => (
          <div key={s.l} className="text-center">
            <div className="text-3xl sm:text-4xl font-display font-extrabold gradient-hero-text">
              <CountUp to={s.v} suffix={s.suffix} />
            </div>
            <p className="text-text-secondary text-xs sm:text-sm mt-1">{s.l}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 text-center">
        <a
          href="https://cs.esystemlk.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold"
        >
          Open your hub <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </Section>
  );
}

/* ============ EBOT (WhatsApp automation) ============ */
const EBOT_FEATURES = [
  { i: MessageSquare, t: "Instant auto-replies", d: "Answer customers in seconds, day or night." },
  { i: LayoutDashboard, t: "Business dashboard", d: "See every chat, lead and order in one place." },
  { i: QrCode, t: "Link with a QR scan", d: "Connect your WhatsApp number in under a minute." },
  { i: Sliders, t: "Scheduling & analytics", d: "Broadcasts, live sessions and real numbers." },
];

const CHAT = [
  { me: false, t: "Hi! Are you open today?" },
  { me: true, t: "Hello 👋 Yes, we're open 9am – 8pm. Would you like our price list or to place an order?" },
  { me: false, t: "Price list please" },
  { me: true, t: "Here it is 📄 Reply 1 to order, or 2 to talk to our team." },
];

export function Ebot() {
  return (
    <Section alt id="ebot">
      <div className="grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <SectionHeader
            center={false}
            badge="New · EBOT 2.1"
            title={<>Your WhatsApp, <span className="gradient-hero-text">answering customers 24/7</span></>}
            subtitle="EBOT replies instantly, captures orders and hands over to your team when it matters — all from one simple dashboard."
          />
          <div className="-mt-6 grid sm:grid-cols-2 gap-4">
            {EBOT_FEATURES.map((c, i) => (
              <FadeIn key={c.t} delay={i * 0.06}>
                <div className="flex gap-3">
                  <span className="icon-circle shrink-0"><c.i className="w-5 h-5" /></span>
                  <div>
                    <h3 className="font-display font-bold text-foreground">{c.t}</h3>
                    <p className="text-sm text-text-secondary mt-0.5">{c.d}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="mt-10">
            <Magnetic>
              <a href="#contact" className="group btn-primary rounded-xl px-6 py-3.5 font-semibold inline-flex items-center gap-2">
                Get EBOT for your business <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
          </div>
        </div>

        {/* chat mock */}
        <FadeIn>
          <div aria-hidden className="relative mx-auto max-w-sm">
            <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-tr from-[#25D366]/20 via-[#2563ff]/15 to-[#7c5cff]/20 blur-3xl" />
            <div className="relative rounded-[2rem] border border-border bg-white shadow-[0_40px_80px_-30px_rgba(15,23,42,0.35)] overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-4 bg-[#075E54] text-white">
                <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">YB</span>
                <div className="flex-1">
                  <div className="font-semibold text-sm">Your Business</div>
                  <div className="text-[11px] text-white/70">online · replies instantly</div>
                </div>
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold">EBOT</span>
              </div>
              <div className="px-4 py-5 space-y-3 bg-[#efeae2] min-h-[340px]">
                {CHAT.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: 0.3 + i * 0.6, type: "spring", stiffness: 260, damping: 22 }}
                    className={`flex ${m.me ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm shadow-sm ${
                        m.me ? "bg-[#d9fdd3] rounded-tr-sm" : "bg-white rounded-tl-sm"
                      }`}
                    >
                      {m.t}
                      <span className="ml-2 inline-flex items-center gap-0.5 align-bottom text-[10px] text-[#667781]">
                        9:4{i}
                        {m.me && <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" />}
                      </span>
                    </div>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + CHAT.length * 0.6 }}
                  className="flex"
                >
                  <div className="rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm flex gap-1">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="w-1.5 h-1.5 rounded-full bg-[#8696a0] animate-bounce" style={{ animationDelay: `${d * 0.15}s` }} />
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}

/* ============ Process (scroll-driven timeline) ============ */
const STEPS = [
  { n: "01", t: "Discovery call", d: "Talk through your goals — free, no obligation." },
  { n: "02", t: "Plan & proposal", d: "A clear plan, timeline and exact cost." },
  { n: "03", t: "Design", d: "Mockups refined until it feels right." },
  { n: "04", t: "Development", d: "Clean code with regular progress updates." },
  { n: "05", t: "Testing", d: "Checked on real devices before launch." },
  { n: "06", t: "Launch & care", d: "Go live — with free maintenance for life." },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <Section id="process">
      <SectionHeader
        badge="How we work"
        title={<>From first call to launch, <span className="gradient-hero-text">in six clear steps</span></>}
        subtitle="You always know what's happening, what's next and what it costs."
      />
      <div ref={ref} className="relative">
        {/* track + progress: horizontal on desktop, vertical on mobile */}
        <div aria-hidden className="hidden lg:block absolute top-6 left-[8.33%] right-[8.33%] h-0.5 bg-border rounded-full">
          <motion.div style={{ scaleX: progress }} className="h-full origin-left rounded-full bg-gradient-to-r from-[#2563ff] to-[#7c5cff]" />
        </div>
        <div aria-hidden className="lg:hidden absolute top-2 bottom-2 left-6 w-0.5 bg-border rounded-full">
          <motion.div style={{ scaleY: progress }} className="w-full h-full origin-top rounded-full bg-gradient-to-b from-[#2563ff] to-[#7c5cff]" />
        </div>

        <ol className="relative grid lg:grid-cols-6 gap-8 lg:gap-4">
          {STEPS.map((s, i) => (
            <FadeIn key={s.n} delay={i * 0.07}>
              <li className="flex lg:flex-col items-start lg:items-center gap-5 lg:gap-0 lg:text-center">
                <span className="relative z-10 w-12 h-12 shrink-0 rounded-full bg-white border-2 border-neon/30 text-neon font-display font-bold flex items-center justify-center shadow-[0_8px_20px_-8px_rgba(37,99,255,0.5)]">
                  {s.n}
                </span>
                <div>
                  <h3 className="lg:mt-5 font-display font-bold text-lg text-foreground">{s.t}</h3>
                  <p className="text-sm text-text-secondary mt-1.5 leading-relaxed">{s.d}</p>
                </div>
              </li>
            </FadeIn>
          ))}
        </ol>
      </div>
      <div className="mt-14 flex flex-wrap justify-center gap-3">
        {["No upfront consultation fee", "Flexible payment plans", "100% satisfaction guarantee"].map((t) => (
          <span key={t} className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm text-text-secondary">
            <Check className="w-4 h-4 text-emerald-500" />{t}
          </span>
        ))}
      </div>
    </Section>
  );
}

/* ============ Why choose us (bento) ============ */
const WHY = [
  { i: InfinityIcon, t: "Lifetime free maintenance", d: "Bug fixes, security patches and small updates — free, for as long as you're with us. No yearly retainer, no surprise invoices." },
  { i: Zap, t: "Fast delivery", d: "Most websites go live in 2–4 weeks; larger systems in 6–10." },
  { i: Clock, t: "24/7 support", d: "Call or WhatsApp us when something breaks." },
  { i: BadgeCheck, t: "Quality guaranteed", d: "Tested on real devices before launch." },
  { i: Cpu, t: "Modern technology", d: "React, Node.js and cloud hosting." },
  { i: UserCheck, t: "Customer first", d: "Honest advice and clear pricing." },
  { i: RefreshCw, t: "Free updates", d: "Keep your site current at no cost." },
  { i: Users, t: "Dedicated team", d: "The same people, launch and beyond." },
];
const STATS = [
  { v: 260, l: "Services delivered" }, { v: 25, l: "Websites" }, { v: 20, l: "Software systems" },
  { v: 5, l: "Web apps" }, { v: 100, l: "Logo designs" }, { v: 100, l: "IT services" },
  { v: 10, l: "On-site managements" }, { v: YEARS, l: "Years experience" },
];

export function WhyChoose() {
  return (
    <Section alt id="why">
      <SectionHeader
        badge="Why ESYSTEMLK"
        title={<>We don't disappear <span className="gradient-hero-text">after launch</span></>}
        subtitle="Most agencies hand over and move on. We stay — and that's why our clients stay with us."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {WHY.map((w, i) => {
          const big = i === 0;
          const wide = i === 1;
          return (
            <FadeIn
              key={w.t}
              delay={(i % 4) * 0.05}
              className={`${big ? "sm:col-span-2 lg:row-span-2" : ""} ${wide ? "sm:col-span-2" : ""}`}
            >
              {big ? (
                <div className="relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#2563ff] to-[#7c5cff] p-8 text-white shadow-[0_30px_60px_-25px_rgba(37,99,255,0.6)]">
                  <div aria-hidden className="absolute inset-0 hero-grid opacity-40 [filter:invert(1)]" />
                  <div aria-hidden className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-white/10 blur-2xl" />
                  <div className="relative flex h-full flex-col">
                    <span className="w-12 h-12 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
                      <w.i className="w-6 h-6" />
                    </span>
                    <h3 className="mt-6 font-display font-extrabold text-3xl tracking-tight">{w.t}</h3>
                    <p className="mt-3 text-white/85 leading-relaxed max-w-md">{w.d}</p>
                    <div className="mt-auto pt-10">
                      <div className="font-display font-extrabold text-5xl lg:text-6xl">99%</div>
                      <p className="text-white/80 text-sm mt-1">uptime across every site we manage</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="card-neon rounded-2xl p-6 h-full">
                  <span className="icon-circle"><w.i className="w-5 h-5" /></span>
                  <h3 className={`mt-4 font-display font-bold text-foreground ${wide ? "text-xl" : ""}`}>{w.t}</h3>
                  <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">{w.d}</p>
                </div>
              )}
            </FadeIn>
          );
        })}
      </div>

      <dl className="grid grid-cols-2 sm:grid-cols-4 gap-px mt-14 rounded-2xl border border-border bg-border overflow-hidden">
        {STATS.map((s) => (
          <div key={s.l} className="bg-white px-5 py-7 text-center">
            <dt className="sr-only">{s.l}</dt>
            <dd className="text-3xl font-display font-extrabold gradient-hero-text"><CountUp to={s.v} /></dd>
            <dd aria-hidden className="text-sm text-text-secondary mt-1">{s.l}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/* ============ Pricing ============ */
type Tier = {
  t: string;
  price: { usd: number; lkr: number };
  blurb: string;
  popular: boolean;
  features: string[];
  cta?: string;
};

const SOFTWARE_TIERS: Tier[] = [
  { t: "Starter Website", price: { usd: 155, lkr: 35000 }, blurb: "Simple landing page for personal brands", popular: false,
    features: ["Responsive Design", "Single Page Website", "Contact Form", "Mobile Friendly", "Basic SEO", "Lifetime Free Maintenance"] },
  { t: "Business Website", price: { usd: 210, lkr: 48000 }, blurb: "Perfect for small businesses", popular: false,
    features: ["Responsive Design", "Up to 5 Pages", "Contact Form", "Social Media Integration", "Basic SEO", "Free Domain Setup", "Lifetime Free Maintenance"] },
  { t: "Pro Website", price: { usd: 240, lkr: 55000 }, blurb: "More pages, more polish, better SEO", popular: false,
    features: ["Everything in Business Website", "Up to 10 Pages", "Advanced SEO", "Google Analytics Setup", "Speed Optimization", "Lifetime Free Maintenance"] },
  { t: "E-Commerce Website", price: { usd: 350, lkr: 80000 }, blurb: "Sell online with payments built in", popular: false,
    features: ["Online Store", "Payment Gateway Integration", "Product Management", "Order Management", "Inventory Tracking", "Lifetime Free Maintenance"] },
  { t: "Web App", price: { usd: 520, lkr: 120000 }, blurb: "Custom web applications with dashboards", popular: true,
    features: ["Custom Web Application", "User Authentication", "Admin Dashboard", "Database Integration", "API Development", "Real-time Features", "Lifetime Free Maintenance"] },
  { t: "Software System", price: { usd: 1130, lkr: 260000 }, blurb: "Full software systems for growing teams", popular: false,
    features: ["Everything in Web App", "Full System Dev", "Multi-user Support", "Advanced Security", "Custom Integrations", "Data Analytics", "Priority Support", "Lifetime Free Maintenance"] },
  { t: "Enterprise Pack", price: { usd: 1520, lkr: 350000 }, blurb: "Dedicated team and full SLA", popular: false,
    features: ["Everything in Software System", "Dedicated Team", "CI/CD & DevOps", "SLA", "On-premise Option", "Scalability Architecture", "24/7 Support"], cta: "Contact Us" },
];

const LOGO_TIERS: Tier[] = [
  { t: "Basic Logo", price: { usd: 20, lkr: 5000 }, blurb: "Budget-friendly starter logo", popular: false,
    features: ["1 Simple Logo Concept", "PNG Files", "1 Revision", "Fast Delivery"] },
  { t: "Logo Only", price: { usd: 49, lkr: 14500 }, blurb: "Single concept, final files", popular: false,
    features: ["1 Logo Concept", "Vector Files", "PNG / SVG / PDF", "Quick Delivery"] },
  { t: "Normal Logo Pack", price: { usd: 99, lkr: 29500 }, blurb: "3 concepts + brand colors", popular: false,
    features: ["3 Logo Concepts", "Color Variations", "Brand Color Palette", "Source Files"] },
  { t: "Standard Logo Pack", price: { usd: 199, lkr: 59500 }, blurb: "Full brand essentials", popular: true,
    features: ["5 Logo Concepts", "Brand Guidelines", "Social Media Kit", "Stationery Design", "Source Files"] },
  { t: "Advanced Branding Suite", price: { usd: 499, lkr: 149500 }, blurb: "Complete branding system", popular: false,
    features: ["Full Brand Identity", "Brand Strategy", "Marketing Templates", "Print Design", "Web Assets", "Style Guide PDF"] },
];

function PricingCard({ tier, currency }: { tier: Tier; currency: "usd" | "lkr" }) {
  const body = (
    <div className={`relative rounded-2xl p-6 h-full flex flex-col ${tier.popular ? "bg-white" : "card-neon"}`}>
      {tier.popular && (
        <span className="absolute top-5 right-5 bg-gradient-to-r from-[#2563ff] to-[#7c5cff] text-white text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full">
          Most popular
        </span>
      )}
      <h3 className={`font-display font-bold text-lg text-foreground ${tier.popular ? "pr-24" : ""}`}>{tier.t}</h3>
      <p className="text-sm text-text-secondary mt-1">{tier.blurb}</p>
      <div className="mt-6 text-xs text-text-muted">Starting from</div>
      <motion.div
        key={currency}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="text-4xl font-display font-extrabold tracking-tight text-foreground"
      >
        {currency === "usd" ? `$${tier.price.usd}` : `Rs ${tier.price.lkr.toLocaleString()}`}
      </motion.div>
      <ul className="mt-6 space-y-2.5 flex-1 border-t border-border pt-6">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-text-secondary">
            <span className="mt-0.5 w-4 h-4 shrink-0 rounded-full bg-[#eef1ff] text-neon flex items-center justify-center">
              <Check className="w-3 h-3" />
            </span>
            {f}
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className={`mt-7 rounded-xl py-3 font-semibold text-center block ${tier.popular ? "btn-primary" : "border border-border text-foreground hover:border-neon/50 hover:text-neon transition"}`}
      >
        {tier.cta ?? "Get started"}
      </a>
    </div>
  );
  return tier.popular ? (
    <div className="h-full rounded-2xl p-[1.5px] bg-gradient-to-br from-[#0ea5e9] via-[#2563ff] to-[#7c5cff] shadow-[0_30px_60px_-25px_rgba(37,99,255,0.55)]">
      {body}
    </div>
  ) : (
    body
  );
}

export function Pricing() {
  const [cur, setCur] = useState<"usd" | "lkr">("lkr");
  return (
    <Section id="pricing">
      <SectionHeader
        badge="Transparent pricing"
        title={<>Honest prices. <span className="gradient-hero-text">No surprises.</span></>}
        subtitle="Every package includes lifetime free maintenance. Starting prices — your final quote depends on scope."
      />
      <div className="flex justify-center mb-12">
        <div role="tablist" aria-label="Currency" className="relative inline-flex bg-[#f4f6ff] border border-border rounded-full p-1">
          {(["lkr", "usd"] as const).map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cur === c}
              onClick={() => setCur(c)}
              className={`relative px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-wider transition-colors ${cur === c ? "text-white" : "text-text-secondary hover:text-foreground"}`}
            >
              {cur === c && (
                <motion.span
                  layoutId="currency-pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2563ff] to-[#7c5cff] shadow-md"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </div>
      <h3 className="text-center font-display font-bold text-sm text-text-muted mb-6 uppercase tracking-[0.2em]">Software & web development</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SOFTWARE_TIERS.map((t, i) => (
          <FadeIn key={t.t} delay={(i % 4) * 0.05} className="h-full">
            <PricingCard tier={t} currency={cur} />
          </FadeIn>
        ))}
      </div>
      <h3 className="text-center font-display font-bold text-sm text-text-muted mb-6 mt-20 uppercase tracking-[0.2em]">Logo design & branding</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {LOGO_TIERS.map((t, i) => (
          <FadeIn key={t.t} delay={i * 0.05} className="h-full">
            <PricingCard tier={t} currency={cur} />
          </FadeIn>
        ))}
      </div>
      <p className="text-center text-sm text-text-muted mt-12">
        All packages include a <span className="text-foreground font-semibold">free lifetime service warranty</span>.
      </p>
    </Section>
  );
}

/* ============ Free tools ============ */
const TOOLS = [
  { i: Scissors, t: "Image Cropper", d: "Crop or circle-crop any image", href: "/tools/image-cropper" },
  { i: ImageIcon, t: "Image Compressor", d: "Shrink file size, keep quality", href: "/tools/image-compressor" },
  { i: ArrowLeftRight, t: "Image Resizer", d: "Resize to exact pixel dimensions", href: "/tools/image-resizer" },
  { i: FileText, t: "PDF Watermark", d: "Add a text watermark to any PDF", href: "/tools/pdf-watermark" },
  { i: Lock, t: "File Encrypt", d: "AES-256, right in your browser", href: "/tools/file-encrypt" },
  { i: Grid, t: "QR Code Generator", d: "QR codes for any URL or text", href: "/tools/qr-generator" },
  { i: Key, t: "Password Generator", d: "Cryptographically secure passwords", href: "/tools/password-generator" },
  { i: Code2, t: "Base64 Encoder", d: "Encode or decode text and files", href: "/tools/base64" },
  { i: Type, t: "Word Counter", d: "Words, characters, reading time", href: "/tools/word-counter" },
  { i: Hash, t: "Hash Generator", d: "SHA-256 / SHA-512 from text or files", href: "/tools/hash-generator" },
];

export function FreeTools() {
  return (
    <Section id="tools">
      <SectionHeader
        badge="Free tools"
        title={<>Handy tools, <span className="gradient-hero-text">completely free</span></>}
        subtitle="Everything runs in your browser — nothing is uploaded to any server."
      />
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {TOOLS.map((t, i) => (
          <FadeIn key={t.t} delay={(i % 5) * 0.04} className="h-full">
            <a href={t.href} className="card-neon group rounded-2xl p-5 h-full flex flex-col">
              <span className="icon-circle"><t.i className="w-5 h-5" /></span>
              <h3 className="mt-4 font-display font-bold text-foreground text-sm sm:text-base">{t.t}</h3>
              <p className="text-xs sm:text-sm text-text-secondary mt-1">{t.d}</p>
              <span className="mt-auto pt-4 text-neon font-semibold text-sm inline-flex items-center gap-1">
                Open <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          </FadeIn>
        ))}
      </div>
      <div className="text-center mt-10">
        <a href="/tools" className="group inline-flex items-center gap-2 rounded-xl border border-border bg-white px-5 py-3 font-semibold text-foreground hover:border-neon/40 transition">
          Browse all free tools <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </Section>
  );
}

/* ============ FAQ ============ */
// Exported so the FAQPage JSON-LD in routes/index.tsx always matches what's on the page.
export const FAQS = [
  { q: "How long does it take to build a website?", a: "Most websites are delivered in 2–4 weeks. Larger systems take 6–10 weeks depending on scope." },
  { q: "What's included in lifetime free maintenance?", a: "Bug fixes, security patches, small content updates, hosting checks and uptime monitoring — for as long as you stay with us." },
  { q: "Do you provide hosting and domain services?", a: "Yes. We handle domain registration, SSL, and high-performance hosting end to end." },
  { q: "What payment methods do you accept?", a: "Bank transfer, card payments, PayPal and major LKR gateways. Flexible payment plans available." },
  { q: "Can I update the website content myself?", a: "Absolutely. We ship every project with a simple admin panel and we'll train your team." },
  { q: "Do you offer e-commerce solutions?", a: "Yes — full e-commerce with payment gateways, inventory and shipping integrations." },
  { q: "What if I'm not satisfied with the design?", a: "We iterate on mockups until you're happy. Design approval is required before development begins." },
  { q: "What industries do you work with?", a: "Education, logistics, construction, tourism, retail, export, government and more. We learn how your business works before we build anything." },
  { q: "Do you work with clients outside Sri Lanka?", a: "Yes. We are based in Rajagiriya, Sri Lanka and work with clients worldwide. Our pricing is available in both LKR and USD." },
  { q: "Do you offer ongoing support after launch?", a: "Yes — 24/7 support is included with every plan, even after launch." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section alt id="faq">
      <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 self-start">
          <SectionHeader
            center={false}
            badge="FAQ"
            title={<>Questions? <span className="gradient-hero-text">Answered.</span></>}
            subtitle="Everything clients usually ask before starting. Can't find yours? We reply fast."
          />
          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="-mt-6 group inline-flex items-center gap-2 rounded-xl border border-border bg-white px-5 py-3 font-semibold text-foreground hover:border-neon/40 transition"
          >
            Ask us on WhatsApp <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`rounded-2xl border bg-white transition-all duration-300 ${isOpen ? "border-neon/30 shadow-[0_20px_40px_-25px_rgba(37,99,255,0.45)]" : "border-border"}`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="w-full flex items-center justify-between gap-4 p-5 lg:p-6 text-left"
                >
                  <span className="font-display font-semibold text-foreground">{f.q}</span>
                  <span className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-gradient-to-br from-[#2563ff] to-[#7c5cff] text-white rotate-180" : "bg-[#f4f6ff] text-neon"}`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                <motion.div
                  id={`faq-${i}`}
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 lg:px-6 pb-6 text-text-secondary leading-relaxed">{f.a}</div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

/* ============ Final CTA ============ */
export function OfferBanner() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1d4ed8] via-[#2563ff] to-[#7c5cff] px-6 py-16 lg:p-20 text-white text-center shadow-[0_40px_100px_-30px_rgba(37,99,255,0.6)]">
            <div aria-hidden className="absolute inset-0 -z-10 hero-grid opacity-50 [filter:invert(1)]" />
            <div aria-hidden className="mesh-blob animate-blob -z-10 w-96 h-96 -top-32 -left-20 bg-[#0ea5e9] !opacity-50" />
            <div aria-hidden className="mesh-blob animate-blob -z-10 w-96 h-96 -bottom-32 -right-20 bg-[#c084fc] !opacity-50" style={{ animationDelay: "-6s" }} />
            <h2 className="font-display font-extrabold text-[clamp(2rem,5vw,3.75rem)] leading-[1.05] tracking-[-0.03em] max-w-3xl mx-auto">
              Ready to build something your customers will love?
            </h2>
            <p className="mt-5 max-w-2xl mx-auto text-white/85 text-lg">
              Book a free consultation. We'll map out exactly what you need and send you a clear quote — no pressure, no upfront fee.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
              <Magnetic>
                <a href="#contact" className="group inline-flex items-center gap-2 rounded-xl px-8 py-4 bg-white text-[#1d4ed8] font-semibold shadow-[0_15px_40px_-10px_rgba(0,0,0,0.35)] hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.45)] transition-shadow">
                  Start your project <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-8 py-4 border border-white/40 bg-white/10 backdrop-blur font-semibold hover:bg-white/20 transition"
              >
                <WhatsAppIcon className="w-5 h-5" /> Chat on WhatsApp
              </a>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/85">
              {["Free consultation", "No hidden fees", "Reply within hours", "Free quote"].map((t) => (
                <span key={t} className="flex items-center gap-1.5"><Check className="w-4 h-4" />{t}</span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ============ Contact ============ */
const inputCls =
  "w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-foreground placeholder:text-text-muted transition focus:outline-none focus:border-neon focus:ring-4 focus:ring-neon/10";

/** Turns any enquiry form (name, email?, phone?, service, message) into a pre-filled WhatsApp chat. */
// shortcut: no backend yet, so enquiries go to WhatsApp; swap for an API/email endpoint when one exists.
export function sendEnquiry(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  const v = (k: string) => String(f.get(k) ?? "").trim();
  const text = [
    "Hi ESYSTEMLK, I would like to start a project.",
    "",
    `Name: ${v("name")}`,
    v("email") ? `Email: ${v("email")}` : null,
    v("phone") ? `Phone: ${v("phone")}` : null,
    `Service: ${v("service")}`,
    "",
    v("message"),
  ].filter((line) => line !== null).join("\n");
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}

export function EnquiryServiceOptions() {
  return (
    <>
      {SERVICES.map((s) => <option key={s.slug}>{s.title}</option>)}
      <option>Something else</option>
    </>
  );
}

export function Contact() {
  return (
    <Section id="contact">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-start">
        <div>
          <SectionHeader
            center={false}
            badge="Get in touch"
            title={<>Let's talk about <span className="gradient-hero-text">your project</span></>}
            subtitle="Tell us what you need and we'll get back to you with ideas and a clear quote — usually within a few hours."
          />
          <ul className="-mt-6 space-y-3">
            {[
              { i: Mail, t: "Email", v: "esystemlk@gmail.com", href: "mailto:esystemlk@gmail.com" },
              { i: Phone, t: "Phone", v: "+94 76 571 1396", href: "tel:+94765711396" },
              { i: Phone, t: "Phone", v: "+94 77 581 1396", href: "tel:+94775811396" },
              { i: MapPin, t: "Office", v: "No 618, 6th Floor, Jana Jaya City Mall, Rajagiriya", href: "https://maps.google.com/?q=Jana+Jaya+City+Mall+Rajagiriya" },
            ].map((c) => (
              <li key={c.v}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl p-3 -mx-3 hover:bg-[#f6f7fe] transition"
                >
                  <span className="icon-circle shrink-0"><c.i className="w-5 h-5" /></span>
                  <span>
                    <span className="block text-xs uppercase tracking-widest text-text-muted font-semibold">{c.t}</span>
                    <span className="block text-foreground font-semibold group-hover:text-neon transition">{c.v}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold text-sm text-white bg-[#25D366] hover:brightness-95 transition shadow-[0_10px_25px_-10px_rgba(37,211,102,0.7)]"
          >
            <WhatsAppIcon className="w-4 h-4" /> Chat with us on WhatsApp
          </a>
        </div>

        <FadeIn>
          <form
            onSubmit={sendEnquiry}
            className="relative rounded-3xl border border-border bg-white p-6 lg:p-10 shadow-[0_40px_80px_-40px_rgba(37,99,255,0.35)]"
          >
            <h3 className="font-display font-bold text-2xl text-foreground">Start your project</h3>
            <p className="mt-1 text-sm text-text-secondary">Free consultation · No obligation</p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-sm font-medium text-foreground">Full name *</span>
                <input name="name" required autoComplete="name" className={`${inputCls} mt-1.5`} placeholder="Your name" />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-foreground">Phone</span>
                <input name="phone" type="tel" autoComplete="tel" className={`${inputCls} mt-1.5`} placeholder="+94 7X XXX XXXX" />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-foreground">Email</span>
                <input name="email" type="email" autoComplete="email" className={`${inputCls} mt-1.5`} placeholder="you@company.com" />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-foreground">I need *</span>
                <select name="service" required defaultValue="" className={`${inputCls} mt-1.5`}>
                  <option value="" disabled>Choose a service</option>
                  <EnquiryServiceOptions />
                </select>
              </label>
            </div>
            <label className="block mt-4">
              <span className="text-sm font-medium text-foreground">Project details *</span>
              <textarea name="message" required rows={5} className={`${inputCls} mt-1.5 resize-y`} placeholder="Tell us about your business and what you'd like to build…" />
            </label>
            <button type="submit" className="group mt-6 w-full btn-primary rounded-xl px-6 py-4 font-semibold inline-flex items-center justify-center gap-2">
              Send enquiry <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <p className="mt-3 text-center text-xs text-text-muted">Opens WhatsApp with your message ready to send.</p>
          </form>
        </FadeIn>
      </div>
    </Section>
  );
}

/* ============ Floating WhatsApp button ============ */
export function WhatsAppFab() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a
      href={`https://wa.me/${WHATSAPP}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ESYSTEMLK on WhatsApp"
      className={`fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_15px_35px_-10px_rgba(37,211,102,0.8)] transition-all duration-500 hover:scale-110 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"}`}
    >
      <span aria-hidden className="absolute inset-0 rounded-full bg-[#25D366] ping-soft" />
      <WhatsAppIcon className="relative w-7 h-7" />
    </a>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`fill-current shrink-0 ${className ?? ""}`} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.116 1.522 5.847L0 24l6.338-1.501A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.007-1.372l-.36-.214-3.732.884.936-3.617-.235-.374A9.818 9.818 0 1112 21.818z" />
    </svg>
  );
}

/* ============ Footer ============ */
const FOOTER_LINKS = {
  Company: [
    { l: "Home", h: "/" },
    { l: "Services", h: "/services" },
    { l: "Portfolio", h: "/projects" },
    { l: "Pricing", h: "/#pricing" },
    { l: "Store", h: "/store" },
    { l: "Free tools", h: "/tools" },
    { l: "Contact", h: "/#contact" },
  ],
  Services: SERVICES.map((s) => ({ l: s.title, h: `/services/${s.slug}` })),
};

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0b1020] text-white">
      <div aria-hidden className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[300px] rounded-full bg-gradient-to-r from-[#2563ff]/30 to-[#7c5cff]/30 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] gap-12">
          <div>
            <a href="/" className="font-display font-black text-2xl tracking-[-0.04em] select-none">
              ESYSTEM<span className="bg-gradient-to-r from-[#60a5fa] to-[#a78bfa] bg-clip-text text-transparent">LK</span>
              <span className="ml-1 inline-block w-2 h-2 rounded-full align-middle mb-1 bg-gradient-to-br from-[#60a5fa] to-[#a78bfa]" />
            </a>
            <p className="mt-4 text-white/60 text-sm leading-relaxed max-w-xs">
              Websites, web apps and software for growing businesses — maintained for life. Based in Sri Lanka, serving clients worldwide.
            </p>
            <div className="flex gap-3 mt-6">
              {[
                { Icon: Facebook, href: "https://www.facebook.com/esystemlk/", label: "Facebook" },
                { Icon: Linkedin, href: "https://www.linkedin.com/in/vishwa-vidarshana-4ab102410/", label: "LinkedIn" },
                { Icon: Instagram, href: "https://www.instagram.com/esystemlk.dev/", label: "Instagram" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 hover:border-white/25 transition"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h2 className="font-display font-bold text-sm uppercase tracking-widest text-white/40 mb-5">{heading}</h2>
              <ul className="space-y-3 text-sm">
                {links.map((l) => (
                  <li key={l.l}>
                    <a href={l.h} className="text-white/70 hover:text-white transition">{l.l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-widest text-white/40 mb-5">Contact</h2>
            <ul className="space-y-3 text-sm text-white/70">
              <li><a href="mailto:esystemlk@gmail.com" className="flex items-start gap-2.5 hover:text-white transition"><Mail className="w-4 h-4 text-[#60a5fa] shrink-0 mt-0.5" />esystemlk@gmail.com</a></li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#60a5fa] shrink-0 mt-0.5" />
                <span className="flex flex-col">
                  <a href="tel:+94765711396" className="hover:text-white transition">+94 76 571 1396</a>
                  <a href="tel:+94775811396" className="hover:text-white transition">+94 77 581 1396</a>
                  <a href="tel:+94706711396" className="hover:text-white transition">+94 70 671 1396</a>
                </span>
              </li>
              <li className="flex items-start gap-2.5"><MapPin className="w-4 h-4 text-[#60a5fa] shrink-0 mt-0.5" />No 618, 6th Floor, Jana Jaya City Mall, Rajagiriya, Sri Lanka</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <div>© 2018–{new Date().getFullYear()} ESYSTEMLK. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="/privacy-policy" className="hover:text-white transition">Privacy</a>
            <a href="/terms" className="hover:text-white transition">Terms</a>
            <a href="/refund-policy" className="hover:text-white transition">Refunds</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
