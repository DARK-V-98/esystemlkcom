"use client";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { House, BookOpen, ClipboardList, ChartNoAxesColumn, ChevronLeft, Mic } from "lucide-react";
import { pickChoice, type Answers } from "./paper";
import { wordsOf } from "./words";
import { scoreWfd } from "./wfd";
import s from "./practice.module.css";

// Adapted from the two Expo home tabs and SmartLabs src/ui/skills.ts.
const ielts = ["Listening", "Reading", "Writing", "Speaking", "Mock tests", "My results"];
const pte = ["Speaking", "Writing", "Reading", "Listening", "Mock tests", "Level test"];
const transcript = "The university library will open at nine on Monday.";
const passage =
  "On weekdays, the campus café serves breakfast and lunch. On Saturdays it serves lunch only. The café is closed on Sundays.";
const meals = ["Breakfast", "Lunch", "Dinner"];
const times = ["Eight", "Nine", "Ten"];
type Attempt = { title: string; detail: string; answer: string };

function Recorder({ save }: { save: () => void }) {
  const [state, set] = useState("Start recording"),
    [url, show] = useState("");
  const rec = useRef<MediaRecorder | null>(null);
  useEffect(() => {
    let active = true,
      src = "",
      stream: MediaStream | undefined,
      timer: number | undefined;
    const start = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!active) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        const r = new MediaRecorder(stream);
        rec.current = r;
        const chunks: Blob[] = [];
        r.ondataavailable = (e) => chunks.push(e.data);
        r.onstop = () => {
          stream?.getTracks().forEach((t) => t.stop());
          window.clearTimeout(timer);
          if (active) {
            if (src) URL.revokeObjectURL(src);
            src = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
            show(src);
            set("Record again");
          }
        };
        r.start();
        set("Stop recording");
        timer = window.setTimeout(() => {
          if (r.state === "recording") r.stop();
        }, 30000);
      } catch {
        stream?.getTracks().forEach((t) => t.stop());
        if (active) set("Mic unavailable · Retry");
      }
    };
    const node = trigger.current!;
    function toggle() {
      if (rec.current?.state === "recording") {
        rec.current.stop();
        return;
      }
      set("Waiting…");
      void start();
    }
    node.addEventListener("click", toggle);
    const panel = node.closest("#portfolio");
    function stop() {
      if (rec.current?.state === "recording") rec.current.stop();
    }
    panel?.addEventListener("leave-preview", stop);
    return () => {
      active = false;
      node.removeEventListener("click", toggle);
      panel?.removeEventListener("leave-preview", stop);
      window.clearTimeout(timer);
      if (rec.current?.state === "recording") rec.current.stop();
      stream?.getTracks().forEach((t) => t.stop());
      if (src) URL.revokeObjectURL(src);
    };
  }, []);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <div>
        Up to 30 seconds. Audio stays on this device and is discarded when you leave this exercise.
      </div>
      <button ref={trigger} disabled={state === "Waiting…"} className={s.action}>
        <Mic size={16} />
        {state}
      </button>
      {url && state === "Record again" && (
        <>
          <audio controls src={url} />
          <button onClick={save}>Finish practice</button>
        </>
      )}
    </>
  );
}

