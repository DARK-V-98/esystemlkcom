import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import LoremIpsumPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Lorem Ipsum Generator Online",
  description:
    "Generate Lorem Ipsum placeholder text by paragraphs, sentences or words. Free, in browser.",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/lorem-ipsum",
});

export const metadata = pageMeta({
  title: "Free Lorem Ipsum Generator — Placeholder Text | ESYSTEMLK Tools",
  description:
    "Generate Lorem Ipsum placeholder text by paragraphs, sentences or words for your designs and mockups. Free online dummy text generator — runs in your browser.",
  keywords:
    "lorem ipsum generator, placeholder text generator, dummy text generator, lipsum, filler text, lorem ipsum paragraphs, generate lorem ipsum",
  ogTitle: "Free Lorem Ipsum Generator Online",
  url: "https://www.esystemlk.com/tools/lorem-ipsum",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["lorem-ipsum"].faq)]} />
      <LoremIpsumPage />
    </>
  );
}
