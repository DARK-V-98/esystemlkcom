import Hub from "@/components/hub/Hub";
export const metadata = {
  title: "Client hub | ESYSTEMLK",
  robots: { index: false, follow: false },
};
export default function Page() {
  return <Hub route="dashboard" />;
}
