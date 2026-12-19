import type { Metadata } from "next";
import { SERVICES } from "@/data/services";

export const SITE = "https://www.esystemlk.com";

type PageMeta = {
  title: string;
  description?: string;
  keywords?: string;
  url?: string;
  robots?: string;
  ogTitle?: string;
  ogDescription?: string;
  image?: string;
  twitterDescription?: string;
};

export function pageMeta(m: PageMeta): Metadata {
  return {
    title: m.title,
    description: m.description,
    keywords: m.keywords,
    authors: [{ name: "ESYSTEMLK" }],
    robots: m.robots ?? {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
    alternates: m.url ? { canonical: m.url } : undefined,
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "ESYSTEMLK",
      title: m.ogTitle,
      description: m.ogDescription,
      url: m.url,
      images: m.image,
    },
    twitter: {
      card: "summary_large_image",
      site: "@esystemlk",
      title: m.ogTitle,
      description: m.twitterDescription ?? m.ogDescription,
      images: m.image,
    },
    icons: {
      icon: [
        { url: "/favicon.ico", type: "image/x-icon" },
        { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
        { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      ],
      apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
    },
    other: { "geo.region": "LK", "geo.placename": "Rajagiriya, Sri Lanka", language: "English" },
  };
}

export const LD_ORGANIZATION = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.esystemlk.com/#organization",
  name: "ESYSTEMLK",
  url: "https://www.esystemlk.com",
  logo: "https://www.esystemlk.com/logo.png",
  image: "https://www.esystemlk.com/og-image.png",
  telephone: "+94-76-571-1396",
  priceRange: "Rs 5,000 – Rs 350,000",
  sameAs: ["https://www.facebook.com/esystemlk/", "https://www.instagram.com/esystemlk.dev/"],
  description:
    "Sri Lanka's custom software, web app and website development company. Lifetime free maintenance, 24/7 support, based in Rajagiriya.",
  foundingDate: "2018",
  address: {
    "@type": "PostalAddress",
    streetAddress: "No 618, 6th Floor, Jana Jaya City Mall",
    addressLocality: "Rajagiriya",
    addressRegion: "Western Province",
    addressCountry: "LK",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+94-76-571-1396",
      contactType: "customer service",
      availableLanguage: ["English", "Sinhala"],
    },
    { "@type": "ContactPoint", telephone: "+94-77-581-1396", contactType: "customer service" },
  ],
  email: "info@esystemlk.com",
  areaServed: ["Sri Lanka", "Global"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Software & Web Development Services",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        url: `https://www.esystemlk.com/services/${s.slug}`,
      },
    })),
  },
});

export const LD_WEBSITE = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ESYSTEMLK",
  url: "https://www.esystemlk.com",
  publisher: { "@id": "https://www.esystemlk.com/#organization" },
});

/** Renders JSON-LD strings; "<" is escaped so text can never close the script tag. */
export function JsonLd({ data }: { data: string[] }) {
  return data.map((json, i) => (
    <script
      key={i}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  ));
}
