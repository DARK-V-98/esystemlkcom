import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/home/Navbar";
import { Footer, Process, WhatsAppFab } from "@/components/home/Sections";
import { ServicesDetailed, EstimateBand, Industries } from "@/components/home/Detail";
import { SERVICES } from "@/data/services";

const SITE = "https://www.esystemlk.com";
const TITLE = "Software & Web Development Services in Sri Lanka | ESYSTEMLK";
const DESCRIPTION =
  "Websites, e-commerce, web apps, custom software, mobile apps, WhatsApp automation, branding, hosting and SEO — built and maintained by ESYSTEMLK in Sri Lanka.";

const LD = JSON.stringify([
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "ESYSTEMLK Services",
    itemListElement: SERVICES.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.title,
      url: `${SITE}/services/${s.slug}`,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
    ],
  },
]);

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE}/services` },
      { property: "og:image", content: `${SITE}/og-image.png` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/services` }],
    scripts: [{ type: "application/ld+json", children: LD }],
  }),
  component: ServicesIndex,
});

function ServicesIndex() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main className="pt-16">
        <h1 className="sr-only">Software and web development services in Sri Lanka</h1>
        <ServicesDetailed />
        <EstimateBand />
        <Industries />
        <Process />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
