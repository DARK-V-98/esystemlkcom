import Client from "./client";
export const metadata = {
  title: "Build a quotation | ESYSTEMLK",
  description: "Select ESYSTEMLK packages and prepare a project estimate in LKR or USD.",
  alternates: { canonical: "https://www.esystemlk.com/quote" },
};
export default function Page() {
  return <Client />;
}
