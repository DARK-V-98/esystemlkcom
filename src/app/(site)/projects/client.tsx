"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import Phone from "@/components/studio/Phone";
import Studio from "@/components/studio/Studio";
import s from "@/components/studio/studio.module.css";

const reel = [
  [
    "SmartLabs",
    "Education / Web",
    "A student choosing between IELTS and PTE can explore classes, find mock tests and sign in to practise.",
    "smartlabs",
  ],
  [
    "SmartLabs IELTS",
    "Exam practice / Web",
    "A separate home for IELTS practice. Learners can compare plans, work through listening and reading tests and see their results.",
    "ielts",
  ],
  [
    "SmartLabs IELTS",
    "Mobile / IELTS",
    "Try a reading question, write a response or take a two-part mini mock test. Review your answers in My results.",
    "",
  ],
  [
    "SmartLabs PTE",
    "Mobile / PTE",
    "Try Listening to test your dictation accuracy, or open Speaking to record and replay a Read Aloud response.",
    "",
  ],
  [
    "Needlyy",
    "Marketplace / Web",
    "A customer can browse local professionals or post a job. Providers can list their services on the same platform.",
    "needlyy",
  ],
  [
    "FlyCargo Lanka",
    "Logistics / Web",
    "From checking the delivery fee to booking a courier and tracking a parcel, the whole journey starts on one screen.",
    "flycargo",
  ],
  [
    "Josh Tours",
    "Travel / Web",
    "Travellers can explore the fleet and request a quote for their trip.",
    "josh",
  ],
];
export default function Client({ embedded = false }: { embedded?: boolean }) {
  const [index, set] = useState(0),
    [query, search] = useState("");
  const touch = useRef(0);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (embedded && !document.querySelector("#portfolio.front")) return;
      if ((e.target instanceof Element && e.target.closest("input,select,textarea")) || e.altKey)
        return;
      if (["ArrowLeft", "ArrowRight"].includes(e.key))
        set((i) => (i + reel.length + (e.key === "ArrowLeft" ? -1 : 1)) % reel.length);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [embedded]);
  const [name, kind, copy, pic] = reel[index],
    site = PROJECTS.find((p) => p.name === name);
  const matches = PROJECTS.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <Studio embedded={embedded} active="projects">
      <section
        aria-label="Selected projects"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = touch.current - e.changedTouches[0].clientX;
          if (Math.abs(dx) > 65) set((index + reel.length + Math.sign(dx)) % reel.length);
        }}
      >
        <div key={index} data-stage="" className={s.stage} aria-live="polite">
          <div>
            <small>
              0{index + 1} / 0{reel.length} {kind}
            </small>
            <h1>{name}</h1>
            <p>{copy}</p>
            {pic && site ? (
              <a className={s.primary} target="_blank" rel="noreferrer" href={site.url}>
                Visit website <ArrowUpRight />
              </a>
            ) : (
              <em>Live sample · resets on exit</em>
            )}
          </div>
          <div className={s.orbit}>
            {pic ? (
              <a
                href={"/work/" + pic + ".jpg"}
                target="_blank"
                rel="noreferrer"
                aria-label={"Expand " + name}
              >
                <Image
                  unoptimized
                  priority={!embedded}
                  width={1360}
                  height={860}
                  src={"/work/" + pic + ".jpg"}
                  alt={name + " website preview"}
                />
              </a>
            ) : (
              <Phone app={kind.endsWith("PTE") ? "pte" : "ielts"} />
            )}
          </div>
        </div>
        <div className={s.controls}>
          <button
            aria-label="Previous project"
            onClick={() => set((index + reel.length - 1) % reel.length)}
          >
            <ArrowLeft />
          </button>
          <div>
            {reel.map(([n, k, , img], i) => (
              <button key={k} aria-pressed={index === i} onClick={() => set(i)}>
                {img ? n : k.split(" / ")[1] + " app"}
              </button>
            ))}
          </div>
          <button aria-label="Next project" onClick={() => set((index + 1) % reel.length)}>
            <ArrowRight />
          </button>
        </div>
      </section>
      {embedded ? (
        <a className={s.archiveLink} href="/projects#archive">
          Search all websites ↗
        </a>
      ) : (
        <section id="archive" className={s.archive}>
          <h2>Website archive</h2>
          <input
            placeholder="Find a project"
            aria-label="Find a project"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          {matches.map((p) => (
            <a key={p.url} href={p.url} target="_blank" rel="noreferrer">
              {p.name}
              <ArrowUpRight />
            </a>
          ))}
          {!matches.length && <p>No matching projects</p>}
        </section>
      )}
    </Studio>
  );
}
