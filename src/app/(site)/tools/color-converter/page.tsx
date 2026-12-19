import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import ColorConverterPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Color Converter — HEX, RGB, HSL",
  description:
    "Convert colors between HEX, RGB and HSL and pick colors visually. Free, runs in your browser.",
  applicationCategory: "DesignApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/color-converter",
});

export const metadata = pageMeta({
  title: "Free Color Converter — HEX to RGB to HSL Picker | ESYSTEMLK Tools",
  description:
    "Convert colors between HEX, RGB and HSL and pick a color visually. See all formats at once. Free online color converter that runs entirely in your browser.",
  keywords:
    "color converter, hex to rgb, rgb to hex, hex to hsl, color picker online, hsl converter, css color converter, color code converter",
  ogTitle: "Free Color Converter — HEX, RGB, HSL",
  url: "https://www.esystemlk.com/tools/color-converter",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["color-converter"].faq)]} />
      <ColorConverterPage />
    </>
  );
}
