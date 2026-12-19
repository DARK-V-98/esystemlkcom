import { JsonLd, pageMeta } from "@/lib/seo";
import { TOOLS } from "@/data/tools";
import ToolsIndex from "./client";

const LD_TOOLS = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Free Online Tools by ESYSTEMLK",
  description: "Free browser-based tools for images, PDFs, security, and productivity.",
  url: "https://www.esystemlk.com/tools",
  itemListElement: TOOLS.map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.title,
    url: `https://www.esystemlk.com/tools/${t.slug}`,
  })),
});

export const metadata = pageMeta({
  title: "Free Online Tools — ESYSTEMLK | Image, PDF & Security Tools",
  description:
    "Free browser-based tools by ESYSTEMLK: crop images, compress images, add PDF watermarks, encrypt files, generate QR codes, passwords and more. No upload, 100% private.",
  keywords:
    "free online tools, image cropper online, image compressor, PDF watermark, file encryptor, QR code generator, password generator, base64 encoder, word counter, hash generator, free tools Sri Lanka",
  ogTitle: "Free Online Tools — ESYSTEMLK",
  ogDescription:
    "Free browser-based tools for images, PDFs, security & productivity. No signup, no upload limits, 100% private.",
  url: "https://www.esystemlk.com/tools",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD_TOOLS]} />
      <ToolsIndex />
    </>
  );
}
