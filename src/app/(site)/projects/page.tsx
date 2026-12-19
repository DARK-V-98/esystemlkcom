import { JsonLd, pageMeta } from "@/lib/seo";
import { PROJECTS } from "@/data/projects";
import ProjectsPage from "./client";

const LD_PORTFOLIO = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "ESYSTEMLK Portfolio — Projects Built",
  description:
    "Websites and software systems built by ESYSTEMLK for businesses in Sri Lanka and globally.",
  url: "https://www.esystemlk.com/projects",
  itemListElement: PROJECTS.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.name,
    url: p.url,
  })),
});

export const metadata = pageMeta({
  title: "Our Work — Projects by ESYSTEMLK | Sri Lanka Software Company",
  description:
    "Browse websites, web apps and software systems built by ESYSTEMLK. Over 19 live projects for businesses across Sri Lanka — SmartLabs, BigCosta, Josh Tours, FlyCargo Lanka and more.",
  keywords:
    "ESYSTEMLK portfolio, web development projects Sri Lanka, websites built Sri Lanka, software projects Sri Lanka, web design portfolio Colombo, best websites Sri Lanka, Sri Lanka developer portfolio",
  ogTitle: "Our Work — Projects by ESYSTEMLK",
  ogDescription:
    "19 live websites and systems built for real Sri Lankan businesses. Browse our full portfolio.",
  image: "https://www.esystemlk.com/og-image.png",
  twitterDescription: "19 live websites and systems built for real Sri Lankan businesses.",
  url: "https://www.esystemlk.com/projects",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD_PORTFOLIO]} />
      <ProjectsPage />
    </>
  );
}
