import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import UuidGeneratorPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free UUID Generator Online (v4)",
  description:
    "Generate one or many random version 4 UUIDs instantly in your browser. Free, no upload.",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/uuid-generator",
});

export const metadata = pageMeta({
  title: "Free UUID Generator Online — v4 GUID | ESYSTEMLK Tools",
  description:
    "Generate random version 4 UUIDs (GUIDs) online for free. Create one or many unique identifiers instantly — runs entirely in your browser, nothing uploaded.",
  keywords:
    "uuid generator online, guid generator, uuid v4 generator, generate uuid, random uuid, unique id generator, bulk uuid generator",
  ogTitle: "Free UUID Generator Online — v4 GUID",
  url: "https://www.esystemlk.com/tools/uuid-generator",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["uuid-generator"].faq)]} />
      <UuidGeneratorPage />
    </>
  );
}
