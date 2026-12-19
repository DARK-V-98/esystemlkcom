import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import AgeCalculatorPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Age Calculator Online",
  description:
    "Calculate exact age in years, months and days from a date of birth. Free, runs in your browser.",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/age-calculator",
});

export const metadata = pageMeta({
  title: "Free Age Calculator — Exact Age in Years, Months, Days | ESYSTEMLK Tools",
  description:
    "Calculate exact age in years, months and days from any date of birth, plus total days lived. Free online age calculator that runs entirely in your browser.",
  keywords:
    "age calculator, calculate age, age in years months days, date of birth calculator, exact age calculator, how old am i, age difference calculator",
  ogTitle: "Free Age Calculator Online",
  url: "https://www.esystemlk.com/tools/age-calculator",
});

// Shows the current time, so it cannot be cached.
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["age-calculator"].faq)]} />
      <AgeCalculatorPage />
    </>
  );
}
