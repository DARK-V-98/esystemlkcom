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
    summary: "Fast, mobile-first websites that build trust and turn visitors into enquiries.",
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
    summary: "Online stores with payments, products and orders handled in one place.",
    points: ["Payment gateway integration", "Product & inventory management", "Order management"],
    tech: ["React", "Node.js", "PayHere", "Firebase"],
  },
  {
    slug: "web-apps",
    icon: Cable,
    title: "Web Applications",
    summary: "Custom portals, booking systems and dashboards built around how your team works.",
    points: ["Custom web apps & portals", "Admin dashboards", "User accounts & real-time features"],
    tech: ["React", "Next.js", "Node.js", "TypeScript"],
  },
  {
    slug: "software",
    icon: MonitorCog,
    title: "Custom Software Systems",
    summary: "Business systems that replace spreadsheets and connect your whole operation.",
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
    summary: "Apps for your customers and staff, connected to the same dashboard as your website.",
    points: ["Customer & staff apps", "App + web dashboard combos", "Push notifications"],
    tech: ["React", "Firebase", "Android"],
  },
  {
    slug: "whatsapp-automation",
    icon: MessageSquare,
    title: "WhatsApp Automation",
    summary: "EBOT answers customers instantly, captures orders and hands over to your team.",
    points: ["Instant auto-replies", "QR linking & dashboard", "Scheduling & analytics"],
    tech: ["Node.js", "WhatsApp"],
  },
  {
    slug: "design-branding",
    icon: Palette,
    title: "UI/UX & Branding",
    summary: "Interfaces people enjoy using and a brand that looks as good as your product.",
    points: ["UI/UX design & prototyping", "Logo & brand identity", "Social media kits"],
    tech: ["Figma"],
  },
  {
    slug: "hosting-maintenance",
    icon: Cloud,
    title: "Hosting & Maintenance",
    summary: "Domain, SSL and fast hosting set up for you, with lifetime free maintenance.",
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
    summary: "Get found on Google and make decisions from real data, not guesses.",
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
