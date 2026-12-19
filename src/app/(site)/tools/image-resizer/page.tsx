import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import ImageResizerPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Image Resizer Online",
  description:
    "Resize images to exact pixel dimensions online for free. Maintain aspect ratio or set custom size.",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/image-resizer",
});

export const metadata = pageMeta({
  title: "Free Image Resizer Online — Resize Images to Any Size | ESYSTEMLK Tools",
  description:
    "Resize images to exact pixel dimensions online for free. Maintain aspect ratio or set custom width and height. No upload — runs in your browser.",
  keywords:
    "image resizer online free, resize image online, change image size, resize photo online, image dimensions changer free",
  ogTitle: "Free Image Resizer — Resize to Any Size Online",
  url: "https://www.esystemlk.com/tools/image-resizer",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["image-resizer"].faq)]} />
      <ImageResizerPage />
    </>
  );
}
