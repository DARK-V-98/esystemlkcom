// Use device hints for the first scene, then sample only during transitions.
const qualityPicker = $("#quality");
const pageRoot = document.documentElement;
const economy = () => pageRoot.dataset.quality === "eco";
let automatic =
  navigator.connection?.saveData ||
  navigator.deviceMemory <= 2 ||
  navigator.hardwareConcurrency <= 4
    ? "eco"
    : navigator.hardwareConcurrency >= 8 &&
        navigator.deviceMemory >= 8 &&
        matchMedia("(pointer:fine)").matches
      ? "full"
      : "balanced";
try {
  const saved = localStorage.getItem("es-quality");
  qualityPicker.value = saved || (localStorage.motion === "off" ? "off" : "auto");
  if (!qualityPicker.value) qualityPicker.value = "auto";
} catch {
  /* Private browsing can restrict storage. */
}
function applyQuality(initial = false) {
  const value = qualityPicker.value;
  const level = value === "auto" ? (calm.matches ? "off" : automatic) : value;
  pageRoot.dataset.quality = level;
  setStopped(level === "off");
  if (!initial) resetCursor();
  if (!initial) window.dispatchEvent(new Event("qualitychange"));
}
qualityPicker.onchange = () => {
  try {
    localStorage.setItem("es-quality", qualityPicker.value);
    localStorage.setItem("motion", qualityPicker.value === "off" ? "off" : "on");
  } catch {
    /* Private browsing can restrict storage. */
  }
  applyQuality();
};
let lastQuality = "auto";
$("#pause").onclick = () => {
  if (qualityPicker.value !== "off") lastQuality = qualityPicker.value;
  qualityPicker.value = document.body.classList.contains("stopped")
    ? calm.matches && lastQuality === "auto"
      ? "balanced"
      : lastQuality
    : "off";
  qualityPicker.onchange();
};
calm.addEventListener("change", () => applyQuality());
applyQuality(true);
let monitor = 0;
function measureScene() {
  cancelAnimationFrame(monitor);
  if (qualityPicker.value !== "auto" || calm.matches || economy()) return;
  // Sample elapsed time, not a fixed frame count. On high-refresh displays
  // a short sample can end before the expensive part of a transition.
  const started = performance.now();
  let last = started;
  let dropped = 0;
  function sample() {
    if (document.hidden || qualityPicker.value !== "auto" || calm.matches) return;
    const now = performance.now();
    const gap = now - last;
    last = now;
    if (gap > 34) dropped += gap - 17;
    if (dropped > 135) {
      automatic = automatic === "full" ? "balanced" : "eco";
      applyQuality();
      return;
    }
    if (now - started < 750) monitor = requestAnimationFrame(sample);
  }
  monitor = requestAnimationFrame(sample);
}
const skyLayer = $(".sky");
let skyFrame = 0;
$("#home").addEventListener("pointermove", (e) => {
  if (pageRoot.dataset.quality !== "full" || e.pointerType !== "mouse" || skyFrame) return;
  skyFrame = requestAnimationFrame(() => {
    skyFrame = 0;
    skyLayer.style.setProperty("--light-x", (e.clientX / innerWidth - 0.5) * 22 + "px");
  });
});
document.addEventListener(
  "click",
  (e) => {
    const link = e.target.closest("[data-demo]");
    if (link) {
      $("#playground").dataset.selection = link.dataset.demo;
      window.dispatchEvent(new Event("demochange"));
    }
  },
  true,
);
