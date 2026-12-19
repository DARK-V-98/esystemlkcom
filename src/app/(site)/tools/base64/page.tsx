import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import Base64Page from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Base64 Encoder & Decoder Online",
  description: "Encode or decode Base64 text and files instantly in your browser. Free, no upload.",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/base64",
});

export const metadata = pageMeta({
  title: "Free Base64 Encoder & Decoder Online | ESYSTEMLK Tools",
  description:
    "Encode text or files to Base64 and decode Base64 back to text or files. Free online Base64 tool — works entirely in your browser.",
  keywords:
    "base64 encoder decoder online, base64 encode text, base64 decode free, base64 converter online, encode decode base64, base64 to text",
  ogTitle: "Free Base64 Encoder & Decoder Online",
  url: "https://www.esystemlk.com/tools/base64",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES.base64.faq)]} />
      <Base64Page />
    </>
  );
}
