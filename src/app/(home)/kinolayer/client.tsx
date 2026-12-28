"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Download, Gamepad2, Play } from "lucide-react";
import { Logo } from "@/components/logo/Logo";
import { NAV } from "@/data/nav";
import { CLIPS, FEATURES, MEMORY, QUESTIONS, SETUPS, VERSION } from "@/data/kinolayer";
import { prefersStill } from "@/lib/motion";
import css from "./kinolayer.module.css";

type Clip = (typeof CLIPS)[number];
type Pc = "x64" | "x86" | "other";

const MANIFEST = `{
  "name": "Petals",
  "sound": true,
  "mouse": true,
  "options": [
    { "id": "wind", "name": "Wind", "type": "number",
      "min": 0, "max": 3, "step": 0.1, "value": 1 },
    { "id": "sun", "name": "Sun", "type": "colour",
      "value": "#fff3dc" }
  ]
}`;

function whichPc(): Pc {
  const ua = navigator.userAgent;
  if (!/Windows NT/.test(ua)) return "other";
  return /Win64|WOW64|x64|ARM64/i.test(ua) ? "x64" : "x86";
}

function Mark() {
  return (
    <svg className={css.mark} viewBox="0 0 100 100" aria-hidden>
      <path fill="#1f4bff" d="M57 16C57 44 35 68 35 96H28A22 22 0 0 1 6 74V38A22 22 0 0 1 28 16Z" />
      <path fill="#63beff" d="M43 84C43 56 65 32 65 4H72A22 22 0 0 1 94 26V62A22 22 0 0 1 72 84Z" />
    </svg>
  );
}

