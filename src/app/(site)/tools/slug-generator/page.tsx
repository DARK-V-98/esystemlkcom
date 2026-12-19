import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import SlugGeneratorPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free URL Slug Generator Online",
  description:
    "Turn any title into a clean, SEO-friendly URL slug instantly. Free, runs in your browser.",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/slug-generator",
});

export const metadata = pageMeta({
  title: "Free URL Slug Generator — SEO-Friendly Slugs | ESYSTEMLK Tools",
  description:
    "Convert any title or phrase into a clean, SEO-friendly URL slug. Handles accents, spaces and special characters — free and runs entirely in your browser.",
  keywords:
    "slug generator, url slug generator, seo slug tool, permalink generator, url friendly text, convert title to slug, make url slug",
  ogTitle: "Free URL Slug Generator Online",
  url: "https://www.esystemlk.com/tools/slug-generator",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["slug-generator"].faq)]} />
      <SlugGeneratorPage />
    </>
  );
}
