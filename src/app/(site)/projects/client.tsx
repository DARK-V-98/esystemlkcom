"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import Phone from "@/components/studio/Phone";
import Studio from "@/components/studio/Studio";
import s from "@/components/studio/studio.module.css";

const stories = [
  [
    "Which exam should I prepare for?",
    "Students can start with a class, try a mock test or go straight to practice.",
  ],
  [
    "How did I do on my last test?",
    "Learners can check their results in the same place they practise reading and listening.",
  ],
  [
    "Can I fit practice into a short break?",
    "The app offers a single question as well as a longer mock test.",
  ],
  [
    "How does my answer sound?",
    "Learners can record a response and play it back while the question is still fresh.",
  ],
  [
    "What if I don’t know who to hire?",
    "Customers can describe a job and let providers respond, or browse local listings themselves.",
  ],
  [
    "What will it cost to send this parcel?",
    "A sender can check the delivery fee before booking, then return to track the parcel.",
  ],
  [
    "Which vehicle will fit our group?",
    "Visitors can look through the fleet before asking for a trip price.",
  ],
];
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
  const [filter, category] = useState("All");
  const available = reel
    .map((_, i) => i)
    .filter((i) => filter === "All" || reel[i][1].split(" / ").includes(filter));
  function cycle(direction: number) {
    set(available[(available.indexOf(index) + available.length + direction) % available.length]);
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (embedded && !document.querySelector("#portfolio.front")) return;
      if ((e.target instanceof Element && e.target.closest("input,select,textarea")) || e.altKey)
        return;
      if (["ArrowLeft", "ArrowRight"].includes(e.key)) cycle(e.key === "ArrowLeft" ? -1 : 1);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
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
          if (Math.abs(dx) > 65) cycle(Math.sign(dx));
        }}
      >
        <div key={index} data-stage="" className={s.stage} aria-live="polite">
          <div>
            <small>
              0{available.indexOf(index) + 1} / 0{available.length} {kind}
            </small>
            <h1>{name}</h1>
            <select
              className={s.projectFilter}
              aria-label="Filter projects"
              value={filter}
              onChange={(e) => {
                const value = e.target.value;
                category(value);
                set(value === "All" ? 0 : reel.findIndex((r) => r[1].split(" / ").includes(value)));
              }}
            >
              {[
                "All",
                "Web",
                "Mobile",
                "Education",
                "Exam practice",
                "Marketplace",
                "Logistics",
                "Travel",
              ].map((v) => (
                <option key={v} value={v}>
                  {v === "All" ? "All projects" : v}
                </option>
              ))}
            </select>
            <p>{copy}</p>
            <details className={s.story}>
              <summary>{stories[index][0]}</summary>
              <p>{stories[index][1]}</p>
              <a href={embedded ? "#quote" : "/quote"}>Tell us about your project ↗</a>
            </details>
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
          <button aria-label="Previous project" onClick={() => cycle(-1)}>
            <ArrowLeft />
          </button>
          <div>
            {reel.map(
              ([n, k, , img], i) =>
                available.includes(i) && (
                  <button key={k} aria-pressed={index === i} onClick={() => set(i)}>
                    {img ? n : k.split(" / ")[1] + " app"}
                  </button>
                ),
            )}
          </div>
          <button aria-label="Next project" onClick={() => cycle(1)}>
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
