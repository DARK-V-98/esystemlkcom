// Writes public/sitemap.xml from the real routes, so new tools and service pages are never missed.
// Runs automatically before `npm run build` (see "prebuild" in package.json).
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://www.esystemlk.com";

const STATIC = ["/", "/services", "/projects", "/quote", "/playground", "/pricing", "/tools", "/store", "/mirra", "/kinolayer", "/kinotill", "/privacy-policy", "/terms", "/refund-policy"];

const services = [...readFileSync(join(root, "src/data/services.ts"), "utf8").matchAll(/slug: "([^"]+)"/g)].map(
  (m) => `/services/${m[1]}`,
);

const tools = readdirSync(join(root, "src/app/(site)/tools"), { withFileTypes: true })
  .filter((f) => f.isDirectory())
  .map((f) => `/tools/${f.name}`);

if (services.length === 0) throw new Error("sitemap: no services found in src/data/services.ts");

const lastmod = new Date().toISOString().slice(0, 10);
const urls = [...STATIC, ...services, ...tools];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n")}
</urlset>
`;

writeFileSync(join(root, "public/sitemap.xml"), xml);
console.log(`sitemap: ${urls.length} URLs (${services.length} services, ${tools.length} tools)`);
