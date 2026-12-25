import { JsonLd, SITE, pageMeta } from "@/lib/seo";
import { VERSION } from "@/data/kinolayer";
import KinolayerPage from "./client";

const TITLE = "Kinolayer: Free Live Wallpapers for Windows 10 and 11 | ESYSTEMLK";
const DESCRIPTION =
  "Free live wallpaper app for Windows 10 and 11, 64-bit and 32-bit. Use videos, GIFs, pictures, HTML pages or built-in scenes. Freezes and frees its memory while you play games.";

export const metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  ogTitle: TITLE,
  ogDescription: DESCRIPTION,
  image: `${SITE}/kinolayer/og.jpg`,
  url: `${SITE}/kinolayer`,
});

const LD_APP = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Kinolayer",
  description: DESCRIPTION,
  url: `${SITE}/kinolayer`,
  image: `${SITE}/kinolayer/og.jpg`,
  softwareVersion: VERSION,
  operatingSystem: "Windows 10, Windows 11",
  applicationCategory: "DesktopEnhancementApplication",
  offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
  publisher: { "@id": `${SITE}/#organization` },
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD_APP]} />
      <KinolayerPage />
    </>
  );
}
