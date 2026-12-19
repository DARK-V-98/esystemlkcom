import { notFound } from "next/navigation";
import { SERVICES } from "@/data/services";
import { SERVICE_DETAILS } from "@/data/serviceDetails";
import { JsonLd, SITE, pageMeta } from "@/lib/seo";
import ServicePage from "./client";

const ORG_ID = `${SITE}/#organization`;

export const generateStaticParams = () =>
  SERVICES.filter((s) => SERVICE_DETAILS[s.slug]).map((s) => ({ slug: s.slug }));

async function load(params: PageProps<"/services/[slug]">["params"]) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  const d = SERVICE_DETAILS[slug];
  if (!s || !d) notFound();
  return { s, d, url: `${SITE}/services/${slug}` };
}

function structuredData({ s, d, url }: Awaited<ReturnType<typeof load>>) {
  return [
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
      mainEntity: d.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { d, url } = await load(params);
  return pageMeta({
    title: d.seoTitle,
    description: d.metaDescription,
    ogTitle: d.seoTitle,
    ogDescription: d.metaDescription,
    image: `${SITE}/og-image.png`,
    url,
  });
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const data = await load(params);
  return (
    <>
      <JsonLd data={structuredData(data).map((x) => JSON.stringify(x))} />
      <ServicePage slug={data.s.slug} />
    </>
  );
}
