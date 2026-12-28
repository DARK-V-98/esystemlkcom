import { motion, useScroll, useSpring } from "framer-motion";
import { useState, useEffect, useRef, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Facebook,
  Instagram,
} from "lucide-react";
import { Section, SectionHeader, FadeIn } from "./Section";
import { SERVICES } from "@/data/services";
import { WHATSAPP } from "@/data/contact";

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
      <div className="bg-secondary px-3 py-2.5 flex items-center gap-2 border-b border-border shrink-0">
        <div className="flex gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="flex-1 bg-card rounded-md text-[11px] text-text-muted px-2 py-0.5 truncate border border-border">
          {displayUrl}
        </span>
      </div>

      {/* Preview area */}
      <div className="relative overflow-hidden bg-secondary aspect-[16/10]">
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
        <div className="absolute inset-0 bg-gradient-to-t from-[#060716]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-card/95 px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-lg translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          Visit site <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>

      <div className="px-5 py-4 flex items-center justify-between bg-card shrink-0">
        <span className="font-display font-bold text-foreground truncate">{name}</span>
        <ArrowUpRight className="w-4 h-4 text-text-muted shrink-0 transition-all group-hover:text-neon group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </a>
  );
}

/* ============ Process (scroll-driven timeline) ============ */
const STEPS = [
  { n: "01", t: "Discovery call", d: "Tell us what takes up too much of your day." },
  { n: "02", t: "Plan & proposal", d: "We’ll put the work, dates and price in writing." },
  { n: "03", t: "Design", d: "Review the screens and tell us what you’d change." },
  { n: "04", t: "Development", d: "Try the features as we build them." },
  { n: "05", t: "Testing", d: "We check the tasks your team will do every day." },
  { n: "06", t: "Launch & care", d: "We’ll help you go live and maintain the software for life." },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <Section id="process">
      <SectionHeader
        badge="How we work"
        title={
          <>
            From first call to launch,{" "}
            <span className="gradient-hero-text">in six clear steps</span>
          </>
        }
        subtitle="You always know what's happening, what's next and what it costs."
      />
      <div ref={ref} className="relative">
        {/* track + progress: horizontal on desktop, vertical on mobile */}
        <div
          aria-hidden
          className="hidden lg:block absolute top-6 left-[8.33%] right-[8.33%] h-0.5 bg-border rounded-full"
        >
          <motion.div
            style={{ scaleX: progress }}
            className="h-full origin-left rounded-full bg-gradient-to-r from-[#7138e6] to-[#47209a]"
          />
        </div>
        <div
          aria-hidden
          className="lg:hidden absolute top-2 bottom-2 left-6 w-0.5 bg-border rounded-full"
        >
          <motion.div
            style={{ scaleY: progress }}
            className="w-full h-full origin-top rounded-full bg-gradient-to-b from-[#7138e6] to-[#47209a]"
          />
        </div>

        <ol className="relative grid lg:grid-cols-6 gap-8 lg:gap-4">
          {STEPS.map((s, i) => (
            <FadeIn key={s.n} delay={i * 0.07}>
              <li className="flex lg:flex-col items-start lg:items-center gap-5 lg:gap-0 lg:text-center">
                <span className="relative z-10 w-12 h-12 shrink-0 rounded-full bg-card border-2 border-neon/30 text-neon font-display font-bold flex items-center justify-center shadow-[0_8px_20px_-8px_rgba(109,53,255,0.5)]">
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
        {[
          "No upfront consultation fee",
          "Flexible payment plans",
          "100% satisfaction guarantee",
        ].map((t) => (
          <span
            key={t}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-text-secondary"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            {t}
          </span>
        ))}
      </div>
    </Section>
  );
}

// Exported so the FAQPage JSON-LD in routes/index.tsx always matches what's on the page.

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
  ]
    .filter((line) => line !== null)
    .join("\n");
  window.open(
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,
    "_blank",
    "noopener,noreferrer",
  );
}

export function EnquiryServiceOptions() {
  return (
    <>
      {SERVICES.map((s) => (
        <option key={s.slug}>{s.title}</option>
      ))}
      <option>Something else</option>
    </>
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
    { l: "Pricing", h: "/pricing" },
    { l: "Store", h: "/store" },
    { l: "Free tools", h: "/tools" },
    { l: "MIRRA", h: "/mirra" },
    { l: "Contact", h: "/#contact" },
  ],
  Services: SERVICES.map((s) => ({ l: s.title, h: `/services/${s.slug}` })),
};

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0a0920] text-white">
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[300px] rounded-full bg-gradient-to-r from-[#7138e6]/30 to-[#47209a]/30 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] gap-12">
          <div>
            <a href="/" className="font-display font-black text-2xl tracking-[-0.04em] select-none">
              ESYSTEM
              <span className="bg-gradient-to-r from-[#aca1ff] to-[#a78bfa] bg-clip-text text-transparent">
                LK
              </span>
              <span className="ml-1 inline-block w-2 h-2 rounded-full align-middle mb-1 bg-gradient-to-br from-[#aca1ff] to-[#a78bfa]" />
            </a>
            <p className="mt-4 text-white/60 text-sm leading-relaxed max-w-xs">
              We build and maintain websites, apps, games and business software from Sri Lanka for clients around the world.
            </p>
            <div className="flex gap-3 mt-6">
              {[
                { Icon: Facebook, href: "https://www.facebook.com/esystemlk/", label: "Facebook" },
                {
                  Icon: Linkedin,
                  href: "https://www.linkedin.com/in/vishwa-vidarshana-4ab102410/",
                  label: "LinkedIn",
                },
                {
                  Icon: Instagram,
                  href: "https://www.instagram.com/esystemlk.dev/",
                  label: "Instagram",
                },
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
              <h2 className="font-display font-bold text-sm uppercase tracking-widest text-white/60 mb-5">
                {heading}
              </h2>
              <ul className="space-y-3 text-sm">
                {links.map((l) => (
                  <li key={l.l}>
                    <a href={l.h} className="text-white/70 hover:text-white transition">
                      {l.l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-widest text-white/60 mb-5">
              Contact
            </h2>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <a
                  href="mailto:info@esystemlk.com"
                  className="flex items-start gap-2.5 hover:text-white transition"
                >
                  <Mail className="w-4 h-4 text-[#aca1ff] shrink-0 mt-0.5" />
                  info@esystemlk.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#aca1ff] shrink-0 mt-0.5" />
                <span className="flex flex-col">
                  <a href="tel:+94765711396" className="hover:text-white transition">
                    +94 76 571 1396
                  </a>
                  <a href="tel:+94775811396" className="hover:text-white transition">
                    +94 77 581 1396
                  </a>
                  <a href="tel:+94706711396" className="hover:text-white transition">
                    +94 70 671 1396
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#aca1ff] shrink-0 mt-0.5" />
                No 618, 6th Floor, Jana Jaya City Mall, Rajagiriya, Sri Lanka
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <div>© 2018–{new Date().getFullYear()} ESYSTEMLK. All rights reserved.</div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <a href="/privacy-policy" className="hover:text-white transition">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-white transition">
              Terms & Conditions
            </a>
            <a href="/terms#delivery" className="hover:text-white transition">
              Delivery
            </a>
            <a href="/refund-policy" className="hover:text-white transition">
              Refunds & Cancellation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
