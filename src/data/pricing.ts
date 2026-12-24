/** Package prices shown on /pricing. Edit prices and features here. */
export type Tier = {
  t: string;
  price: { usd: number; lkr: number };
  blurb: string;
  popular: boolean;
  features: string[];
  cta?: string;
};

export const PRICE_GROUPS: { id: string; label: string; tiers: Tier[] }[] = [
  {
    id: "websites",
    label: "Websites",
    tiers: [
      {
        t: "Starter Website",
        price: { usd: 155, lkr: 35000 },
        blurb: "Simple landing page for personal brands",
        popular: false,
        features: [
          "Responsive Design",
          "Single Page Website",
          "Contact Form",
          "Mobile Friendly",
          "Basic SEO",
          "Lifetime Free Maintenance",
        ],
      },
      {
        t: "Business Website",
        price: { usd: 210, lkr: 48000 },
        blurb: "Introduce your business and give customers a way to reach you",
        popular: false,
        features: [
          "Responsive Design",
          "Up to 5 Pages",
          "Contact Form",
          "Social Media Integration",
          "Basic SEO",
          "Domain setup (domain fee not included)",
          "Lifetime Free Maintenance",
        ],
      },
      {
        t: "Pro Website",
        price: { usd: 240, lkr: 55000 },
        blurb: "Add more pages and help customers find them in search",
        popular: false,
        features: [
          "Everything in Business Website",
          "Up to 10 Pages",
          "Advanced SEO",
          "Google Analytics Setup",
          "Speed Optimization",
          "Lifetime Free Maintenance",
        ],
      },
      {
        t: "E-Commerce Website",
        price: { usd: 350, lkr: 80000 },
        blurb: "Sell online with payments built in",
        popular: false,
        features: [
          "Online Store",
          "Payment Gateway Integration",
          "Product Management",
          "Order Management",
          "Inventory Tracking",
          "Lifetime Free Maintenance",
        ],
      },
    ],
  },
  {
    id: "software",
    label: "Software",
    tiers: [
      {
        t: "Web App",
        price: { usd: 520, lkr: 120000 },
        blurb: "Custom web applications with dashboards",
        popular: true,
        features: [
          "Custom Web Application",
          "User Authentication",
          "Admin Dashboard",
          "Database Integration",
          "API Development",
          "Real-time Features",
          "Lifetime Free Maintenance",
        ],
      },
      {
        t: "Software System",
        price: { usd: 1130, lkr: 260000 },
        blurb: "Full software systems for growing teams",
        popular: false,
        features: [
          "Everything in Web App",
          "Full System Dev",
          "Multi-user Support",
          "Advanced Security",
          "Custom Integrations",
          "Data Analytics",
          "Priority Support",
          "Lifetime Free Maintenance",
        ],
      },
      {
        t: "Enterprise Pack",
        price: { usd: 1520, lkr: 350000 },
        blurb: "Dedicated team and full SLA",
        popular: false,
        features: [
          "Everything in Software System",
          "Dedicated Team",
          "CI/CD & DevOps",
          "SLA",
          "On-premise Option",
          "Scalability Architecture",
          "24/7 Support",
        ],
        cta: "Contact Us",
      },
    ],
  },
  {
    id: "branding",
    label: "Logos & branding",
    tiers: [
      {
        t: "Basic Logo",
        price: { usd: 20, lkr: 5000 },
        blurb: "A first logo for a new business",
        popular: false,
        features: ["1 Simple Logo Concept", "PNG Files", "1 Revision", "Fast Delivery"],
      },
      {
        t: "Logo Only",
        price: { usd: 49, lkr: 14500 },
        blurb: "Single concept, final files",
        popular: false,
        features: ["1 Logo Concept", "Vector Files", "PNG / SVG / PDF", "Quick Delivery"],
      },
      {
        t: "Normal Logo Pack",
        price: { usd: 99, lkr: 29500 },
        blurb: "3 concepts + brand colors",
        popular: false,
        features: ["3 Logo Concepts", "Color Variations", "Brand Color Palette", "Source Files"],
      },
      {
        t: "Standard Logo Pack",
        price: { usd: 199, lkr: 59500 },
        blurb: "A logo and the everyday materials to go with it",
        popular: true,
        features: [
          "5 Logo Concepts",
          "Brand Guidelines",
          "Social Media Kit",
          "Stationery Design",
          "Source Files",
        ],
      },
      {
        t: "Advanced Branding Suite",
        price: { usd: 499, lkr: 149500 },
        blurb: "A consistent look across print and digital channels",
        popular: false,
        features: [
          "Full Brand Identity",
          "Brand Strategy",
          "Marketing Templates",
          "Print Design",
          "Web Assets",
          "Style Guide PDF",
        ],
      },
    ],
  },
];

/** Costs that are not part of the package prices. */
export const EXTRA_COSTS: { title: string; items: { name: string; note: string }[] }[] = [
  {
    title: "For most projects",
    items: [
      { name: "Domain name", note: "Yearly" },
      { name: "Hosting or cloud server", note: "Monthly or yearly" },
      {
        name: "Enhanced security",
        note: "Firewall, DDoS protection, malware scans and security testing",
      },
      { name: "Business email", note: "Yearly, per mailbox" },
      { name: "Paid SSL certificate", note: "Only if a free one isn't enough" },
    ],
  },
  {
    title: "For some projects",
    items: [
      { name: "Payment gateway", note: "Provider's joining and transaction fees" },
      { name: "SMS, OTP and WhatsApp messages", note: "Charged by the provider" },
      { name: "App store accounts", note: "Google Play and Apple" },
      { name: "Paid plugins and assets", note: "Themes, fonts and stock photos" },
      { name: "Paid online services", note: "Such as maps or AI" },
      { name: "Extra storage and advanced backups", note: "For larger amounts of data" },
    ],
  },
  {
    title: "Extra work",
    items: [
      { name: "Content", note: "Writing, translation and product entry" },
      { name: "Photography and video", note: "Shoots and editing" },
      { name: "Monthly SEO and ads", note: "Including your ad budget" },
      { name: "Changes after approval", note: "New features or pages" },
      { name: "Data migration", note: "Moving data from an old system" },
      { name: "On-site training or visits", note: "At your location" },
    ],
  },
];
