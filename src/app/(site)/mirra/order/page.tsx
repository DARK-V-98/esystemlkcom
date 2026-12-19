import { pageMeta } from "@/lib/seo";
import OrderPage from "./client";

export const metadata = pageMeta({ title: "Your MIRRA order | ESYSTEMLK", robots: "noindex" });

export default async function Page({ searchParams }: PageProps<"/mirra/order">) {
  const { id, t } = await searchParams;
  return <OrderPage id={String(id ?? "")} t={String(t ?? "")} />;
}
