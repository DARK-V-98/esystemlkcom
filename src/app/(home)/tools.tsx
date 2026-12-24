"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
const loading = () => <p role="status">Opening…</p>;
const tools = {
  Playground: dynamic(() => import("../(site)/playground/client"), { loading }),
  Portfolio: dynamic(() => import("../(site)/projects/client"), { loading }),
  Quote: dynamic(() => import("../(site)/quote/client"), { loading }),
};
export function Tool({ name }: { name: keyof typeof tools }) {
  const marker = useRef<HTMLSpanElement>(null);
  const [active, activate] = useState(false);
  useEffect(() => {
    const panel = marker.current!.parentElement!;
    const observer = new MutationObserver(check);
    function check() {
      if (panel.classList.contains("front")) {
        activate(true);
        observer.disconnect();
      }
    }
    observer.observe(panel, { attributes: true, attributeFilter: ["class"] });
    check();
    return () => observer.disconnect();
  }, []);
  const Component = tools[name];
  return active ? <Component embedded /> : <span ref={marker} />;
}
