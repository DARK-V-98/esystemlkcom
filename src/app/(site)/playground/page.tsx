import Client from "./client";
export const metadata = {
  title: "Software playground | ESYSTEMLK",
  description: "Try sample business software with inventory, sales, bookings and attendance.",
  alternates: { canonical: "https://www.esystemlk.com/playground" },
};
export default function Page() {
  return <Client />;
}
