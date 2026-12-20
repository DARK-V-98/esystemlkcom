"use client";
import { useState } from "react";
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
  const money = (n: number) => currency.toUpperCase() + " " + n.toLocaleString("en-US");
  const tiers = PRICE_GROUPS.flatMap((g) => g.tiers.filter((t) => t.t === chosen[g.id]));
  const lines = [
    ...tiers.map((t) => t.t + " · " + money(t.price[currency])),
    ...extra.map((e) => e + " · To quote"),
  ];
  const total = tiers.length
    ? money(tiers.reduce((sum, t) => sum + t.price[currency], 0))
    : "To quote";
  const terms =
    "Indicative package prices only. Custom work and third-party fees are excluded. Scope, delivery and final price require confirmation.";
  const body = [
    ...lines,
    "Package subtotal · " + total,
    date && "Target launch · " + date,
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
          <small>Quotation builder</small>
          <h1>What are we building?</h1>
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
          <label>Priced after review</label>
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
            Preferred launch month
            <input type="month" value={date} onChange={(e) => when(e.target.value)} />
          </label>
          <label>
            Anything else?
            <textarea
              maxLength={450}
              value={notes}
              onChange={(e) => write(e.target.value)}
              placeholder="Tell us how your business works."
            />
          </label>
        </div>
        <article className={s.panel} aria-live="polite">
          <small>ESYSTEMLK / {ref}</small>
          <h2>Project estimate</h2>
          {lines.length ? (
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
            <p>Choose a package or service to prepare your estimate.</p>
          )}
        </article>
      </div>
    </Studio>
  );
}
