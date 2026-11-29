import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, ChevronRight, Minus, Plus } from "lucide-react";
import { Navbar } from "@/components/home/Navbar";
import { Footer, Process, WhatsAppFab } from "@/components/home/Sections";
import { EstimateBand } from "@/components/home/Detail";
import { Section, SectionHeader, FadeIn, Magnetic } from "@/components/home/Section";
import { SERVICES } from "@/data/services";
import { SERVICE_DETAILS } from "@/data/serviceDetails";

const SITE = "https://www.esystemlk.com";
const ORG_ID = `${SITE}/#organization`;

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    if (!SERVICE_DETAILS[params.slug] || !SERVICES.some((s) => s.slug === params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const slug = loaderData?.slug;
    const s = SERVICES.find((x) => x.slug === slug);
    const d = slug ? SERVICE_DETAILS[slug] : undefined;
    if (!s || !d) return {};
    const url = `${SITE}/services/${s.slug}`;
    const ld = [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: d.h1,
        serviceType: s.title,
        description: d.metaDescription,
        url,
        provider: { "@id": ORG_ID },
        areaServed: [{ "@type": "Country", name: "Sri Lanka" }, "Worldwide"],
        ...(d.priceFrom && {
          offers: {
            "@type": "Offer",
            priceCurrency: "LKR",
            price: d.priceFrom.lkr,
            description: `Starting price — ${d.priceFrom.label}`,
          },
        }),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
          { "@type": "ListItem", position: 3, name: s.title, item: url },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: d.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ];
    return {
      meta: [
        { title: d.seoTitle },
        { name: "description", content: d.metaDescription },
        { property: "og:title", content: d.seoTitle },
        { property: "og:description", content: d.metaDescription },
        { property: "og:url", content: url },
        { property: "og:image", content: `${SITE}/og-image.png` },
        { name: "twitter:title", content: d.seoTitle },
        { name: "twitter:description", content: d.metaDescription },
        { name: "twitter:image", content: `${SITE}/og-image.png` },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: ld.map((x) => ({ type: "application/ld+json", children: JSON.stringify(x) })),
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const { slug } = Route.useLoaderData();
  const s = SERVICES.find((x) => x.slug === slug)!;
  const d = SERVICE_DETAILS[slug];
  const related = d.related.map((r) => SERVICES.find((x) => x.slug === r)).filter((x) => x !== undefined);

  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main className="pt-16">
        {/* ── Header ── */}
        <section className="relative isolate overflow-hidden border-b border-border">
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-b from-[#f5f7ff] to-white" />
            <div className="absolute inset-0 hero-grid" />
            <div className="mesh-blob animate-blob w-[460px] h-[460px] -top-40 -right-32 bg-[#a5b4fc] !opacity-40" />
            <div className="mesh-blob animate-blob w-[380px] h-[380px] -top-32 -left-32 bg-[#7dd3fc] !opacity-35" style={{ animationDelay: "-6s" }} />
          </div>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-24 grid lg:grid-cols-[1.3fr_1fr] gap-12 items-center">
            <div>
              <nav aria-label="Breadcrumb" className="rise text-sm text-text-muted">
                <ol className="flex flex-wrap items-center gap-1.5">
                  <li><a href="/" className="hover:text-foreground transition">Home</a></li>
                  <li aria-hidden><ChevronRight className="w-3.5 h-3.5" /></li>
                  <li><a href="/services" className="hover:text-foreground transition">Services</a></li>
                  <li aria-hidden><ChevronRight className="w-3.5 h-3.5" /></li>
                  <li aria-current="page" className="text-foreground font-medium">{s.title}</li>
                </ol>
              </nav>
              <h1 className="rise-soft mt-6 font-display font-extrabold text-[clamp(2.2rem,5vw,3.75rem)] leading-[1.05] tracking-[-0.03em] [text-wrap:balance]">
                {d.h1}
              </h1>
              {d.intro.map((p, i) => (
                <p key={i} className="rise mt-5 text-lg text-text-secondary leading-relaxed max-w-2xl" style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
                  {p}
                </p>
              ))}
              <div className="rise mt-9 flex flex-col sm:flex-row gap-4" style={{ animationDelay: "0.3s" }}>
                <Magnetic>
                  <a href="#estimate" className="group btn-primary inline-flex items-center gap-2 rounded-xl px-7 py-4 font-semibold">
                    Get a free estimate <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </a>
                </Magnetic>
                <a href="/projects" className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 font-semibold border border-border bg-white hover:border-neon/40 transition">
                  See our work
                </a>
              </div>
            </div>

            <div className="rise card-neon rounded-3xl p-7 lg:p-8" style={{ animationDelay: "0.2s" }}>
              <span className="icon-circle !w-14 !h-14"><s.icon className="w-6 h-6" /></span>
              {d.priceFrom ? (
                <>
                  <div className="mt-6 text-sm text-text-muted">Starting from</div>
                  <div className="font-display font-extrabold text-4xl tracking-tight">Rs {d.priceFrom.lkr.toLocaleString()}</div>
                  <div className="text-sm text-text-muted">≈ ${d.priceFrom.usd} · {d.priceFrom.label}</div>
                </>
              ) : (
                <>
                  <div className="mt-6 font-display font-bold text-2xl">Custom quote</div>
                  <div className="text-sm text-text-muted">Priced to your exact requirements</div>
                </>
              )}
              <ul className="mt-6 pt-6 border-t border-border space-y-2.5">
                {["Free consultation", "Fixed quote before we start", "Lifetime free maintenance", "24/7 support"].map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-sm"><Check className="w-4 h-4 text-emerald-500" />{t}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {s.tech.map((t) => (
                  <span key={t} className="text-[11px] px-2.5 py-1 rounded-md bg-[#f4f6ff] text-text-secondary font-semibold">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── What's included ── */}
        <Section>
          <SectionHeader badge="What's included" title={<>Everything you need, <span className="gradient-hero-text">done properly</span></>} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {d.includes.map((inc, i) => (
              <FadeIn key={inc.title} delay={(i % 3) * 0.06} className="h-full">
                <div className="card-neon rounded-2xl p-6 h-full">
                  <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#2563ff] to-[#7c5cff] text-white font-display font-bold text-sm flex items-center justify-center">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-4 font-display font-bold text-lg">{inc.title}</h2>
                  <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">{inc.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Section>

        {/* ── Ideal for ── */}
        <Section alt>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <SectionHeader
              center={false}
              badge="Who it's for"
              title={<>A great fit for <span className="gradient-hero-text">businesses like yours</span></>}
              subtitle="Not sure if it's right for you? Tell us about your business and we'll give you an honest recommendation."
            />
            <ul className="grid sm:grid-cols-2 gap-4">
              {d.idealFor.map((t, i) => (
                <FadeIn key={t} delay={i * 0.06}>
                  <li className="flex items-start gap-3 rounded-2xl border border-border bg-white p-5">
                    <Check className="w-5 h-5 mt-0.5 text-neon shrink-0" />
                    <span className="font-medium">{t}</span>
                  </li>
                </FadeIn>
              ))}
            </ul>
          </div>
        </Section>

        <Process />

        {/* ── FAQ ── */}
        <Section alt>
          <SectionHeader badge="FAQ" title={<>{s.title}: <span className="gradient-hero-text">your questions</span></>} />
          <ServiceFaq faqs={d.faqs} />
        </Section>

        {/* ── Related ── */}
        <Section>
          <SectionHeader badge="Related services" title={<>Often combined <span className="gradient-hero-text">with this</span></>} />
          <div className="grid sm:grid-cols-3 gap-5">
            {related.map((r) => (
              <a key={r.slug} href={`/services/${r.slug}`} className="card-neon group rounded-2xl p-6 flex flex-col">
                <span className="icon-circle"><r.icon className="w-5 h-5" /></span>
                <h2 className="mt-4 font-display font-bold text-lg">{r.title}</h2>
                <p className="mt-1.5 text-sm text-text-secondary">{r.summary}</p>
                <span className="mt-auto pt-5 inline-flex items-center gap-1 text-sm font-semibold text-neon">
                  Learn more <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            ))}
          </div>
        </Section>

        <EstimateBand />
        <div className="h-20" />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}

function ServiceFaq({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`rounded-2xl border bg-white transition ${isOpen ? "border-neon/30 shadow-[0_20px_40px_-25px_rgba(37,99,255,0.45)]" : "border-border"}`}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              aria-controls={`svc-faq-${i}`}
              className="w-full flex items-center justify-between gap-4 p-5 lg:p-6 text-left"
            >
              <h3 className="font-display font-semibold">{f.q}</h3>
              <span className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition ${isOpen ? "bg-gradient-to-br from-[#2563ff] to-[#7c5cff] text-white" : "bg-[#f4f6ff] text-neon"}`}>
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            <motion.div
              id={`svc-faq-${i}`}
              initial={false}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <p className="px-5 lg:px-6 pb-6 text-text-secondary leading-relaxed">{f.a}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
