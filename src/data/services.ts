/**
 * Company content shared by the homepage, the navbar mega menu and the contact forms.
 * Everything here should be true for ESYSTEMLK — edit freely, the pages read from this file.
 */
import {
  Globe,
  ShoppingCart,
  Cable,
  MonitorCog,
  Smartphone,
  MessageSquare,
  Palette,
  Cloud,
  BarChart3,
  HardHat,
  Plane,
  Truck,
  Store,
  GraduationCap,
  Landmark,
  Ship,
  Gamepad2,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  icon: LucideIcon;
  title: string;
  summary: string;
  points: string[];
  tech: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "websites",
    icon: Globe,
    title: "Business Websites",
    summary: "Give visitors a quick way to see your work, check your services and get in touch.",
    points: [
      "Company & corporate websites",
      "Landing pages & personal brands",
      "Website redesigns",
    ],
    tech: ["React", "Next.js", "WordPress", "Tailwind CSS"],
  },
  {
    slug: "ecommerce",
    icon: ShoppingCart,
    title: "E-Commerce",
    summary: "Let customers pay online while your team tracks orders and stock.",
    points: ["Payment gateway integration", "Product & inventory management", "Order management"],
    tech: ["React", "Node.js", "PayHere", "Firebase"],
  },
  {
    slug: "web-apps",
    icon: Cable,
    title: "Web Applications",
    summary: "Take bookings, share documents or give customers a place to check progress.",
    points: ["Custom web apps & portals", "Admin dashboards", "User accounts & real-time features"],
    tech: ["React", "Next.js", "Node.js", "TypeScript"],
  },
  {
    slug: "software",
    icon: MonitorCog,
    title: "Custom Software Systems",
    summary: "Keep sales, stock and invoices together so staff can stop copying figures between spreadsheets.",
    points: [
      "Business management systems",
      "Multi-user access & roles",
      "Integrations & data analytics",
    ],
    tech: ["Node.js", "PostgreSQL", "MongoDB", "Docker"],
  },
  {
    slug: "mobile-apps",
    icon: Smartphone,
    title: "Mobile Apps",
    summary: "Let customers book from their phones and staff update records away from the office.",
    points: ["Customer & staff apps", "App + web dashboard combos", "Push notifications"],
    tech: ["React", "Firebase", "Android"],
  },
  {
    slug: "game-development",
    icon: Gamepad2,
    title: "Game Development",
    summary: "Turn a game idea into something people can play, from a first prototype to release.",
    points: ["Mobile, PC & browser games", "Playable prototypes", "Release & update support"],
    tech: ["Android", "Windows", "Web"],
  },
  {
    slug: "whatsapp-automation",
    icon: MessageSquare,
    title: "WhatsApp Automation",
    summary: "Use EBOT for routine WhatsApp questions and pass the rest to your team.",
    points: ["Instant auto-replies", "QR linking & dashboard", "Scheduling & analytics"],
    tech: ["Node.js", "WhatsApp"],
  },
  {
    slug: "design-branding",
    icon: Palette,
    title: "UI/UX & Branding",
    summary: "Get a logo, colours and screen designs that work together across your shop, website and app.",
    points: ["UI/UX design & prototyping", "Logo & brand identity", "Social media kits"],
    tech: ["Figma"],
  },
  {
    slug: "hosting-maintenance",
    icon: Cloud,
    title: "Hosting & Maintenance",
    summary: "We set up your domain, SSL and hosting and take care of maintenance for life.",
    points: [
      "Domain, SSL & hosting setup",
      "Lifetime free maintenance",
      "Uptime monitoring & backups",
    ],
    tech: ["AWS", "Vercel", "Firebase", "Docker"],
  },
  {
    slug: "seo-analytics",
    icon: BarChart3,
    title: "SEO & Analytics",
    summary: "See how people find your website and which pages lead to enquiries.",
    points: ["Keyword research & on-page SEO", "Google Analytics setup", "Speed optimisation"],
    tech: ["Google Analytics", "Search Console"],
  },
];

export const INDUSTRIES: { icon: LucideIcon; title: string; example: string }[] = [
  { icon: GraduationCap, title: "Education & e-Learning", example: "SmartLabs LMS & registration" },
  { icon: Truck, title: "Logistics & Cargo", example: "FlyCargo Lanka" },
  { icon: HardHat, title: "Construction", example: "BigCosta Constructions" },
  { icon: Plane, title: "Travel & Tourism", example: "Josh Tours" },
  { icon: Store, title: "Retail & Hardware", example: "Aaryahardware" },
  { icon: Ship, title: "Export & Trade", example: "Tourism Export" },
  { icon: Landmark, title: "Government", example: "Colombo District Election Dept" },
  { icon: Gamepad2, title: "Gaming & Streaming", example: "MIRRA & CrossCore" },
];
