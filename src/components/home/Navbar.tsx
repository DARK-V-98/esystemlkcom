import { Logo } from "@/components/logo/Logo";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { WHATSAPP } from "@/data/contact";
import { NAV } from "@/data/nav";

/** Same floating header as the homepage and /pricing, rebuilt with Tailwind for these pages. */
export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-3 sm:top-5 z-50">
      <div className="relative mx-auto flex h-[58px] sm:h-[62px] w-[min(94%,1380px)] items-center justify-between gap-4 rounded-full border border-border bg-[#090a1ff2] pl-5 sm:pl-7 pr-2">
        <a
          href="/"
          className="flex items-center font-display font-bold text-lg tracking-[-0.05em] text-foreground"
        >
          <Logo />
          <span>
            ESYSTEM<span className="text-neon">LK</span>
          </span>
        </a>
        <nav
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} absolute inset-x-[3%] top-[110%] flex-col gap-5 rounded-3xl border border-border bg-[#0c0d27fa] p-6 lg:static lg:flex lg:flex-row lg:gap-3 xl:gap-6 lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {NAV.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="text-sm text-[#e4e2f5] transition-colors hover:text-neon"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi ESYSTEMLK, I would like to start a project.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-3 text-[13px] font-semibold"
          >
            Start a project <ArrowUpRight className="w-4 h-4" aria-hidden />
          </a>
          <button
            type="button"
            className="p-3 text-foreground lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
