import type { Viewport } from "next";
import type { ReactNode } from "react";
import { MotionChoice } from "@/lib/motion";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd, LD_ORGANIZATION, LD_WEBSITE } from "@/lib/seo";
import "@/styles.css";

export const viewport: Viewport = { themeColor: "#060717" };

// Pages are cached; refresh daily so the copyright year and "years building" stay right.
export const revalidate = 86400;

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <MotionChoice />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
        <JsonLd data={[LD_ORGANIZATION, LD_WEBSITE]} />
      </body>
    </html>
  );
}
