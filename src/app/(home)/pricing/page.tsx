import { SITE, pageMeta } from "@/lib/seo";
import PricingPage from "./client";

const TITLE = "Pricing — Websites, Software & Logo Design in Sri Lanka | ESYSTEMLK";
const DESCRIPTION =
  "Starting prices for websites, web apps, software systems, logos and branding by ESYSTEMLK, in LKR and USD.";

export const metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  ogTitle: TITLE,
  ogDescription: DESCRIPTION,
  image: `${SITE}/og-image.png`,
  url: `${SITE}/pricing`,
});

export default PricingPage;
