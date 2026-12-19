"use client";
import { Navbar } from "@/components/home/Navbar";
import s from "./studio.module.css";
export default function Studio({
  embedded,
  children,
  active,
}: {
  embedded?: boolean;
  children: React.ReactNode;
  active: string;
}) {
  if (embedded)
    return (
      <div className={s.space}>
        <div className={s.shell}>{children}</div>
      </div>
    );
  return (
    <div className={s.space}>
      <Navbar />
      <main className={s.shell}>
        <nav aria-label="Studio" className={s.tabs}>
          {[
            ["projects", "Portfolio"],
            ["playground", "Playground"],
            ["quote", "Build a quote"],
          ].map(([id, label]) => (
            <a key={id} aria-current={id === active ? "page" : undefined} href={"/" + id}>
              {label}
            </a>
          ))}
        </nav>
        {children}
      </main>
    </div>
  );
}
