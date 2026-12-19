import { pageMeta } from "@/lib/seo";
import BuyPage from "./client";

export const metadata = pageMeta({ title: "Buy MIRRA Premium | ESYSTEMLK", robots: "noindex" });

export default async function Page({ searchParams }: PageProps<"/mirra/buy">) {
  const { plan } = await searchParams;
  return <BuyPage initialPlan={typeof plan === "string" ? plan : "yearly"} />;
}
