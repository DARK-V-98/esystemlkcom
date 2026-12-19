import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import ContrastCheckerPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Color Contrast Checker (WCAG)",
  description:
    "Check color contrast ratio against WCAG AA and AAA for accessible text. Free, in your browser.",
  applicationCategory: "DesignApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/contrast-checker",
});

export const metadata = pageMeta({
  title: "Free Color Contrast Checker — WCAG AA & AAA | ESYSTEMLK Tools",
  description:
    "Check the contrast ratio between text and background colors against WCAG AA and AAA accessibility standards. Free online contrast checker that runs in your browser.",
  keywords:
    "color contrast checker, wcag contrast checker, accessibility contrast, contrast ratio calculator, aa aaa contrast, text readability checker",
  ogTitle: "Free Color Contrast Checker (WCAG)",
  url: "https://www.esystemlk.com/tools/contrast-checker",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["contrast-checker"].faq)]} />
      <ContrastCheckerPage />
    </>
  );
}
