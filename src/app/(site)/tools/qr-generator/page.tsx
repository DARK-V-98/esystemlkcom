import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import QrGeneratorPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free QR Code Generator Online",
  description:
    "Generate QR codes for URLs, text, emails, or phone numbers instantly. Free, no signup.",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/qr-generator",
});

export const metadata = pageMeta({
  title: "Free QR Code Generator Online — Create QR Codes Instantly | ESYSTEMLK Tools",
  description:
    "Generate QR codes for URLs, text, emails, phone numbers and more. Free online QR code maker — no signup, no watermark, instant download as PNG.",
  keywords:
    "qr code generator free, create qr code online, qr code maker, free qr generator, generate qr code for url, qr code creator no signup",
  ogTitle: "Free QR Code Generator — No Signup, Instant Download",
  url: "https://www.esystemlk.com/tools/qr-generator",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["qr-generator"].faq)]} />
      <QrGeneratorPage />
    </>
  );
}
