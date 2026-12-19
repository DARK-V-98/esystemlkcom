import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import UrlEncoderPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free URL Encoder & Decoder Online",
  description:
    "Encode or decode URLs and query-string values instantly in your browser. Free, no upload.",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/url-encoder",
});

export const metadata = pageMeta({
  title: "Free URL Encoder & Decoder Online | ESYSTEMLK Tools",
  description:
    "Encode or decode URLs and query-string values online for free. Percent-encode special characters or decode them back — runs entirely in your browser, nothing uploaded.",
  keywords:
    "url encoder decoder online, url encode, url decode, percent encoding, encodeuricomponent online, query string encoder, escape url",
  ogTitle: "Free URL Encoder & Decoder Online",
  url: "https://www.esystemlk.com/tools/url-encoder",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["url-encoder"].faq)]} />
      <UrlEncoderPage />
    </>
  );
}
