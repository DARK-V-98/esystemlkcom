"use client";
import { prefersStill } from "@/lib/motion";
import { useEffect, useRef, useState } from "react";
import s from "./hub.module.css";

// public/hub-earth.json samples the site's Natural Earth land polygons every 1.25 degrees.
const cities = [
  ["Colombo", 79.86, 6.93, "Asia/Colombo"],
  ["London", -0.13, 51.51, "Europe/London"],
  ["Tokyo", 139.69, 35.68, "Asia/Tokyo"],
  ["New York", -74, 40.71, "America/New_York"],
] as const;
export default function Earth() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [city, set] = useState(0),
    [clock, time] = useState("");
  const angle = useRef(80);
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext("2d");
    if (!ctx) return;
    let frame = 0,
      disposed = false;
    const [name, lon, lat, zone] = cities[city],
      rad = Math.PI / 180;
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => time(fmt.format(new Date()));
    tick();
    const timer = setInterval(tick, 15000);
    const stop = prefersStill();
    const controller = new AbortController();
    fetch("/hub-earth.json", { signal: controller.signal })
      .then((r) => r.json())
      .then((pts: number[][]) => {
        if (disposed) return;
        function draw() {
          if (!ctx) return;
          const d = ((lon - angle.current + 540) % 360) - 180;
          angle.current = stop ? lon : angle.current + d * 0.105;
          ctx.clearRect(0, 0, 900, 900);
          function point(l: number, b: number) {
            const x = (l - angle.current) * rad,
              y = b * rad,
              z = Math.cos(y) * Math.cos(x),
              a = 25 * rad;
            if (z * Math.cos(a) + Math.sin(y) * Math.sin(a) < 0) return;
            return [
              450 + 445 * Math.cos(y) * Math.sin(x),
              450 - 445 * (Math.sin(y) * Math.cos(a) - z * Math.sin(a)),
            ];
          }
          ctx.fillStyle = "#cde8ff";
          for (const [l, b] of pts) {
            const p = point(l, b);
            if (p) ctx.fillRect(p[0], p[1], 3.7, 3.7);
          }
          const spot = point(lon, lat);
          if (spot) {
            const [x, y] = spot;
            ctx.beginPath();
            ctx.arc(x, y, 12, 0, 2 * Math.PI);
            ctx.fillStyle = "#ffed90";
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x, y, 23, 0, 2 * Math.PI);
            ctx.strokeStyle = "#ffed90";
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.font = "bold 23px sans-serif";
            ctx.fillText(name, x + 32, y + 7);
          }
          if (!stop && Math.abs(d) > 0.04) frame = requestAnimationFrame(draw);
        }
        draw();
      })
      .catch(() => {});
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      controller.abort();
      clearInterval(timer);
    };
  }, [city]);
  return (
    <div className={s.sky}>
      <div className={s.map}>
        <canvas
          width={900}
          height={900}
          ref={canvas}
          aria-label={"Earth centred near " + cities[city][0]}
        />
      </div>
      <div className={s.clock}>
        <div>
          <span>{cities[city][0]}</span> <time>{clock}</time>
        </div>
        <div>
          {cities.map(([name], i) => (
            <button type="button" key={name} aria-pressed={i === city} onClick={() => set(i)}>
              {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
export function GoogleIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 48 48">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6C44.4 38.02 46.98 31.84 46.98 24.55Z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.97-6.19a24 24 0 0 0 0 21.56Z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.97 6.19C6.51 42.62 14.62 48 24 48Z"
      />
    </svg>
  );
}
