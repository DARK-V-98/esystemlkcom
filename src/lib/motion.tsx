/** True when the device asks for less motion and the visitor hasn't pressed play on the homepage. */
export const prefersStill = () =>
  ["eco", "off"].includes(document.documentElement.dataset.quality || "") ||
  (window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !document.documentElement.classList.contains("play"));

/** Restores the homepage play button's choice before the page is drawn. Goes in <head>. */
export function MotionChoice() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `try{
 const root=document.documentElement, mode=localStorage.getItem("es-quality")||(localStorage.motion==="off"?"off":"auto");
 const low=navigator.connection?.saveData||navigator.deviceMemory<=2||navigator.hardwareConcurrency<=4;
 root.dataset.quality=mode==="auto"?(matchMedia("(prefers-reduced-motion: reduce)").matches?"off":low?"eco":"auto"):mode;
 if(mode!=="auto"&&mode!=="off")root.classList.add("play")
 }catch{}`,
      }}
    />
  );
}
