/** True when the device asks for less motion and the visitor hasn't pressed play on the homepage. */
export const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
  !document.documentElement.classList.contains("play");

/** Restores the homepage play button's choice before the page is drawn. Goes in <head>. */
export function MotionChoice() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `try{localStorage.motion==="on"&&document.documentElement.classList.add("play")}catch{}`,
      }}
    />
  );
}
