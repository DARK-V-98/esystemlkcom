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
    metaDescription: "Fast, mobile-first business websites built in Sri Lanka. SEO-ready, hosted and maintained for life at no extra cost. From Rs 35,000.",
    h1: "Business website development in Sri Lanka",
    intro: [
      "Your website is often the first thing a customer sees. We design and build fast, mobile-first websites that explain what you do clearly, build trust and turn visitors into calls, WhatsApp messages and enquiries.",
      "Every site is built to load quickly, look right on every phone and be ready for Google from day one — and every package includes lifetime free maintenance, so you're never left with a site nobody looks after.",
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
      "Sell online with a store that's simple for customers and simple for you to run. We build e-commerce websites with online payments, product and stock management and order tracking in one place.",
      "We integrate local payment gateways such as PayHere, set up your products and make sure checkout works smoothly on mobile — where most of your customers will buy.",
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
      "When an off-the-shelf tool doesn't fit how your business works, we build one that does. Booking systems, client portals, internal tools and dashboards — designed around your real workflow.",
      "We build with modern, proven technology such as React, Next.js and Node.js, so your app is fast, secure and easy to extend as your business grows.",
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
      "If your team runs the business on spreadsheets, paper and a handful of disconnected apps, a custom system can bring it all together. We build software that manages your operations, people and data in one place.",
      "We start by understanding how your business actually works, then design a system around it — with the right access for every user, integrations with the tools you already use and reports that help you decide faster.",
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
      "Put your business in your customers' pockets. We build mobile apps for customers and staff that connect to the same data and dashboard as your website and business systems.",
      "Whether it's ordering, bookings, a loyalty programme or a tool for your field team, we design apps that are simple to use and easy to keep up to date.",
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

  "whatsapp-automation": {
    seoTitle: "WhatsApp Automation for Business Sri Lanka | EBOT",
    metaDescription: "EBOT WhatsApp automation: instant auto-replies, QR linking, a business dashboard, scheduling and analytics. Built by ESYSTEMLK in Sri Lanka.",
    h1: "WhatsApp automation for businesses in Sri Lanka",
    intro: [
      "Your customers already message you on WhatsApp. EBOT, our WhatsApp automation system, answers them instantly — day or night — and hands the conversation to your team when a person is needed.",
      "Link your number with a quick QR scan, set up replies and broadcasts from a simple dashboard and see every chat, lead and order in one place.",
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
      "A strong brand makes a small business look established and a new product look trustworthy. We design logos, brand identities and the interfaces of websites and apps.",
      "From a quick starter logo to a complete branding suite with guidelines, templates and social media kits, we give you files you can use everywhere.",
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
      "A website isn't finished when it launches. It needs secure hosting, updates, backups and someone to call when something goes wrong. That's what we provide — and maintenance is free for life on every package.",
      "We handle your domain registration, SSL certificate and hosting end to end, monitor uptime and keep everything patched. Your hosting and domain stay yours and can be transferred any time.",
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
      "A great website only helps if people can find it. We improve how your site appears on Google with keyword research, on-page SEO and speed optimisation — then set up analytics so you can see what's working.",
      "We focus on the searches your customers actually make, and we explain results in plain language rather than jargon.",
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
