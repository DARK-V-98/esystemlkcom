"use client";

import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Sections";
import { ArrowRight } from "lucide-react";
import { TOOLS } from "@/data/tools";

export default function ToolsIndex() {
  return (
    <div className="site-bg text-foreground min-h-screen">
      <Navbar />
      <main className="pt-36 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="inline-block px-3 py-1 rounded-full bg-secondary border border-neon/30 text-neon text-xs font-bold uppercase tracking-widest mb-4">
              Free Tools
            </span>
            <h1 className="font-display font-black text-4xl lg:text-5xl tracking-tight text-foreground">
              Tools that actually{" "}
              <span
                style={{
                  background: "linear-gradient(90deg,#7138e6,#aca1ff)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                save you time
              </span>
            </h1>
            <p className="mt-4 text-text-secondary max-w-xl mx-auto">
              All tools run in your browser — nothing is uploaded to any server. Free, private, no
              account needed.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {TOOLS.map((t) => {
              const Icon = t.icon;
              return (
                <a
                  key={t.slug}
                  href={`/tools/${t.slug}`}
                  className="card-neon rounded-2xl p-6 flex flex-col group hover:-translate-y-1 transition-all duration-200 hover:shadow-[0_8px_30px_rgba(109,53,255,0.15)]"
                >
                  <span className="icon-circle">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h2 className="mt-4 font-display font-bold text-foreground group-hover:text-neon transition">
                    {t.title}
                  </h2>
                  <p className="text-sm text-text-secondary mt-1 leading-relaxed flex-1">
                    {t.desc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {t.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2 py-0.5 rounded-full bg-bg-blue text-neon font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-neon text-sm font-semibold">
                    Open tool <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
