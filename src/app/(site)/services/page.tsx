import { JsonLd, pageMeta } from "@/lib/seo";
import { SERVICES } from "@/data/services";
import ServicesIndex from "./client";

const SITE = "https://www.esystemlk.com";

const TITLE = "Software & Web Development Services in Sri Lanka | ESYSTEMLK";

const DESCRIPTION =
  "Websites, e-commerce, web apps, custom software, mobile apps, games, WhatsApp automation, branding, hosting and SEO — built and maintained by ESYSTEMLK in Sri Lanka.";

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

export const metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  ogTitle: TITLE,
  ogDescription: DESCRIPTION,
  image: `${SITE}/og-image.png`,
  url: `${SITE}/services`,
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD]} />
      <ServicesIndex />
    </>
  );
}
