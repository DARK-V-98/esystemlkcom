import { JsonLd, SITE, pageMeta } from "@/lib/seo";
import { VERSION } from "@/data/kinotill";
import KinotillPage from "./client";

const TITLE = "Kinotill: Free Billing Software for Small Shops | ESYSTEMLK";
const DESCRIPTION =
  "Free billing app for small shops, for Windows 10 and 11. Barcodes, items by weight, customer credit, stock and day end, in English, Sinhala and Tamil. Works without internet.";

export const metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  ogTitle: TITLE,
  ogDescription: DESCRIPTION,
  image: `${SITE}/kinotill/og.jpg`,
  url: `${SITE}/kinotill`,
});

const LD_APP = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Kinotill",
  description: DESCRIPTION,
  url: `${SITE}/kinotill`,
  image: `${SITE}/kinotill/og.jpg`,
  softwareVersion: VERSION,
  operatingSystem: "Windows 10, Windows 11",
  applicationCategory: "BusinessApplication",
  inLanguage: ["en", "si", "ta"],
  offers: { "@type": "Offer", price: 0, priceCurrency: "LKR" },
  publisher: { "@id": `${SITE}/#organization` },
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD_APP]} />
      <KinotillPage />
    </>
  );
}
