import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import ImageCropperPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Online Image Cropper",
  description:
    "Crop images to any shape — rectangle or perfect circle. Free, no upload, works in browser.",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/image-cropper",
});

export const metadata = pageMeta({
  title: "Free Image Cropper Online — Crop & Round Crop | ESYSTEMLK Tools",
  description:
    "Free online image cropper — crop images to any size or create perfect circular crops. No upload, works in your browser. Download as PNG instantly.",
  keywords:
    "image cropper online free, crop image online, round image crop, circle crop image, crop photo online, free image crop tool",
  ogTitle: "Free Image Cropper — Crop & Circle Crop Online",
  url: "https://www.esystemlk.com/tools/image-cropper",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["image-cropper"].faq)]} />
      <ImageCropperPage />
    </>
  );
}
