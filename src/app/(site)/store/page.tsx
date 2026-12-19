import { JsonLd, pageMeta } from "@/lib/seo";
import { STORE_ITEMS } from "@/data/store";
import StorePage from "./client";

const LD_STORE = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "ESYSTEMLK Store — Software, Apps & Templates",
  description:
    "Download software, apps, design templates and starter code from ESYSTEMLK. Free downloads with optional premium upgrades.",
  url: "https://www.esystemlk.com/store",
  itemListElement: STORE_ITEMS.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    description: item.tagline,
  })),
});

export const metadata = pageMeta({
  title: "Store — ESYSTEMLK | Software, Apps, Templates & Code",
  description:
    "The ESYSTEMLK Store: download our software like CrossCore (custom gaming crosshair overlay), apps, plus design templates and starter code for developers building AI websites.",
  keywords:
    "esystemlk store, crosshair software download, gaming overlay software, free software download Sri Lanka, website templates, AI website templates, developer starter code, premium software",
  ogTitle: "ESYSTEMLK Store — Software, Apps & Templates",
  ogDescription:
    "Download software, apps, design templates and starter code. Free tiers available, premium upgrades for power users.",
  url: "https://www.esystemlk.com/store",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD_STORE]} />
      <StorePage />
    </>
  );
}
