import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import TimestampConverterPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Unix Timestamp Converter Online",
  description:
    "Convert Unix timestamps to human dates and back, in seconds or milliseconds. Free, runs in browser.",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/timestamp-converter",
});

export const metadata = pageMeta({
  title: "Free Unix Timestamp Converter Online — Epoch to Date | ESYSTEMLK Tools",
  description:
    "Convert Unix / epoch timestamps to human-readable dates and back, in seconds or milliseconds, with UTC and local time. Free — runs entirely in your browser.",
  keywords:
    "unix timestamp converter, epoch converter, timestamp to date, date to timestamp, unix time converter, epoch to human date, milliseconds to date",
  ogTitle: "Free Unix Timestamp Converter Online",
  url: "https://www.esystemlk.com/tools/timestamp-converter",
});

// Shows the current time, so it cannot be cached.
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["timestamp-converter"].faq)]} />
      <TimestampConverterPage />
    </>
  );
}