export default function Phone({ app }: { app: "ielts" | "pte" }) {
  const blue = app === "pte",
    tiles = blue ? pte : ielts,
    icons = blue
      ? ["speaking", "practice", "skimming", "listening", "mock-tests", "level-results"]
      : ["listening", "reading", "writing", "speaking", "mocks", "results"];
  const [page, go] = useState("Home"),
    [answer, type] = useState(""),
    [picked, select] = useState<Answers>({}),
    [history, store] = useState<Attempt[]>([]),
    [mock, stage] = useState<number | null>(null);
  const result = blue ? "Progress" : "My results",
    reading = page === "Reading",
    writing = page === "Writing",
    dictation = blue && page === "Listening";
  const titles: Record<string, string> = {
    Speaking: blue ? "Read Aloud" : "Speaking Part 1",
    Writing: blue ? "Summarize Written Text" : "Writing Task 2",
    Reading: blue ? "Multiple Choice" : "Choose TWO",
    Listening: blue ? "Write From Dictation" : "Listening Part 1",
  };
  function navigate(next: string, step: number | null = null) {
    go(next);
    stage(step);
    type("");
    select({});
  }
  function finish(detail: string, response = "") {
    store([{ title: titles[page], detail, answer: response }, ...history]);
    navigate(mock === 1 ? "Listening" : "Review", mock === 1 ? 2 : null);
  }
  const options = reading ? meals : times,
    multi = reading && !blue;
  const chosen = Object.values(picked).filter(Boolean);
  function submit() {
    if (writing) {
      const n = wordsOf(answer);
      finish(
        n +
          " words · " +
          (blue
            ? n < 5 || n > 75
              ? "Aim for 5–75 words."
              : "Within the word range."
            : n < 250
              ? "Add " + (250 - n) + " words to reach 250."
              : "Word target reached."),
        answer,
      );
      return;
    }
    if (dictation) {
      const r = scoreWfd(transcript, answer);
      finish(
        r.correctWords + "/" + r.totalWords + " words · " + r.accuracy + "% · " + transcript,
        answer,
      );
      return;
    }
    const expected = multi ? meals.slice(0, 2) : [reading ? "Lunch" : "Nine"];
    finish(
      (expected.every((v) => chosen.includes(v)) ? "Correct" : "Try again") +
        " · " +
        expected.join(" and "),
      chosen.join(", "),
    );
  }
  const home = page === "Home",
    practice = home || page === "Practice";
  return (
    <div
      className={s.device}
      data-app={app}
      data-lenis-prevent=""
      role="region"
      aria-label={app.toUpperCase() + " practice demo"}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <div className={s.camera} />
      <div key={page} className={s.screen}>
        <div className={s.head}>
          {!home && (
            <button aria-label="Back home" onClick={() => navigate("Home")}>
              <ChevronLeft size={17} />
            </button>
          )}
          <strong>{home ? "Hello, Nimal" : page}</strong>
          <b>{app.toUpperCase()}</b>
        </div>
        {practice && (
          <>
            {home && <div className={s.sub}>SmartLabs / Practice demo</div>}
            <div className={s.tiles}>
              {tiles.slice(0, home ? 6 : 4).map((t, i) => (
                <button key={t} onClick={() => navigate(t)}>
                  <Image
                    unoptimized
                    width={36}
                    height={36}
                    alt=""
                    src={"/work/practice/" + app + "-" + icons[i] + (blue ? ".webp" : ".png")}
                  />
                  {t}
                </button>
              ))}
            </div>
            <button className={s.progress} onClick={() => navigate(result)}>
              <b>{history.length} completed</b>
              <span>View {result.toLowerCase()} →</span>
              <progress max={4} value={new Set(history.map((x) => x.title)).size} />
              Skills practised · {new Set(history.map((x) => x.title)).size} / 4
            </button>
            <strong>Up next</strong>
            <button className={s.card} onClick={() => navigate(blue ? "Listening" : "Reading")}>
              {blue ? "Write From Dictation" : "Reading · Choose TWO"} →
            </button>
          </>
        )}
        {page === "Mock tests" && (
          <div className={s.card}>
            <strong>Mini mock test</strong>Answer one reading and one listening question. Review
            both answers at the end.
            <button className={s.action} onClick={() => navigate("Reading", 1)}>
              Start test
            </button>
          </div>
        )}
        {page === "Level test" && (
          <div className={s.card}>
            Try a reading question to check your comprehension.
            <button className={s.action} onClick={() => navigate("Reading")}>
              Start level check
            </button>
          </div>
        )}
        {titles[page] && (
          <div className={s.card}>
            {mock && <b>Mini mock · {mock}/2</b>}
            <strong>{titles[page]}</strong>
            {page === "Speaking" ? (
              <>
                {blue ? passage : "Describe your favourite place to study. Why do you like it?"}
                <Recorder save={() => finish("Speaking practice completed")} />
              </>
            ) : (
              <>
                {reading && (
                  <>
                    {passage}
                    <b>
                      {multi
                        ? "Which two meals are served on weekdays?"
                        : "What is served on Saturday?"}
                    </b>
                  </>
                )}
                {page === "Listening" && (
                  <>
                    <audio controls src="/work/practice/library.wav" />
                    {dictation ? "Type the sentence you hear." : "What time will the library open?"}
                  </>
                )}
                {writing && (
                  <>
                    {blue
                      ? passage + " Summarize in one sentence."
                      : "Should public transport be free for students? Give reasons and examples."}
                  </>
                )}
                {writing || dictation ? (
                  <>
                    <textarea
                      aria-label="Your answer"
                      placeholder="Your answer"
                      rows={4}
                      maxLength={writing ? 4000 : 240}
                      value={answer}
                      onChange={(e) => type(e.target.value)}
                    />
                    {wordsOf(answer)} words
                  </>
                ) : (
                  options.map((v) => (
                    <button
                      key={v}
                      aria-pressed={chosen.includes(v)}
                      onClick={() => {
                        const change = pickChoice(
                          { multi, q: multi ? [1, 2] : [1], text: [], opts: [] },
                          picked,
                          v,
                        );
                        if (change) select({ ...picked, [change.q]: change.v });
                      }}
                    >
                      {v}
                    </button>
                  ))
                )}
                <button
                  className={s.action}
                  disabled={
                    writing || dictation ? !answer.trim() : chosen.length !== (multi ? 2 : 1)
                  }
                  onClick={submit}
                >
                  {mock === 1 ? "Next question" : "Submit"}
                </button>
              </>
            )}
          </div>
        )}
        {(page === result || page === "Review") && (
          <>
            {!history.length && "Complete a practice activity to see your results."}
            {history.map((x, i) => (
              <div className={s.card} key={i}>
                <strong>{x.title}</strong>
                {x.answer && <span>Your answer · {x.answer}</span>}
                <b>{x.detail}</b>
              </div>
            ))}
            <button className={s.action} onClick={() => navigate("Practice")}>
              More practice
            </button>
            {!!history.length && (
              <button
                onClick={() => {
                  store([]);
                  navigate("Home");
                }}
              >
                Reset sample
              </button>
            )}
          </>
        )}
      </div>
      <div className={s.bar}>
        {[House, BookOpen, ClipboardList, ChartNoAxesColumn].map((Icon, i) => {
          const label = ["Home", "Practice", "Mock tests", result][i];
          return (
            <button
              key={label}
              aria-current={page === label ? "page" : undefined}
              onClick={() => navigate(label)}
            >
              <Icon size={16} />
              {["Home", "Practice", "Tests", blue ? "Progress" : "Results"][i]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
