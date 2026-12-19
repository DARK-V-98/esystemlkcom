import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import ColorPalettePage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Color Palette Generator Online",
  description:
    "Generate a harmonious color palette from a base color and copy the HEX codes. Free, in browser.",
  applicationCategory: "DesignApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/color-palette",
});

export const metadata = pageMeta({
  title: "Free Color Palette Generator — Build Color Schemes | ESYSTEMLK Tools",
  description:
    "Generate a harmonious color palette from any base color and copy the HEX codes for your design or brand. Free online color scheme generator that runs in your browser.",
  keywords:
    "color palette generator, color scheme generator, palette maker, brand colors generator, complementary colors, color combinations, hex palette",
  ogTitle: "Free Color Palette Generator Online",
  url: "https://www.esystemlk.com/tools/color-palette",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["color-palette"].faq)]} />
      <ColorPalettePage />
    </>
  );
}