/** The top of the page behaves like the app: pick a scene and it fades in, game mode freezes it. */
function Hero({ pc }: { pc: Pc }) {
  const [now, setNow] = useState<Clip>(CLIPS[0]);
  const [before, setBefore] = useState<Clip | null>(null);
  const [playing, setPlaying] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const setup = SETUPS[pc === "x86" ? "x86" : "x64"];
  const other = SETUPS[pc === "x86" ? "x64" : "x86"];

  useEffect(() => setPlaying(!prefersStill()), []);
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const sync = (visible: boolean) =>
      el.querySelectorAll("video").forEach((v) => {
        if (playing && visible) v.play().catch(() => {});
        else v.pause();
      });
    const seen = new IntersectionObserver(([e]) => sync(e.isIntersecting));
    seen.observe(el);
    return () => seen.disconnect();
  }, [playing, now]);

  const choose = (clip: Clip) => {
    if (clip.id === now.id) return;
    setBefore(now);
    setNow(clip);
  };

  return (
    <div className={css.hero}>
      <div ref={stage} className={css.stage} aria-hidden>
        {[before, now].map(
          (clip) =>
            clip && (
              <video
                key={clip.id}
                className={clip === now && before ? css.fade : undefined}
                style={{ zIndex: clip === now ? 1 : 0 }}
                src={`/kinolayer/${clip.id}.mp4`}
                poster={`/kinolayer/${clip.id}.webp`}
                muted
                loop
                playsInline
                preload="metadata"
              />
            ),
        )}
      </div>

      <div className={`wrap ${css.top}`}>
        <div className={css.pitch}>
          <p className={css.name}>
            <Mark /> Kinolayer <span>Beta {VERSION}</span>
          </p>
          <h1>Live wallpapers that make way for your games</h1>
          <p className={css.lead}>
            Kinolayer puts moving wallpapers behind your desktop icons. When a full-screen game
            starts, it freezes the picture and gives the memory back.
          </p>
          <div className={css.get}>
            <a className="btn" href={setup.href} download>
              <Download aria-hidden /> Download free
            </a>
            <a className={css.link} href="#download">
              Need the {other.title} version?
            </a>
          </div>
          <p className={css.small}>
            {pc === "other"
              ? "Kinolayer runs on Windows 10 and 11, so open this page on your PC to install it."
              : `${setup.title}, ${setup.size}. For ${setup.who}.`}
          </p>
        </div>

        <div className={css.deck}>
          <div className={css.scenes} role="group" aria-label="Preview a scene">
            {CLIPS.map((clip) => (
              <button
                key={clip.id}
                type="button"
                aria-pressed={clip.id === now.id}
                onClick={() => choose(clip)}
              >
                <img src={`/kinolayer/${clip.id}-small.webp`} alt="" width={160} height={90} />
                {clip.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={css.freeze}
            aria-pressed={!playing}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? <Gamepad2 aria-hidden /> : <Play aria-hidden />}
            {playing ? "Try game mode" : "Keep playing"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function KinolayerPage() {
  const [menu, setMenu] = useState(false);
  const [pc, setPc] = useState<Pc>("x64");
  useEffect(() => setPc(whichPc()), []);
  const most = Math.max(...MEMORY.map((m) => m.playing));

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
        <Hero pc={pc} />

        <div className={`wrap ${css.block} ${css.memory}`}>
          <div>
            <h2>What it costs your PC</h2>
            <p>
              Memory used by the wallpaper while it plays, and after game mode starts. When you
              leave the game, the wallpaper carries on from the same moment.
            </p>
            <p className={css.small}>
              Measured a few seconds after starting with each wallpaper. Switching wallpapers can
              leave it about 10 MB higher. Your numbers will differ, and larger videos use more.
            </p>
          </div>
          <table>
            <thead>
              <tr>
                <th scope="col">Wallpaper</th>
                <th scope="col">Playing</th>
                <th scope="col">Game mode</th>
              </tr>
            </thead>
            <tbody>
              {MEMORY.map((m) => (
                <tr key={m.what}>
                  <th scope="row">{m.what}</th>
                  <td style={{ "--part": m.playing / most } as CSSProperties}>{m.playing} MB</td>
                  <td style={{ "--part": m.game / most } as CSSProperties}>{m.game} MB</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={`wrap ${css.block}`}>
          <h2>One window controls it all</h2>
          <img
            className={css.shot}
            src="/kinolayer/app.webp"
            alt="The Kinolayer window: two monitors with the Moonrise scene, colour choices, brightness, colour, blur and speed sliders, and the wallpaper library."
            width={1224}
            height={800}
            loading="lazy"
          />
          <p className={css.caption}>
            Close it when you have chosen. Only the small wallpaper engine keeps running.
          </p>
          <dl className={css.features}>
            {FEATURES.map((f) => (
              <div key={f.t}>
                <dt>{f.t}</dt>
                <dd>{f.d}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={`wrap ${css.block} ${css.make}`}>
          <div>
            <h2>Make your own in HTML</h2>
            <p>
              Any web page can be a wallpaper. Start from the included template, list your options
              in <code>wallpaper.json</code>, and Kinolayer shows them as sliders, colours and
              switches.
            </p>
            <p>
              Export the result as one <code>.kinolayer</code> file to share it.
            </p>
          </div>
          <pre tabIndex={0} aria-label="Example wallpaper.json">
            <code>{MANIFEST}</code>
          </pre>
        </div>

        <div id="download" className={`wrap ${css.block}`}>
          <h2>Download Kinolayer {VERSION}</h2>
          <p>
            Free, with no account. It installs for your user only, so it needs no administrator
            password.
          </p>
          <div className={css.setups}>
            {(["x64", "x86"] as const).map((id) => {
              const s = SETUPS[id];
              return (
                <article key={id} className={pc === id ? css.yours : undefined}>
                  <h3>{s.title}</h3>
                  <p>{s.who}</p>
                  <a
                    className="btn"
                    href={s.href}
                    download
                    aria-label={`Download the ${s.title} version, ${s.size}`}
                  >
                    <Download aria-hidden /> Download, {s.size}
                  </a>
                </article>
              );
            })}
          </div>
          <p className={css.small}>
            Needs Windows 10 or 11 with .NET Framework 4.8. HTML wallpapers also need Microsoft Edge
            WebView2. Most up-to-date PCs already have both.
          </p>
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
