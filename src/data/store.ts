/**
 * Store catalogue — ESYSTEMLK Store
 *
 * Three categories:
 *  - "software"  → desktop software (CrossCore, etc.)
 *  - "app"       → mobile / web apps
 *  - "template"  → design templates + code kits for other developers to copy
 *
 * Add new items to STORE_ITEMS. The featured hero slot on /store is driven by
 * FEATURED_ID — point it at whichever product should sit at the top.
 */

export type StoreCategory = "software" | "app" | "template";

export type StoreItem = {
  id: string;
  category: StoreCategory;
  name: string;
  tagline: string;
  description: string;
  /** Small labels shown on the card. */
  tags: string[];
  /** Free download link — leave "" to hide the download button. */
  downloadUrl: string;
  /** Where "Go Premium" points. Leave "" to hide the premium button. */
  premiumUrl: string;
  /** Free price label, e.g. "Free" or "Rs 0". */
  price: string;
  /** Premium price label — leave "" if there is no paid tier yet. */
  premiumPrice: string;
  /** Platforms / stack line under the title. */
  platforms: string[];
  /** Optional version string. */
  version?: string;
  /** Optional preview image in /public. */
  image?: string;
  /** Free-tier bullet points. */
  features: string[];
  /**
   * Premium-tier bullet points.
   * TODO: replace with the real CrossCore premium feature list once finalised.
   */
  premiumFeatures: string[];
  /** Marks the item as not downloadable yet. */
  comingSoon?: boolean;
};

/** The product shown in the large hero slot at the top of /store. */
export const FEATURED_ID = "mirra";

export const STORE_ITEMS: StoreItem[] = [
  /* ─────────────── SOFTWARE ─────────────── */
  {
    id: "mirra",
    category: "software",
    name: "MIRRA",
    tagline: "Android screen mirroring for streamers — USB & Wi-Fi",
    description:
      "MIRRA shows your Android phone on your PC over USB or Wi-Fi, with mouse and keyboard control. Built for streamers: up to 4K and 144 fps, a clean OBS output window, recording and key mapping for mobile games.",
    tags: ["Streaming", "Mirroring", "Windows"],
    downloadUrl: "/api/mirra/download",
    premiumUrl: "/mirra#pricing",
    price: "Free",
    premiumPrice: "From Rs 1,500",
    platforms: ["Windows 10 / 11", "Android 5+"],
    version: "v1.2.0",
    image: "/mirra/icon.png",
    features: [
      "USB and Wi-Fi mirroring",
      "720p at 30 fps",
      "Mouse and keyboard control",
      "Full screen and clean view",
      "Nothing else to install",
    ],
    premiumFeatures: [
      "1080p, 2K and 4K up to 144 fps",
      "No watermark",
      "Stream output window for OBS",
      "Recording to MP4",
      "Key mapping for mobile games",
    ],
  },
  {
    id: "kinotill",
    category: "software",
    name: "Kinotill",
    tagline: "Free billing for small shops",
    description:
      "Bill by barcode, name or weight, keep customer credit, count stock and close the day on an ordinary Windows PC. In English, Sinhala and Tamil, without the internet. Beta.",
    tags: ["Billing", "Shop", "Windows"],
    downloadUrl: "/kinotill",
    premiumUrl: "",
    price: "Free",
    premiumPrice: "",
    platforms: ["Windows 10 / 11"],
    version: "v0.3.0",
    features: [],
    premiumFeatures: [],
  },
  {
    id: "kinolayer",
    category: "software",
    name: "Kinolayer",
    tagline: "Live wallpapers for Windows that freeze while you play",
    description:
      "Use videos, GIFs, pictures, HTML pages or built-in scenes as your desktop wallpaper. When a full-screen game starts, Kinolayer freezes the picture and frees its memory. Beta, with 64-bit and 32-bit versions.",
    tags: ["Wallpaper", "Desktop", "Windows"],
    downloadUrl: "/kinolayer",
    premiumUrl: "",
    price: "Free",
    premiumPrice: "",
    platforms: ["Windows 10 / 11"],
    version: "v0.3.1",
    features: [],
    premiumFeatures: [],
  },
  {
    id: "crosscore",
    category: "software",
    name: "CrossCore",
    tagline: "Custom crosshair overlay & utility suite for gamers",
    description:
      "CrossCore puts a pixel-perfect custom crosshair on top of any game, plus a set of everyday utilities gamers actually use — FPS overlay, quick capture, and hotkey macros. Lightweight, no bloat, runs in the tray.",
    tags: ["Gaming", "Overlay", "Windows"],
    downloadUrl: "#",
    premiumUrl: "#premium",
    price: "Free",
    premiumPrice: "Coming soon",
    platforms: ["Windows 10 / 11"],
    version: "v1.0",
    features: [
      "Custom crosshair overlay on any game",
      "Preset crosshair shapes, colours and sizes",
      "Works in fullscreen and borderless windowed",
      "Low overhead — sits in the system tray",
      "Free forever, no account needed",
    ],
    premiumFeatures: [
      // TODO: premium feature list to be supplied.
      "Premium features coming soon",
    ],
  },

  /* ─────────────── APPS ─────────────── */
  // Add mobile / web apps here.

  /* ─────────────── TEMPLATES ─────────────── */
  // Add design templates and code kits here.
];

export const CATEGORIES: {
  key: StoreCategory;
  label: string;
  blurb: string;
}[] = [
  {
    key: "software",
    label: "Software",
    blurb:
      "Desktop software built in-house. Download the free build, upgrade to premium when you need more.",
  },
  {
    key: "app",
    label: "Apps",
    blurb: "Mobile and web apps you can install and start using right away.",
  },
  {
    key: "template",
    label: "Templates & Code",
    blurb:
      "Designs, components and starter code for developers to copy, remix and ship AI-powered websites faster.",
  },
];
