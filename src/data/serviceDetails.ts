/**
 * Long-form content for each /services/<slug> page (SEO landing pages).
 * Kept out of services.ts so the navbar bundle doesn't carry all of this text.
 * Prices come from the homepage pricing tiers — update both together.
 */

export type ServiceDetail = {
  /** <title> — keep under ~60 characters. */
  seoTitle: string;
  /** Meta description — keep under ~155 characters. */
  metaDescription: string;
  h1: string;
  intro: string[];
  includes: { title: string; desc: string }[];
  idealFor: string[];
  priceFrom?: { lkr: number; usd: number; label: string };
  faqs: { q: string; a: string }[];
  related: string[];
};

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  websites: {
    seoTitle: "Website Development in Sri Lanka | ESYSTEMLK",
    metaDescription: "Fast, mobile-first business websites built in Sri Lanka. SEO-ready, with lifetime free maintenance. From Rs 35,000.",
    h1: "Business website development in Sri Lanka",
    intro: [
      "When someone finds your business on their phone, what do they need first? For a clinic it might be opening hours. For a builder it might be photos of recent work.",
      "We put those answers up front, with a clear way to call, send a WhatsApp message or ask for a quote. Every package includes lifetime free maintenance.",
    ],
    includes: [
      { title: "Custom design", desc: "A layout designed around your brand and your customers, not a stock template." },
      { title: "Mobile-first build", desc: "Most visitors arrive on a phone, so we design for small screens first." },
      { title: "SEO foundations", desc: "Clean page structure, titles, descriptions and fast loading for better rankings." },
      { title: "Contact & enquiry forms", desc: "Forms, WhatsApp buttons and click-to-call so customers can reach you instantly." },
      { title: "Domain, SSL & hosting", desc: "We set up your domain, security certificate and fast hosting end to end." },
      { title: "Lifetime free maintenance", desc: "Bug fixes, security patches and small content updates for as long as you're with us." },
    ],
    idealFor: ["Small and medium businesses", "Professional services", "Personal brands", "Businesses replacing an outdated site"],
    priceFrom: { lkr: 35000, usd: 155, label: "Starter website" },
    faqs: [
      { q: "How long does a business website take?", a: "Most websites are delivered in 2–4 weeks, depending on the number of pages and how quickly content is ready." },
      { q: "Can I update the website myself?", a: "Yes. We can include a simple admin panel and show your team how to use it. Small updates are also covered by our free maintenance." },
      { q: "Will my website show up on Google?", a: "Every site is built with SEO foundations — fast loading, proper headings, titles and descriptions. Our Pro package adds advanced SEO and Google Analytics setup." },
    ],
    related: ["ecommerce", "seo-analytics", "hosting-maintenance"],
  },

  ecommerce: {
    seoTitle: "E-Commerce Website Development Sri Lanka | ESYSTEMLK",
    metaDescription: "Online stores with payment gateways, product and order management, built in Sri Lanka. Lifetime free maintenance. From Rs 80,000.",
    h1: "E-commerce website development in Sri Lanka",
    intro: [
      "A shopper wants to know whether the size they need is in stock, what delivery costs and how to pay. Your staff need to know which orders to pack next.",
      "We build both sides of the shop, from the mobile checkout and PayHere payments to the screen where you manage stock and track orders.",
    ],
    includes: [
      { title: "Online store", desc: "Product pages, categories, search and a smooth mobile checkout." },
      { title: "Payment gateway integration", desc: "Card payments through gateways like PayHere, plus bank transfer options." },
      { title: "Product management", desc: "Add, edit and price products yourself from an admin panel." },
      { title: "Order management", desc: "See, process and track every order in one dashboard." },
      { title: "Inventory tracking", desc: "Stock levels update as you sell, so you don't oversell." },
      { title: "Lifetime free maintenance", desc: "We keep your store patched, secure and running." },
    ],
    idealFor: ["Retail shops going online", "Wholesalers and distributors", "Brands selling direct to customers", "Businesses taking orders on WhatsApp today"],
    priceFrom: { lkr: 80000, usd: 350, label: "E-commerce website" },
    faqs: [
      { q: "Which payment methods can my store accept?", a: "Card payments through local gateways such as PayHere, plus bank transfer. We'll recommend the best option for your business." },
      { q: "Can I manage products and orders myself?", a: "Yes. Every store comes with an admin panel for products, prices, stock and orders." },
      { q: "Do you handle delivery and shipping integration?", a: "Yes — we can add shipping options and integrations to suit how you deliver." },
    ],
    related: ["websites", "whatsapp-automation", "web-apps"],
  },

  "web-apps": {
    seoTitle: "Web Application Development Sri Lanka | ESYSTEMLK",
    metaDescription: "Custom web apps, portals and dashboards built in Sri Lanka with React and Node.js. User accounts, admin panels, real-time features. From Rs 120,000.",
    h1: "Custom web application development in Sri Lanka",
    intro: [
      "A booking can start on a customer’s phone and end up on a receptionist’s calendar. Nobody should have to type it in twice.",
      "We build booking tools, client portals and dashboards that share information with the systems you already use.",
    ],
    includes: [
      { title: "Custom web application", desc: "Built around your process instead of forcing you into someone else's." },
      { title: "User accounts & roles", desc: "Secure logins with the right access for customers, staff and admins." },
      { title: "Admin dashboard", desc: "Manage data, users and settings from one control panel." },
      { title: "Database integration", desc: "Reliable storage for your records with regular backups." },
      { title: "API development", desc: "Connect your app to payment gateways, SMS, WhatsApp and other tools." },
      { title: "Real-time features", desc: "Live updates, notifications and status changes without refreshing." },
    ],
    idealFor: ["Booking and reservation systems", "Client and student portals", "Internal tools replacing spreadsheets", "Startups building an MVP"],
    priceFrom: { lkr: 120000, usd: 520, label: "Web app" },
    faqs: [
      { q: "How long does a web application take to build?", a: "Most web apps take 6–10 weeks depending on scope. We agree a clear plan and timeline before development starts." },
      { q: "What technology do you use?", a: "Usually React or Next.js on the front end and Node.js on the back end, with PostgreSQL, MongoDB or Firebase for data — chosen to fit your project." },
      { q: "Can the app grow with my business?", a: "Yes. We build in a way that makes it straightforward to add features, users and integrations later." },
    ],
    related: ["software", "mobile-apps", "hosting-maintenance"],
  },

  software: {
    seoTitle: "Custom Software Development Sri Lanka | ESYSTEMLK",
    metaDescription: "Custom business software and management systems built in Sri Lanka. Multi-user access, integrations and analytics, maintained for life. From Rs 260,000.",
    h1: "Custom software development in Sri Lanka",
    intro: [
      "Show us what happens between taking an order and sending an invoice. The places where your team stops to copy figures or chase an approval are often the best places to start.",
      "We build software around those steps. You decide who can see each record, who can change it and which figures belong in your reports.",
    ],
    includes: [
      { title: "Full system development", desc: "From planning and design to development, testing and launch." },
      { title: "Multi-user support", desc: "Roles and permissions so everyone sees exactly what they need." },
      { title: "Advanced security", desc: "Secure logins, encryption and access controls to protect your data." },
      { title: "Custom integrations", desc: "Connect accounting, payments, messaging and other existing tools." },
      { title: "Data analytics", desc: "Dashboards and reports that turn your data into decisions." },
      { title: "Priority support", desc: "Fast help when you need it, plus lifetime free maintenance." },
    ],
    idealFor: ["Growing companies outgrowing spreadsheets", "Multi-branch businesses", "Institutes and organisations", "Teams with unique workflows"],
    priceFrom: { lkr: 260000, usd: 1130, label: "Software system" },
    faqs: [
      { q: "How do you plan a custom software project?", a: "We start with a free discovery call, then send a clear plan with scope, timeline and exact cost before any development begins." },
      { q: "Can you integrate with the software we already use?", a: "Usually, yes. We build custom integrations with accounting, payment, messaging and other systems." },
      { q: "Do you offer an enterprise option?", a: "Yes. Our Enterprise Pack adds a dedicated team, CI/CD and DevOps, an SLA and an on-premise option." },
    ],
    related: ["web-apps", "hosting-maintenance", "mobile-apps"],
  },

  "mobile-apps": {
    seoTitle: "Mobile App Development Sri Lanka | ESYSTEMLK",
    metaDescription: "Mobile apps for customers and staff, built in Sri Lanka and connected to the same dashboard as your website and systems.",
    h1: "Mobile app development in Sri Lanka",
    intro: [
      "A driver can mark a delivery complete from the road. A customer can move an appointment without calling your front desk.",
      "We build Android and iPhone apps that share data with your website and staff dashboard, so the office sees those changes too.",
    ],
    includes: [
      { title: "Customer apps", desc: "Ordering, bookings, accounts and notifications for your customers." },
      { title: "Staff & field apps", desc: "Tools that help your team work on the go." },
      { title: "Shared dashboard", desc: "Manage your app and website from the same control panel." },
      { title: "Push notifications", desc: "Reach customers instantly with updates and offers." },
      { title: "Secure backend", desc: "Reliable cloud backend with user accounts and data storage." },
      { title: "Ongoing maintenance", desc: "Updates and fixes as phones and operating systems change." },
    ],
    idealFor: ["Businesses with repeat customers", "Service businesses taking bookings", "Teams working in the field", "Products that need an app and a web dashboard"],
    faqs: [
      { q: "Can my app share data with my website?", a: "Yes. We connect your app and website to the same backend, so products, orders and accounts stay in sync." },
      { q: "How much does a mobile app cost?", a: "It depends on features and platforms. Book a free consultation and we'll send a clear, fixed quote." },
      { q: "Do you maintain the app after launch?", a: "Yes — maintenance is included, so your app keeps working as phones and operating systems update." },
    ],
    related: ["web-apps", "software", "design-branding"],
  },

  "game-development": {
    seoTitle: "Game Development in Sri Lanka | ESYSTEMLK",
    metaDescription: "Game development in Sri Lanka for mobile, PC and the browser, from a playable prototype to release and updates.",
    h1: "Game development in Sri Lanka",
    intro: [
      "A game idea is hard to judge on paper. You learn far more from ten minutes with a rough version in your hands.",
      "So we start with a small playable prototype. Once the main part of the game feels right, we agree the levels, art, sound and features, then build towards release.",
    ],
    includes: [
      { title: "Playable prototype", desc: "Try the main idea early, before paying for the full game." },
      { title: "Gameplay programming", desc: "Controls, rules, levels, scoring and saved progress." },
      { title: "Menus & interface", desc: "Clear screens that suit a phone, a PC or a browser." },
      { title: "Art & sound", desc: "We add your own artwork and audio, or include them in the quotation." },
      { title: "Testing", desc: "We check play, speed and bugs on the devices agreed with you." },
      { title: "Release support", desc: "Help with store listings, builds and updates after launch." },
    ],
    idealFor: ["People with an original game idea", "Brands that want a promotional game", "Schools and trainers who teach through play", "Studios that need extra development help"],
    faqs: [
      { q: "How much does a game cost?", a: "It depends on the platform, the art and how much there is to play. Tell us the idea and we'll send a written quotation, usually starting with a prototype." },
      { q: "How long does a game take?", a: "A small prototype is much quicker than a finished game. Your quotation gives a timeline for each stage." },
      { q: "Will the game belong to me?", a: "Yes. Once you've paid in full, the work made specially for you is yours. Game engines and bought assets stay under their own licences." },
    ],
    related: ["mobile-apps", "design-branding", "web-apps"],
  },

  "whatsapp-automation": {
    seoTitle: "WhatsApp Automation for Business Sri Lanka | EBOT",
    metaDescription: "EBOT WhatsApp automation: instant auto-replies, QR linking, a business dashboard, scheduling and analytics. Built by ESYSTEMLK in Sri Lanka.",
    h1: "WhatsApp automation for businesses in Sri Lanka",
    intro: [
      "Which questions keep turning up in your WhatsApp inbox? EBOT can answer routine ones about opening times, prices and orders while your team handles the conversations that need a person.",
      "Scan a QR code to connect your number. You can then edit replies, organise broadcasts and follow up on orders from one dashboard.",
    ],
    includes: [
      { title: "Instant auto-replies", desc: "Answer common questions in seconds, 24 hours a day." },
      { title: "QR linking", desc: "Connect your WhatsApp number with a simple QR scan." },
      { title: "Business dashboard", desc: "See and manage every conversation from one control panel." },
      { title: "Message scheduling", desc: "Plan broadcasts and follow-ups in advance." },
      { title: "Analytics", desc: "Understand what customers ask and how fast you respond." },
      { title: "Secure data", desc: "Conversations and customer data are encrypted and protected." },
    ],
    idealFor: ["Shops taking orders on WhatsApp", "Service businesses answering the same questions daily", "Businesses that miss messages after hours", "Teams sharing one WhatsApp number"],
    faqs: [
      { q: "Do I need a new phone number for EBOT?", a: "No. You link your existing WhatsApp number with a QR scan." },
      { q: "Can my team still reply manually?", a: "Yes. EBOT handles routine replies and your team can step in at any time." },
      { q: "Can EBOT work with my website or store?", a: "Yes — we can connect EBOT to your website, store or business system." },
    ],
    related: ["ecommerce", "web-apps", "websites"],
  },

  "design-branding": {
    seoTitle: "Logo Design & UI/UX Design Sri Lanka | ESYSTEMLK",
    metaDescription: "Logo design, brand identity and UI/UX design in Sri Lanka. Logo packages from Rs 5,000, full branding suites and app and website design.",
    h1: "Logo design, branding & UI/UX design in Sri Lanka",
    intro: [
      "Your logo might appear on a shop sign, a receipt and a tiny profile picture. We design for the places your customers will actually see it.",
      "If you need more than a logo, we can also design your website or app interface, prepare social templates and write a guide to your colours and type.",
    ],
    includes: [
      { title: "Logo concepts", desc: "From one simple concept to five fully explored options." },
      { title: "Brand guidelines", desc: "Colours, typography and usage rules so your brand stays consistent." },
      { title: "Social media kit", desc: "Profile images, covers and post templates ready to use." },
      { title: "Stationery & print", desc: "Business cards, letterheads and print-ready designs." },
      { title: "UI/UX design", desc: "Wireframes and polished interfaces for websites and apps." },
      { title: "Source files", desc: "Vector, PNG, SVG and PDF files you own and can reuse." },
    ],
    idealFor: ["New businesses and startups", "Businesses refreshing an old brand", "Products that need an app or website design", "Personal brands"],
    priceFrom: { lkr: 5000, usd: 20, label: "Basic logo" },
    faqs: [
      { q: "How many revisions do I get?", a: "It depends on the package — every package includes revisions, and higher tiers include more concepts and options." },
      { q: "What files will I receive?", a: "Depending on the package: PNG, SVG, PDF and full vector source files." },
      { q: "Do you design websites and app interfaces too?", a: "Yes. We design UI/UX in Figma and can build the finished website or app as well." },
    ],
    related: ["websites", "mobile-apps", "seo-analytics"],
  },

  "hosting-maintenance": {
    seoTitle: "Web Hosting & Website Maintenance Sri Lanka | ESYSTEMLK",
    metaDescription: "Domain, SSL and fast hosting set up for you, with lifetime free maintenance, uptime monitoring and backups. Based in Sri Lanka.",
    h1: "Web hosting & website maintenance in Sri Lanka",
    intro: [
      "We set up your domain, hosting and SSL certificate, then look after backups, updates and uptime monitoring.",
      "You keep control of your domain and hosting and can transfer them at any time. Every package includes free lifetime maintenance.",
    ],
    includes: [
      { title: "Domain registration", desc: "We register and manage your domain for you." },
      { title: "SSL certificate", desc: "Every site is served securely over HTTPS." },
      { title: "Fast cloud hosting", desc: "Reliable hosting on providers like AWS, Vercel and Firebase." },
      { title: "Uptime monitoring", desc: "We watch your site and act quickly if anything goes down." },
      { title: "Backups", desc: "Regular backups so your data can be restored." },
      { title: "Lifetime free maintenance", desc: "Bug fixes, security patches and small updates at no extra cost." },
    ],
    idealFor: ["Businesses with no one to look after their site", "Sites that keep breaking or going offline", "Anyone moving from another developer", "Businesses that want one point of contact"],
    faqs: [
      { q: "What does lifetime free maintenance cover?", a: "Bug fixes, security patches, small content updates, hosting checks and uptime monitoring — for as long as you stay with us." },
      { q: "Can I move my hosting or domain later?", a: "Yes. Your hosting and domain are transferable at any time." },
      { q: "Can you take over a site built by someone else?", a: "Usually, yes. We'll review it first and tell you honestly what it needs." },
    ],
    related: ["websites", "seo-analytics", "software"],
  },

  "seo-analytics": {
    seoTitle: "SEO Services in Sri Lanka | ESYSTEMLK",
    metaDescription: "SEO and analytics in Sri Lanka: keyword research, on-page SEO, speed optimisation and Google Analytics setup to help customers find you.",
    h1: "SEO & analytics services in Sri Lanka",
    intro: [
      "Which searches bring people to your site? Which pages lead to calls or enquiries? We set up analytics so you can follow both.",
      "We review search terms, page titles, content and loading times. Then we show you what changed and which pages could use more work.",
    ],
    includes: [
      { title: "Keyword research", desc: "Find the searches your customers make before they buy." },
      { title: "On-page SEO", desc: "Titles, descriptions, headings and content structured for Google." },
      { title: "Speed optimisation", desc: "Faster pages rank better and convert more visitors." },
      { title: "Google Analytics setup", desc: "Track visitors, sources and enquiries properly." },
      { title: "Search Console", desc: "Monitor indexing, search queries and technical issues." },
      { title: "Reporting", desc: "Clear reports on traffic and what to improve next." },
    ],
    idealFor: ["Businesses with a website that gets no traffic", "Local businesses wanting to appear in local searches", "New websites that need a strong start", "Anyone who wants to measure results"],
    faqs: [
      { q: "How long does SEO take to show results?", a: "SEO builds over time. Technical fixes can help within weeks, while rankings for competitive searches usually take a few months." },
      { q: "Is SEO included with your websites?", a: "Every website includes SEO foundations. Our Pro package adds advanced SEO, Google Analytics and speed optimisation." },
      { q: "Can you improve SEO on a site you didn't build?", a: "Yes. We'll audit it and recommend the changes that will make the biggest difference." },
    ],
    related: ["websites", "hosting-maintenance", "ecommerce"],
  },
};
