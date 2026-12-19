"use client";

import { Navbar } from "@/components/home/Navbar";
import { Footer, Process, WhatsAppFab } from "@/components/home/Sections";
import { ServicesDetailed, EstimateBand, Industries } from "@/components/home/Detail";

export default function ServicesIndex() {
  return (
    <div className="site-bg text-foreground">
      <Navbar />
      <main className="pt-16">
        <h1 className="sr-only">Software and web development services in Sri Lanka</h1>
        <ServicesDetailed />
        <EstimateBand />
        <Industries />
        <Process />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
