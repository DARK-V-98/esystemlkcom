import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import TextDiffPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Text Diff Checker Online",
  description:
    "Compare two blocks of text and highlight what was added or removed. Free, runs in your browser.",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/text-diff",
});

export const metadata = pageMeta({
  title: "Free Text Diff Checker — Compare Two Texts Online | ESYSTEMLK Tools",
  description:
    "Compare two blocks of text and instantly highlight the differences — additions and deletions, word by word. Free online diff tool that runs entirely in your browser.",
  keywords:
    "text diff checker, compare text online, diff tool, text comparison, find differences between texts, online diff checker, compare two texts",
  ogTitle: "Free Text Diff Checker Online",
  url: "https://www.esystemlk.com/tools/text-diff",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["text-diff"].faq)]} />
      <TextDiffPage />
    </>
  );
}
