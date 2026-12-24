"use client";
import { useEffect, useState } from "react";
import Studio from "@/components/studio/Studio";
import s from "@/components/studio/studio.module.css";
import { PRICE_GROUPS } from "@/data/pricing";
import { WHATSAPP } from "@/data/contact";
const extras = ["Android app", "iOS app", "Digital marketing", "Custom integration"];
export default function Client({ embedded = false }: { embedded?: boolean }) {
  const [currency, set] = useState<"usd" | "lkr">("lkr"),
    [chosen, pick] = useState<Record<string, string>>({}),
    [extra, toggle] = useState<string[]>([]),
    [notes, write] = useState(""),
    [date, when] = useState("");
  const [step, go] = useState(0);
  const [topic, describe] = useState("");
  const [budget, limit] = useState("");
  const [contact, reply] = useState("");
  const [ready, loaded] = useState(false);
  useEffect(() => {
    function connect() {
      const demo = embedded
        ? document.getElementById("quote")?.dataset.topic
        : new URLSearchParams(location.search).get("demo");
      if (demo) {
        describe(demo.slice(0, 60));
        go(0);
      }
    }
    try {
      const saved = JSON.parse(localStorage.getItem("es-estimate-v1") || "null");
      if (saved && Array.isArray(saved.extra) && saved.chosen) {
        pick(saved.chosen);
        toggle(saved.extra.filter((item: string) => extras.includes(item)));
        set(saved.currency === "usd" ? "usd" : "lkr");
        when(saved.date);
        describe(saved.topic);
      }
    } catch {
      /* Storage may be disabled. Keep the estimate in memory. */
    }
    connect();
    loaded(true);
    window.addEventListener("briefchange", connect);
    return () => window.removeEventListener("briefchange", connect);
  }, [embedded]);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(
          "es-estimate-v1",
          JSON.stringify({ currency, chosen, extra, date, topic }),
        );
      } catch {
        /* Storage may be disabled. Keep the estimate in memory. */
      }
  }, [ready, currency, chosen, extra, date, topic]);
  const money = (n: number) => currency.toUpperCase() + " " + n.toLocaleString("en-US");
  const tiers = PRICE_GROUPS.flatMap((g) => g.tiers.filter((t) => t.t === chosen[g.id]));
  const lines = [
    ...(topic ? ["Project · " + topic] : []),
    ...tiers.map((t) => t.t + " · " + money(t.price[currency])),
    ...extra.map((e) => e + " · To quote"),
  ];
  const total = tiers.length
    ? money(tiers.reduce((sum, t) => sum + t.price[currency], 0))
    : "To quote";
  const terms =
    "This is a starting price. We’ll confirm the work, timing and cost with you. Custom work and third-party fees are extra.";
  const body = [
    ...lines,
    "Package subtotal · " + total,
    date && "Target launch · " + date,
    budget && "Budget · " + budget,
    contact && "Reply to · " + contact,
    notes.trim(),
    terms,
  ]
    .filter(Boolean)
    .join("\n");
  const ref =
    "ES-" +
    Array.from(body)
      .reduce((n, c) => (31 * n + c.charCodeAt(0)) >>> 0, 17)
      .toString(36)
      .toUpperCase();
  return (
    <Studio embedded={embedded} active="quote">
      <div data-stage="" className={s.split}>
        <div>
          <small>Project estimate · {step + 1} / 5</small>
          <h1>
            {
              [
                "What are we building?",
                "What should it do?",
                "When do you need it?",
                "What’s your budget?",
                "How can we reach you?",
              ][step]
            }
          </h1>
          <progress max={5} value={step + 1} />
          {step === 0 && (
            <>
              <label>
                Project or demo
                <input
                  value={topic}
                  maxLength={60}
                  onChange={(e) => describe(e.target.value)}
                  placeholder="A booking app for my salon"
                />
              </label>
              <div className={s.choices}>
                {(["lkr", "usd"] as const).map((c) => (
                  <button key={c} aria-pressed={currency === c} onClick={() => set(c)}>
                    {c.toUpperCase()}
                  </button>
                ))}
              </div>
              {PRICE_GROUPS.map((g) => {
                const tier = g.tiers.find((t) => t.t === chosen[g.id]);
                return (
                  <label key={g.id}>
                    {g.label}
                    <select
                      value={chosen[g.id] || ""}
                      onChange={(e) => pick({ ...chosen, [g.id]: e.target.value })}
                    >
                      <option value="">No package</option>
                      {g.tiers.map((t) => (
                        <option value={t.t} key={t.t}>
                          {t.t} · {money(t.price[currency])}
                        </option>
                      ))}
                    </select>
                    {tier && (
                      <p>
                        {tier.blurb} · {tier.features.join(" / ")}
                      </p>
                    )}
                  </label>
                );
              })}
            </>
          )}
          {step === 1 && (
            <>
              <label>Custom work we’ll price separately</label>
              <div className={s.choices}>
                {extras.map((e) => (
                  <button
                    key={e}
                    aria-pressed={extra.includes(e)}
                    onClick={() =>
                      toggle(extra.includes(e) ? extra.filter((v) => v !== e) : [...extra, e])
                    }
                  >
                    {e}
                  </button>
                ))}
              </div>

              <label>
                What do you need help with?
                <textarea
                  maxLength={450}
                  value={notes}
                  onChange={(e) => write(e.target.value)}
                  placeholder="Tell us how your business works."
                />
              </label>
            </>
          )}
          {step === 2 && (
            <label>
              Preferred launch month, if you know it
              <input type="month" value={date} onChange={(e) => when(e.target.value)} />
            </label>
          )}
          {step === 3 && (
            <label>
              Rough budget, including currency
              <input
                placeholder="It’s fine to leave this open"
                maxLength={60}
                value={budget}
                onChange={(e) => limit(e.target.value)}
              />
            </label>
          )}
          {step === 4 && (
            <label>
              Email or phone number (optional)
              <input
                autoComplete="email"
                maxLength={120}
                value={contact}
                onChange={(e) => reply(e.target.value)}
              />
            </label>
          )}
          <div className={s.choices}>
            {step > 0 && <button onClick={() => go(step - 1)}>Back</button>}
            {step < 4 && (
              <button className={s.primary} onClick={() => go(step + 1)}>
                Continue →
              </button>
            )}
            <button
              onClick={() => {
                go(0);
                pick({});
                toggle([]);
                describe("");
                write("");
                when("");
                limit("");
                reply("");
                if (embedded) delete document.getElementById("quote")!.dataset.topic;
              }}
            >
              Clear draft
            </button>
          </div>
          <p>
            We remember your project, package choices and launch month on this device. Your contact
            details, budget and notes stay out of the saved draft.
          </p>
        </div>
        <article className={s.panel} aria-live="polite">
          <small>ESYSTEMLK / {ref}</small>
          <h2>Project estimate</h2>
          {lines.length || notes.trim() ? (
            <>
              {lines.map((l) => (
                <div key={l} className={s.row}>
                  {l}
                </div>
              ))}
              <p>Package subtotal</p>
              <h2>{total}</h2>
              {date && <p>Target launch · {date}</p>}
              <p>{notes}</p>
              {budget && <p>Budget · {budget}</p>}
              {contact && <p>Reply to · {contact}</p>}
              <p>{terms}</p>
              <p>www.esystemlk.com · +{WHATSAPP}</p>
              <div className={s.choices}>
                <button
                  onClick={() => {
                    sessionStorage.setItem("es-brief", ref + "\n" + body);
                    location.assign("/dashboard");
                  }}
                >
                  Save to client hub
                </button>
                <button onClick={() => window.print()}>Print / Save PDF</button>
                <a
                  className={s.primary}
                  target="_blank"
                  rel="noreferrer"
                  href={
                    "https://wa.me/" +
                    WHATSAPP +
                    "?text=" +
                    encodeURIComponent("Please confirm estimate " + ref + "\n" + body)
                  }
                >
                  Draft on WhatsApp ↗
                </a>
              </div>
            </>
          ) : (
            <p>Choose a package or describe your project to prepare a brief.</p>
          )}
        </article>
      </div>
    </Studio>
  );
}
