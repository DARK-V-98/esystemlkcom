import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import FileEncryptPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free File Encryptor & Decryptor Online",
  description:
    "Encrypt or decrypt any file with AES-256 using a password. Runs 100% in your browser — files are never uploaded.",
  applicationCategory: "SecurityApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/file-encrypt",
});

export const metadata = pageMeta({
  title: "Free File Encryptor & Decryptor Online — AES-256 | ESYSTEMLK Tools",
  description:
    "Encrypt or decrypt any file with AES-256-GCM encryption using a password. 100% browser-based — your files are never uploaded to any server. Free.",
  keywords:
    "file encryptor online free, file decryptor online, AES encryption online, encrypt file with password, secure file encryption browser, decrypt file online free",
  ogTitle: "Free File Encryptor & Decryptor — AES-256 Online",
  url: "https://www.esystemlk.com/tools/file-encrypt",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["file-encrypt"].faq)]} />
      <FileEncryptPage />
    </>
  );
}
