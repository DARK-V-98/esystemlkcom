import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import GradientGeneratorPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free CSS Gradient Generator Online",
  description:
    "Design CSS linear gradients visually and copy the ready-to-use CSS. Free, runs in your browser.",
  applicationCategory: "DesignApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/gradient-generator",
});

export const metadata = pageMeta({
  title: "Free CSS Gradient Generator — Linear Gradient Maker | ESYSTEMLK Tools",
  description:
    "Design CSS linear gradients visually with a live preview and copy the ready-to-use CSS. Free online gradient generator that runs entirely in your browser.",
  keywords:
    "css gradient generator, linear gradient maker, gradient background css, gradient tool online, css background generator, ui gradient",
  ogTitle: "Free CSS Gradient Generator Online",
  url: "https://www.esystemlk.com/tools/gradient-generator",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["gradient-generator"].faq)]} />
      <GradientGeneratorPage />
    </>
  );
}
