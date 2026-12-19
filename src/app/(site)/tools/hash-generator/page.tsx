import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import HashGeneratorPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Hash Generator Online — MD5 SHA-256 SHA-512",
  description:
    "Generate MD5, SHA-1, SHA-256 and SHA-512 hashes from text or files. Free, runs in browser.",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/hash-generator",
});

export const metadata = pageMeta({
  title: "Free Hash Generator — SHA-256, SHA-512, MD5 Online | ESYSTEMLK Tools",
  description:
    "Generate SHA-256, SHA-512, SHA-1 cryptographic hashes from text or any file. Free online hash generator — runs entirely in your browser.",
  keywords:
    "hash generator online free, sha256 generator, sha512 generator, md5 hash generator, file hash checker, sha1 generator online, checksum generator",
  ogTitle: "Free Hash Generator — SHA-256 SHA-512 Online",
  url: "https://www.esystemlk.com/tools/hash-generator",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["hash-generator"].faq)]} />
      <HashGeneratorPage />
    </>
  );
}
