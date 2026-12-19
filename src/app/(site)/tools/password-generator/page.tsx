import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import PasswordGeneratorPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Strong Password Generator Online",
  description:
    "Generate cryptographically secure random passwords instantly. Free, runs in browser — nothing sent to servers.",
  applicationCategory: "SecurityApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/password-generator",
});

export const metadata = pageMeta({
  title: "Free Strong Password Generator Online | ESYSTEMLK Tools",
  description:
    "Generate cryptographically secure, random strong passwords online for free. Customize length and character types. No account needed.",
  keywords:
    "password generator free, strong password generator, random password generator, secure password maker, generate password online, complex password generator",
  ogTitle: "Free Strong Password Generator — Secure & Random",
  url: "https://www.esystemlk.com/tools/password-generator",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["password-generator"].faq)]} />
      <PasswordGeneratorPage />
    </>
  );
}
