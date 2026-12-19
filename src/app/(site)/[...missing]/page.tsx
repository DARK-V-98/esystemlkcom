import { notFound } from "next/navigation";

// With two root layouts, unknown URLs need a route of their own to reach (site)/not-found.tsx.
export default function Missing() {
  notFound();
}
