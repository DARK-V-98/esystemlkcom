import { JsonLd, pageMeta } from "@/lib/seo";
import { toolFaqLd } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import WordCounterPage from "./client";

const LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Online Word Counter",
  description:
    "Count words, characters, sentences, paragraphs and reading time online for free. Real-time, no upload.",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: "https://www.esystemlk.com/tools/word-counter",
});

export const metadata = pageMeta({
  title: "Free Online Word Counter — Count Words & Characters | ESYSTEMLK Tools",
  description:
    "Count words, characters, sentences, paragraphs and estimated reading time in real time. Free online word counter — paste your text and get instant results.",
  keywords:
    "word counter online free, character counter, count words online, word count tool, sentence counter, reading time calculator, word frequency counter",
  ogTitle: "Free Word Counter — Words, Characters & Reading Time",
  url: "https://www.esystemlk.com/tools/word-counter",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[LD, toolFaqLd(TOOL_ARTICLES["word-counter"].faq)]} />
      <WordCounterPage />
    </>
  );
}
