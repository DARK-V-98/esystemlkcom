import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import JsonFormatterPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free JSON Formatter & Validator Online",
  description:
    "Format, beautify, minify and validate JSON instantly in your browser. Free, no upload.",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/json-formatter",
});

export const metadata = pageMeta({
  title: "Free JSON Formatter, Validator & Beautifier Online | ESYSTEMLK Tools",
  description:
    "Format, beautify, minify and validate JSON online for free. Instantly pretty-print messy JSON or find syntax errors — runs entirely in your browser, nothing uploaded.",
  keywords:
    "json formatter online, json validator, json beautifier, format json, minify json, json pretty print, validate json online, json lint",
  ogTitle: "Free JSON Formatter & Validator Online",
  url: "https://www.esystemlk.com/tools/json-formatter",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["json-formatter"].faq)]} />
      <JsonFormatterPage />
    </>
  );
}
