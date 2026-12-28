"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { Logo } from "@/components/logo/Logo";
import { NAV } from "@/data/nav";
import { FEATURES, LANGUAGES, QUESTIONS, SETUP, SHOPS, VERSION } from "@/data/kinotill";
import css from "./kinotill.module.css";

function Mark() {
  return (
    <svg className={css.mark} viewBox="0 0 100 100" aria-hidden>
      <path fill="#fff" d="M20 14H80V88L70 78 60 88 50 78 40 88 30 78 20 88Z" />
      <path fill="#0b1f5c" d="M13 9H87V16H13Z" />
      <path fill="#a9bdf5" d="M29 27H57V33H29ZM65 27H71V33H65ZM29 39H49V45H29ZM65 39H71V45H65Z" />
      <path fill="#ffc72c" d="M29 53H71V67H29Z" />
    </svg>
  );
}

/** One bill, on the screen and on paper. The visitor picks the language of both. */
function Hero() {
  const [at, setAt] = useState(0);
  const lang = LANGUAGES[at];

  return (
    <div className={css.hero}>
      <div className={`wrap ${css.top}`}>
        <div className={css.pitch}>
          <p className={css.name}>
            <Mark /> Kinotill <span>Beta {VERSION}</span>
          </p>
          <h1>Free billing for small shops</h1>
          <p className={css.lead}>
            Kinotill bills your customers, keeps their credit and counts your stock on an ordinary
            Windows PC. It works without the internet.
          </p>
          <a className="btn" href={SETUP.href} download>
            <Download aria-hidden /> Download free
          </a>
          <p className={css.small}>For Windows 10 and 11, {SETUP.size}. No account needed.</p>
        </div>

        <div className={css.show}>
          <div className={css.languages} role="group" aria-label="Language of the bill">
            {LANGUAGES.map((l, i) => (
              <button
                key={l.id}
                type="button"
                lang={l.id}
                aria-pressed={i === at}
                onClick={() => setAt(i)}
              >
                {l.name}
              </button>
            ))}
          </div>
          <div className={css.counter}>
            {LANGUAGES.map((l, i) => (
              <img
                key={l.id}
                className={css.screen}
                src={`/kinotill/bill-${l.id}.webp`}
                alt={
                  i === at
                    ? `The billing screen in ${lang.name}, with five items and a total of 3,589.20 rupees`
                    : ""
                }
                aria-hidden={i !== at}
                hidden={i !== at}
                width={2208}
                height={1442}
              />
            ))}
            <div className={css.paper}>
              <img
                key={lang.id}
                src={`/kinotill/slip-${lang.id}.webp`}
                alt={`The printed bill in ${lang.name}`}
                width={576}
                height={716}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function KinotillPage() {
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
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <a className="btn talk" href="#download">
            Download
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

      <main>
        <Hero />

        <div className={`wrap ${css.block}`}>
          <h2>From the first scan to the day end</h2>
          <dl className={css.features}>
            {FEATURES.map((f) => (
              <div key={f.t}>
                <dt>{f.t}</dt>
                <dd>{f.d}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={`wrap ${css.block}`}>
          <h2>See how the shop is doing</h2>
          <img
            className={css.shot}
            src="/kinotill/dashboard.webp"
            alt="The dashboard: sales today, number of bills, estimated profit, customer credit, sales charts, best sellers, low stock and items that expire soon."
            width={2560}
            height={1722}
            loading="lazy"
          />
          <p className={css.caption}>
            The dashboard for the owner, with made-up sales. Cashiers have their own PIN and do not
            see this page.
          </p>
        </div>

        <div className={`wrap ${css.block} ${css.shops}`}>
          <div>
            <h2>Fits what you sell</h2>
            <p>
              Tell Kinotill what kind of shop you have. It hides the parts you do not need, and you
              can change your answer later.
            </p>
          </div>
          <table>
            <tbody>
              {SHOPS.map((s) => (
                <tr key={s.who}>
                  <th scope="row">{s.who}</th>
                  <td>{s.what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div id="download" className={`wrap ${css.block}`}>
          <h2>Download Kinotill {VERSION}</h2>
          <div className={css.start}>
            <div>
              <p>
                Free for any shop. Windows asks for an administrator, because every user of the PC
                shares the same shop.
              </p>
              <a className="btn" href={SETUP.href} download>
                <Download aria-hidden /> Download, {SETUP.size}
              </a>
              <p className={css.small}>
                Needs Windows 10 (version 1607 or later) or Windows 11, 64-bit or 32-bit.
              </p>
            </div>
            <ol>
              <li>
                <b>Practise first.</b> Open Sample shop from the Start menu. It is separate from
                your real shop, and every PIN is 1234.
              </li>
              <li>
                <b>Add your items.</b> Type them, scan them as you sell, or bring in a list from
                Excel.
              </li>
              <li>
                <b>Keep your bill book for the first week.</b> Kinotill is new, so compare the two
                at each day end before you rely on it.
              </li>
            </ol>
          </div>
          <div className={css.questions}>
            {QUESTIONS.map((x) => (
              <details key={x.q}>
                <summary>{x.q}</summary>
                <p>{x.a}</p>
              </details>
            ))}
          </div>
        </div>

        <footer className={`wrap ${css.footer}`}>
          <span>© ESYSTEMLK</span>
          <span>
            <a href="/kinolayer">Kinolayer</a>
            <a href="/store">Store</a>
            <a href="/privacy-policy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/refund-policy">Refunds</a>
          </span>
        </footer>
      </main>
    </div>
  );
}
