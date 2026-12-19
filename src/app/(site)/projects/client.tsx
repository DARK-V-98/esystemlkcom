"use client";

import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Sections";
import { ProjectCard } from "@/components/home/Sections";
import { PROJECTS } from "@/data/projects";
import { FadeIn } from "@/components/home/Section";

export default function ProjectsPage() {
  return (
    <div className="site-bg text-foreground min-h-screen">
      <Navbar />
      <main className="pt-36 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-secondary border border-neon/30 text-neon text-xs font-bold uppercase tracking-widest mb-4">
              Our Work
            </span>
            <h1 className="font-display font-black text-4xl lg:text-5xl tracking-tight text-foreground">
              A bit of our work
            </h1>
            <p className="mt-3 text-text-secondary max-w-xl">
              Not everything — just some of the sites and systems we've put out there.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {PROJECTS.map((p) => (
              <FadeIn key={p.url}>
                <ProjectCard name={p.name} url={p.url} />
              </FadeIn>
            ))}
          </div>

          <div className="mt-14 text-center">
            <a
              href="/#contact"
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-7 py-3 font-semibold"
            >
              Start your project →
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
