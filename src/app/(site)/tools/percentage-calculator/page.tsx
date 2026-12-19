import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import PercentageCalculatorPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Percentage Calculator Online",
  description:
    "Calculate percentages, percentage of a number and percentage change instantly. Free, in browser.",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/percentage-calculator",
});

export const metadata = pageMeta({
  title: "Free Percentage Calculator Online — Percent Of, Change | ESYSTEMLK Tools",
  description:
    "Calculate a percentage of a number, what percent one number is of another, and percentage increase or decrease. Free online percentage calculator, runs in your browser.",
  keywords:
    "percentage calculator, percent calculator, percentage of a number, percentage change calculator, percentage increase decrease, calculate percent online",
  ogTitle: "Free Percentage Calculator Online",
  url: "https://www.esystemlk.com/tools/percentage-calculator",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["percentage-calculator"].faq)]} />
      <PercentageCalculatorPage />
    </>
  );
}
