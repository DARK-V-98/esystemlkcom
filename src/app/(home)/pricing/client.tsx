"use client";

import { Logo } from "@/components/logo/Logo";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { animate } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { WHATSAPP } from "@/data/contact";
import { NAV } from "@/data/nav";
import { EXTRA_COSTS, PRICE_GROUPS, type Tier } from "@/data/pricing";
import css from "./pricing.module.css";

type Currency = "lkr" | "usd";

const money = (n: number, c: Currency) =>
  `${c === "lkr" ? "Rs " : "$"}${Math.round(n).toLocaleString("en-US")}`;
const whatsapp = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** Counts up to the price whenever its tab opens or the currency changes. */
function Price({
  value,
  currency,
  active,
}: {
  value: number;
  currency: Currency;
  active: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const run = animate(value * 0.35, value, {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        if (ref.current) ref.current.textContent = money(n, currency);
      },
    });
    return () => {
      run.stop();
      if (ref.current) ref.current.textContent = money(value, currency);
    };
  }, [value, currency, active]);
  return (
    <div className={css.price}>
      <span className={css.srOnly}>{money(value, currency)}</span>
      {/* key: React must not patch text the animation has rewritten */}
      <span key={currency} ref={ref} aria-hidden>
        {money(value, currency)}
      </span>
    </div>
  );
}

function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--x", `${x * 100}%`);
  el.style.setProperty("--y", `${y * 100}%`);
  el.style.setProperty("--ry", `${(x - 0.5) * 9}deg`);
  el.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
}

function untilt(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

function Card({
  tier,
  currency,
  active,
  i,
}: {
  tier: Tier;
  currency: Currency;
  active: boolean;
  i: number;
}) {
  return (
    <li className={css.slot} style={vars({ "--i": i })}>
      <article
        className={`${css.card} ${tier.popular ? css.popular : ""}`}
        onPointerMove={tilt}
        onPointerLeave={untilt}
      >
        {tier.popular && <span className={css.badge}>Most popular</span>}
        <h3>{tier.t}</h3>
        <p className={css.blurb}>{tier.blurb}</p>
        <div className={css.from}>Starting from</div>
        <Price value={tier.price[currency]} currency={currency} active={active} />
        <ul className={css.features}>
          {tier.features.map((f, n) => (
            <li key={f} style={vars({ "--n": n })}>
              <Check aria-hidden /> {f}
            </li>
          ))}
        </ul>
        <a
          className={`btn ${css.cta}`}
          href={whatsapp(
            `Hi ESYSTEMLK, I'm interested in the ${tier.t} package (from ${money(tier.price[currency], currency)}).`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${tier.cta ?? "Get started"}: ${tier.t}, on WhatsApp`}
        >
          {tier.cta ?? "Get started"} <ArrowUpRight aria-hidden />
        </a>
      </article>
    </li>
  );
}

function Switch<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={css.switch}
      style={vars({ "--count": options.length, "--at": options.findIndex((o) => o.id === value) })}
    >
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={o.id === value}
          onClick={() => onChange(o.id)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export default function PricingPage() {
  const [group, setGroup] = useState(PRICE_GROUPS[0].id);
  const [currency, setCurrency] = useState<Currency>("lkr");
  const [menu, setMenu] = useState(false);

  return (
    <div className={css.page}>
      <header>
        <div className="wrap">
          <a className="brand" href="/">
            <Logo />
            ESYSTEM<span>LK</span>
          </a>
          <nav id="nav" className={menu ? "open" : undefined}>
            {NAV.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className={href === "/pricing" ? "active" : undefined}
                aria-current={href === "/pricing" ? "page" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            className="btn talk"
            href={whatsapp("Hi ESYSTEMLK, I would like to start a project.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Start a project <ArrowUpRight aria-hidden />
          </a>
          <button
            id="menu"
            className={css.menu}
            aria-label="Toggle navigation"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? "×" : "☰"}
          </button>
        </div>
      </header>

      <div className={css.arc} aria-hidden />
      <main className="wrap">
        <div className={css.intro}>
          <h1>
            Honest prices. <em>No surprises.</em>
          </h1>
          <p>
            Starting prices for design and development only. Hosting, domains and enhanced security{" "}
            <a href="#extra-costs">cost extra</a>.
          </p>
        </div>

        <div className={css.controls}>
          <Switch label="Package type" options={PRICE_GROUPS} value={group} onChange={setGroup} />
          <Switch
            label="Currency"
            options={[
              { id: "lkr", label: "LKR" },
              { id: "usd", label: "USD" },
            ]}
            value={currency}
            onChange={setCurrency}
          />
        </div>

        {/* Every group stays in the HTML so search engines can read all prices. */}
        {PRICE_GROUPS.map((g) => (
          <div key={g.id} hidden={g.id !== group}>
            <h2 className={css.srOnly}>{g.label}</h2>
            <ul className={css.grid} style={vars({ "--cols": g.tiers.length === 4 ? 4 : 3 })}>
              {g.tiers.map((t, i) => (
                <Card key={t.t} tier={t} currency={currency} active={g.id === group} i={i} />
              ))}
            </ul>
          </div>
        ))}

        <div id="extra-costs" className={css.extras}>
          <h2>Not included in these prices</h2>
          <p>
            These prices cover design and development only. The items below are charged separately,
            if your project needs them.
          </p>
          <div className={css.extraGrid}>
            {EXTRA_COSTS.map((g) => (
              <div key={g.title} className={css.extraCard}>
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((x) => (
                    <li key={x.name}>
                      <strong>{x.name}</strong>
                      <span>{x.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p>Basic security patches stay free as part of lifetime maintenance.</p>
        </div>

        <p className={css.note}>
          All packages include a <strong>free lifetime service warranty</strong>.
        </p>
        <footer className={css.footer}>
          <span>© ESYSTEMLK</span>
          <span>
            <a href="/privacy-policy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/refund-policy">Refunds</a>
          </span>
        </footer>
      </main>
    </div>
  );
}
