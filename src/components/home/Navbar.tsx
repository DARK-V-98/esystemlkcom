import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, Menu, X, ChevronDown, MessageSquare, MonitorSmartphone, LayoutDashboard, Store, Wrench,
  type LucideIcon,
} from "lucide-react";
import { SERVICES } from "@/data/services";

type MenuItem = { icon: LucideIcon; title: string; desc: string; href: string };

const PRODUCTS: MenuItem[] = [
  { icon: MessageSquare, title: "EBOT", desc: "WhatsApp automation for businesses", href: "/#ebot" },
  { icon: MonitorSmartphone, title: "MIRRA", desc: "Android screen mirroring for streamers", href: "/mirra" },
  { icon: LayoutDashboard, title: "ESYSTEMLK Hub", desc: "One dashboard for all your systems", href: "https://cs.esystemlk.com" },
  { icon: Store, title: "Store", desc: "Software, apps & templates", href: "/store" },
  { icon: Wrench, title: "Free tools", desc: "25+ free in-browser tools", href: "/tools" },
];

const SERVICE_ITEMS: MenuItem[] = SERVICES.map((s) => ({
  icon: s.icon, title: s.title, desc: s.points[0], href: `/services/${s.slug}`,
}));

const MENUS = { services: SERVICE_ITEMS, products: PRODUCTS } as const;
type MenuKey = keyof typeof MENUS;

const NAV: ({ label: string; menu: MenuKey } | { label: string; href: string })[] = [
  { label: "Services", menu: "services" },
  { label: "Products", menu: "products" },
  { label: "Work", href: "/projects" },
  { label: "Industries", href: "/#industries" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

const isExternal = (href: string) => href.startsWith("http");

/* ── Wordmark logotype — no icon, pure typography ── */
export function Logotype({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: "text-lg tracking-[-0.04em]",
    md: "text-xl tracking-[-0.04em]",
    lg: "text-3xl tracking-[-0.05em]",
  };
  return (
    <a href="/" className={`font-display font-black ${sizes[size]} select-none`}>
      <span className="text-foreground">ESYSTEM</span>
      <span className="bg-gradient-to-r from-[#2563ff] to-[#7c5cff] bg-clip-text text-transparent">LK</span>
      <span className="ml-1 inline-block w-1.5 h-1.5 rounded-full align-middle mb-1 bg-gradient-to-br from-[#2563ff] to-[#7c5cff] shadow-[0_0_8px_rgba(124,92,255,0.6)]" />
    </a>
  );
}

function MenuLink({ item, onClick }: { item: MenuItem; onClick?: () => void }) {
  return (
    <a
      href={item.href}
      onClick={onClick}
      target={isExternal(item.href) ? "_blank" : undefined}
      rel={isExternal(item.href) ? "noopener noreferrer" : undefined}
      className="group flex items-start gap-3 rounded-xl p-3 hover:bg-[#f4f6ff] transition"
    >
      <span className="icon-circle !w-10 !h-10 shrink-0 transition-transform group-hover:scale-110">
        <item.icon className="w-[18px] h-[18px]" />
      </span>
      <span>
        <span className="block text-sm font-semibold text-foreground group-hover:text-neon transition">{item.title}</span>
        <span className="block text-xs text-text-muted mt-0.5">{item.desc}</span>
      </span>
    </a>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<MenuKey | null>(null);
  const [mobileMenu, setMobileMenu] = useState<MenuKey | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const close = () => {
    setMenu(null);
    setOpen(false);
  };

  return (
    <header
      onPointerLeave={() => setMenu(null)}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || menu
          ? "bg-white/85 backdrop-blur-xl backdrop-saturate-150 border-b border-border/80 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.12)]"
          : "bg-white/70 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Logotype />

        <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
          {NAV.map((l) =>
            "menu" in l ? (
              <button
                key={l.label}
                aria-expanded={menu === l.menu}
                aria-haspopup="true"
                onPointerEnter={() => setMenu(l.menu)}
                onClick={() => setMenu(menu === l.menu ? null : l.menu)}
                className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${menu === l.menu ? "text-foreground bg-[#f4f6ff]" : "text-text-secondary hover:text-foreground"}`}
              >
                {l.label}
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${menu === l.menu ? "rotate-180" : ""}`} />
              </button>
            ) : (
              <a
                key={l.label}
                href={l.href}
                onPointerEnter={() => setMenu(null)}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-text-secondary hover:text-foreground transition-colors"
              >
                {l.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a href="/#estimate" className="group hidden sm:inline-flex items-center gap-1.5 btn-primary rounded-lg px-5 py-2 text-sm font-semibold">
            Free estimate
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <button
            className="lg:hidden p-2 rounded-md text-foreground"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop mega menu */}
      <AnimatePresence>
        {menu && (
          <motion.div
            key={menu}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
            className="hidden lg:block absolute inset-x-0 top-full border-b border-border bg-white shadow-[0_30px_60px_-30px_rgba(15,23,42,0.25)]"
          >
            <div className="mx-auto max-w-7xl px-8 py-8 grid grid-cols-[1fr_280px] gap-8">
              <div className={`grid gap-1 ${menu === "services" ? "grid-cols-3" : "grid-cols-2"}`}>
                {MENUS[menu].map((item) => <MenuLink key={item.title} item={item} onClick={close} />)}
              </div>
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#2563ff] to-[#7c5cff] p-6 text-white">
                <div aria-hidden className="absolute inset-0 halftone opacity-30" />
                <div className="relative">
                  <div className="text-xs font-semibold uppercase tracking-widest text-white/70">Free estimate</div>
                  <div className="mt-2 font-display font-bold text-xl leading-snug">Not sure what you need?</div>
                  <p className="mt-2 text-sm text-white/80">Tell us your goal — we'll recommend the right solution and a clear quote.</p>
                  <a href="/#estimate" onClick={close} className="group mt-5 inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#2563ff]">
                    Get started <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden border-t border-border bg-white max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-4 py-4 flex flex-col gap-1">
            {NAV.map((l) =>
              "menu" in l ? (
                <div key={l.label}>
                  <button
                    onClick={() => setMobileMenu(mobileMenu === l.menu ? null : l.menu)}
                    aria-expanded={mobileMenu === l.menu}
                    className="w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm font-semibold text-foreground hover:bg-[#f4f6ff]"
                  >
                    {l.label}
                    <ChevronDown className={`w-4 h-4 transition-transform ${mobileMenu === l.menu ? "rotate-180" : ""}`} />
                  </button>
                  {mobileMenu === l.menu && (
                    <div className="pl-1 pb-2">
                      {MENUS[l.menu].map((item) => <MenuLink key={item.title} item={item} onClick={close} />)}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={close}
                  className="px-3 py-3 rounded-lg text-sm font-semibold text-foreground hover:bg-[#f4f6ff] transition-colors"
                >
                  {l.label}
                </a>
              ),
            )}
            <a href="/#estimate" onClick={close} className="mt-3 btn-primary rounded-lg px-4 py-3 text-sm font-semibold text-center">
              Get a free estimate
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
