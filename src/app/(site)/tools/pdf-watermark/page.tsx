import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import PdfWatermarkPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free PDF Watermark Tool Online",
  description: "Add a custom text watermark to any PDF file online for free. No upload to server.",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/pdf-watermark",
});

export const metadata = pageMeta({
  title: "Free PDF Watermark Tool Online — Add Watermark to PDF | ESYSTEMLK Tools",
  description:
    "Add a custom text watermark to any PDF online for free. Set text, opacity, angle and colour. No upload to server — runs entirely in your browser.",
  keywords:
    "pdf watermark online free, add watermark to pdf, pdf watermarker free, watermark pdf browser, add text to pdf free",
  ogTitle: "Free PDF Watermark Tool — Add Watermark Online",
  url: "https://www.esystemlk.com/tools/pdf-watermark",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["pdf-watermark"].faq)]} />
      <PdfWatermarkPage />
    </>
  );
}
