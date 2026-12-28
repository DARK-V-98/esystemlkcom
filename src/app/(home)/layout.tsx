import type { Viewport } from "next";
import type { ReactNode } from "react";
import { MotionChoice } from "@/lib/motion";
import { JsonLd, LD_ORGANIZATION, LD_WEBSITE, SITE, pageMeta } from "@/lib/seo";

const TITLE = "ESYSTEMLK — Software, Mobile Apps & Digital Marketing";
const DESCRIPTION =
  "ESYSTEMLK is a Sri Lankan software studio building custom systems, mobile apps, games, websites and digital campaigns.";

export const metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  ogTitle: TITLE,
  ogDescription: DESCRIPTION,
  image: `${SITE}/og-image.png`,
  url: `${SITE}/`,
});

export const viewport: Viewport = { themeColor: "#060717" };

// The homepage has its own root layout so the Tailwind styles of the other pages never reach it.
export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <MotionChoice />
        <link
          rel="preload"
          href="/home/fonts/space-grotesk.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href="/home/style.css" />
        <link rel="stylesheet" href="/home/experience.css" />
        <link rel="stylesheet" href="/home/refine.css" />
      </head>
      <body>
        {children}
        <JsonLd data={[LD_ORGANIZATION, LD_WEBSITE]} />
      </body>
    </html>
  );
}
