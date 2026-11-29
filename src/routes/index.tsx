import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/home/Navbar";
import { Hero } from "@/components/home/Hero";
import {
  CentralSystem, Ebot, Process, FreeTools,
  Pricing, WhyChoose, FAQ, FAQS,
  OfferBanner, Contact, Footer, WhatsAppFab,
} from "@/components/home/Sections";
import {
  ServicesDetailed, EstimateBand, CaseStudies, Industries, TechTabs, Trust,
} from "@/components/home/Detail";
import { SERVICES } from "@/data/services";

const LD_FAQ = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": FAQS.map((f) => ({
    "@type": "Question",
    "name": f.q,
    "acceptedAnswer": { "@type": "Answer", "text": f.a },
  })),
});

const LD_SERVICES = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "ESYSTEMLK Services",
  "itemListElement": SERVICES.map((s, i) => ({
    "@type": "ListItem",
    "position": i + 1,
    "name": s.title,
    "description": s.summary,
    "url": `https://www.esystemlk.com/services/${s.slug}`,
  })),
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ESYSTEMLK — Custom Software, Web Apps & Websites in Sri Lanka" },
      { name: "description", content: "ESYSTEMLK builds custom websites, web apps and software systems for businesses in Sri Lanka. Lifetime free maintenance, 24/7 support, based in Rajagiriya. Over 25 clients, 260+ projects delivered since 2018." },
      { property: "og:title", content: "ESYSTEMLK — Custom Software, Web Apps & Websites in Sri Lanka" },
      { property: "og:description", content: "We build real software for real businesses. Custom websites, web apps & software systems — maintained for free, for life. Based in Sri Lanka." },
      { property: "og:url", content: "https://www.esystemlk.com/" },
      { property: "og:image", content: "https://www.esystemlk.com/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "ESYSTEMLK — Software & Web Development Sri Lanka" },
      { name: "twitter:title", content: "ESYSTEMLK — Custom Software, Web Apps & Websites in Sri Lanka" },
      { name: "twitter:description", content: "We build real software for real businesses. Lifetime free maintenance. Based in Sri Lanka." },
      { name: "twitter:image", content: "https://www.esystemlk.com/og-image.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.esystemlk.com/" },
    ],
    scripts: [
      { type: "application/ld+json", children: LD_FAQ },
      { type: "application/ld+json", children: LD_SERVICES },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <ServicesDetailed />
        <EstimateBand />
        <CaseStudies />
        <Industries />
        <CentralSystem />
        <Ebot />
        <TechTabs />
        <Process />
        <WhyChoose />
        <Trust />
        <Pricing />
        <FreeTools />
        <FAQ />
        <OfferBanner />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
