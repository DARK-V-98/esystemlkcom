/**
 * The Kinolayer release on /kinolayer. For a new version, put both installers in
 * public/kinolayer/download, then update the version and sizes here.
 */
export const VERSION = "0.3.1";

const file = (name: string) => `/kinolayer/download/${name}`;

export const SETUPS = {
  x64: {
    title: "64-bit",
    who: "Windows 11 and most Windows 10 PCs",
    href: file(`Kinolayer-Setup-${VERSION}.exe`),
    size: "405 KB",
  },
  x86: {
    title: "32-bit",
    who: "Older PCs with 32-bit Windows 10",
    href: file(`Kinolayer-Setup-${VERSION}-32bit.exe`),
    size: "385 KB",
  },
} as const;

/** Scenes recorded from the wallpaper engine, in /public/kinolayer. */
export const CLIPS = [
  { id: "aurora", name: "Aurora" },
  { id: "silk", name: "Silk" },
  { id: "tide", name: "Tide" },
  { id: "embers", name: "Embers" },
  { id: "lattice", name: "Lattice" },
] as const;

/** Megabytes of private memory while playing and in game mode. */
export const MEMORY = [
  { what: "Built-in scene", playing: 13, game: 1.6 },
  { what: "Picture", playing: 22, game: 0.3 },
  { what: "720p video", playing: 51, game: 0.3 },
  { what: "HTML page", playing: 104, game: 28 },
];

export const FEATURES = [
  {
    t: "Use almost any file",
    d: "Videos, GIFs, pictures and HTML pages, plus eight built-in scenes you can recolour. Each monitor can have its own.",
  },
  {
    t: "Playlist and night wallpaper",
    d: "Change wallpapers on a timer with a soft fade, and switch to a darker one between two times you choose.",
  },
  {
    t: "Sound and mouse",
    d: "Spectrum moves with the sound your PC plays. Lattice follows your pointer. You can turn both off.",
  },
  {
    t: "Desktop looks",
    d: "Set the Windows accent colour, dark mode and taskbar together with a wallpaper, and undo it with one button.",
  },
];

export const QUESTIONS = [
  {
    q: "Which version do I need?",
    a: "Open Windows Settings, then System, then About, and read System type. If it says 64-bit, take the 64-bit version. Windows 11 is always 64-bit. The wrong one can't harm your PC: the 64-bit installer stops with a message on 32-bit Windows, and the 32-bit version also runs on 64-bit Windows.",
  },
  {
    q: "Why does Windows show a warning?",
    a: "The installer is not digitally signed yet, so Windows may say it protected your PC. If you downloaded it from this page, choose More info, then Run anyway.",
  },
  {
    q: "Does it collect anything?",
    a: "No. There is no account and no tracking, and Kinolayer sends nothing to us. An HTML wallpaper is a web page, so it can use the internet if its author made it do so.",
  },
  {
    q: "How do I remove it?",
    a: "Open Windows Settings, then Apps, find Kinolayer and choose Uninstall. If you applied a desktop look, it offers to put your old Windows colours back.",
  },
];
