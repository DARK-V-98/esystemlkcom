import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import LoanCalculatorPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Loan / EMI Calculator Online",
  description:
    "Calculate monthly loan repayment (EMI), total interest and total cost. Free, runs in your browser.",
  applicationCategory: "FinanceApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/loan-calculator",
});

export const metadata = pageMeta({
  title: "Free Loan & EMI Calculator — Monthly Repayment | ESYSTEMLK Tools",
  description:
    "Calculate your monthly loan repayment (EMI), total interest and total cost from the amount, interest rate and term. Free online loan calculator that runs in your browser.",
  keywords:
    "loan calculator, emi calculator, monthly repayment calculator, mortgage calculator, interest calculator, car loan calculator, personal loan calculator",
  ogTitle: "Free Loan / EMI Calculator Online",
  url: "https://www.esystemlk.com/tools/loan-calculator",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["loan-calculator"].faq)]} />
      <LoanCalculatorPage />
    </>
  );
}
