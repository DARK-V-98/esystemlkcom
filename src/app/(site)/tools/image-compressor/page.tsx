import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import ImageCompressorPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Image Compressor Online",
  description:
    "Compress and reduce image file size online for free. No upload needed — runs in your browser.",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/image-compressor",
});

export const metadata = pageMeta({
  title: "Free Image Compressor Online — Reduce Image Size | ESYSTEMLK Tools",
  description:
    "Compress and reduce image file size online for free. Adjust quality slider, preview before downloading. Works in browser — your images are never uploaded.",
  keywords:
    "image compressor online free, reduce image size, compress photo online, image size reducer, jpg compressor, png compressor free",
  ogTitle: "Free Image Compressor — Reduce File Size Online",
  url: "https://www.esystemlk.com/tools/image-compressor",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["image-compressor"].faq)]} />
      <ImageCompressorPage />
    </>
  );
}
