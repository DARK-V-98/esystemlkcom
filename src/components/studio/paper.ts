// The question-paper format shared with the website (src/components/ielts/exam-paper.tsx there).
export type Option = { v: string; t: string };
export type ChoiceData = {
  q: number[];
  multi: boolean;
  text: PaperNode[];
  opts: { l: string; v: string; t: string }[];
};
export type MatchData = { letters: string[]; rows: { q: number; text: PaperNode[] }[] };
export type HeadingsData = { rows: { q: number; para: string }[]; cards: Option[] };
export type Attrs = { colspan?: number; rowspan?: number; sub?: number };
export type PaperNode =
  | string
  | [string, ...unknown[]]
  | { gap: number }
  | { drop: number }
  | { cards: Option[] }
  | { img: string; alt: string }
  | { label: { q: number } }
  | { choice: ChoiceData }
  | { match: MatchData }
  | { headings: HeadingsData };
export type LayoutGroup = { part: number; from: number; to: number; nodes: PaperNode[] };
export type Result = { id: number; answer: string; accepted: string[]; correct: boolean };
export type Answers = Record<string, string>;

const isAttrs = (x: unknown): x is Attrs =>
  !!x &&
  typeof x === "object" &&
  !Array.isArray(x) &&
  Object.keys(x).every((k) => ["colspan", "rowspan", "sub"].includes(k));

export function open(n: [string, ...unknown[]]): { tag: string; attrs: Attrs; kids: PaperNode[] } {
  const [tag, first, ...rest] = n;
  const attrs = isAttrs(first) ? first : {};
  let kids = (isAttrs(first) ? rest : [first, ...rest]).filter(
    (x) => x !== undefined,
  ) as PaperNode[];
  if (["table", "thead", "tbody", "tr", "ul", "ol"].includes(tag))
    kids = kids.filter((k) => typeof k !== "string" || k.trim());
  return { tag, attrs, kids };
}

/** Question numbers a group answers, in paper order. */
export function questionIds(nodes: PaperNode[]): number[] {
  return nodes.flatMap((n) => {
    if (typeof n === "string") return [];
    if (Array.isArray(n)) return questionIds(open(n).kids);
    if ("gap" in n) return [n.gap];
    if ("drop" in n) return [n.drop];
    if ("label" in n) return [n.label.q];
    if ("choice" in n) return n.choice.q;
    if ("match" in n) return n.match.rows.map((r) => r.q);
    if ("headings" in n) return n.headings.rows.map((r) => r.q);
    return [];
  });
}

/** The word box of a group, so its numbered boxes know what can go in them. */
export function groupCards(nodes: PaperNode[]): Option[] {
  for (const n of nodes) {
    if (Array.isArray(n)) {
      const c = groupCards(open(n).kids);
      if (c.length) return c;
    } else if (typeof n === "object") {
      if ("cards" in n) return n.cards;
      if ("headings" in n) return n.headings.cards;
    }
  }
  return [];
}

/** "Choose TWO": a picked letter fills the next empty question number; picking it again clears it. */
export function pickChoice(
  c: ChoiceData,
  answers: Answers,
  v: string,
): { q: number; v: string } | null {
  if (!c.multi) return { q: c.q[0], v: answers[c.q[0]] === v ? "" : v };
  const at = c.q.find((q) => answers[q] === v);
  if (at) return { q: at, v: "" };
  const free = c.q.find((q) => !answers[q]);
  return free ? { q: free, v } : null;
}
