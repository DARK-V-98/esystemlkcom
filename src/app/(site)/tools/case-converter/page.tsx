import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import CaseConverterPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Text Case Converter Online",
  description:
    "Convert text to UPPERCASE, lowercase, Title Case, camelCase, snake_case and more. Free, in browser.",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/case-converter",
});

export const metadata = pageMeta({
  title: "Free Case Converter — UPPERCASE, lowercase, Title Case | ESYSTEMLK Tools",
  description:
    "Convert text between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case and kebab-case online for free. Runs entirely in your browser.",
  keywords:
    "case converter online, uppercase lowercase converter, title case converter, camelcase converter, snake case, sentence case tool, change text case",
  ogTitle: "Free Text Case Converter Online",
  url: "https://www.esystemlk.com/tools/case-converter",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["case-converter"].faq)]} />
      <CaseConverterPage />
    </>
  );
}
