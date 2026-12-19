"use client";

import { useEffect } from "react";

// Classic scripts that share globals, so order matters. They rewrite parts of the page,
// which is why they load after React has hydrated.
export const HOME_SCRIPTS = [
  "languages",
  "app",
  "world-map",
  "orbit",
  "experience",
  "planet-view",
  "motion",
];

let loaded = false;

export function HomeScripts() {
  useEffect(() => {
    if (loaded) return;
    loaded = true;
    for (const name of HOME_SCRIPTS) {
      const script = document.createElement("script");
      script.src = `/home/${name}.js`;
      script.async = false; // run in insertion order
      document.body.append(script);
    }
  }, []);
  return null;
}
