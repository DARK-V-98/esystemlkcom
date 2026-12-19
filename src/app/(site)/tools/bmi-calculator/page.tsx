import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import BmiCalculatorPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free BMI Calculator Online",
  description:
    "Calculate your Body Mass Index (BMI) in metric or imperial units. Free, runs in your browser.",
  applicationCategory: "HealthApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/bmi-calculator",
});

export const metadata = pageMeta({
  title: "Free BMI Calculator — Body Mass Index (Metric & Imperial) | ESYSTEMLK Tools",
  description:
    "Calculate your Body Mass Index (BMI) from your height and weight in metric or imperial units, and see your category. Free online BMI calculator, runs in your browser.",
  keywords:
    "bmi calculator, body mass index calculator, calculate bmi, bmi metric imperial, healthy weight calculator, bmi chart, bmi categories",
  ogTitle: "Free BMI Calculator Online",
  url: "https://www.esystemlk.com/tools/bmi-calculator",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["bmi-calculator"].faq)]} />
      <BmiCalculatorPage />
    </>
  );
}
