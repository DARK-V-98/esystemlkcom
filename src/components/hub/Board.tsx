"use client";
import { useEffect, useState } from "react";
import { LayoutDashboard, Layers3, FileText, Users, Plus, UserRound } from "lucide-react";
import type { User } from "firebase/auth";
import {
  addDoc,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import type { Service } from "./firebase";
import s from "./hub.module.css";
type Profile = { id: string; email: string; name: string; company: string };
type Work = {
  id: string;
  email: string;
  owner: string;
  status: string;
  title: string;
  brief: string;
  price?: string;
  terms?: string;
  progress?: number;
  update?: string;
  milestones?: { date: string; note: string; percent: number }[];
  created?: { seconds: number };
};
const active = (w: Work) => ["Active", "Complete"].includes(w.status);
export default function Board({
  service: { db },
  user,
  admin,
}: {
  service: Service;
  user: User;
  admin: boolean;
}) {
  const [access, allow] = useState<boolean>(),
    [people, list] = useState<Profile[]>([]),
    [jobs, load] = useState<Work[]>([]),
    [message, tell] = useState(""),
    [busy, lock] = useState(false),
    [filter, search] = useState("");
  const [invite, offer] = useState<Work>(),
    [selected, choose] = useState(""),
    [link, share] = useState("");
  const [status, setStatus] = useState("");
  const [draft, edit] = useState(() => sessionStorage.getItem("es-brief") || "");
  const [tab, view] = useState(draft && !admin ? "Request quote" : "Overview");
  const [profile, save] = useState({
    name: user.displayName || user.email!.split("@")[0],
    email: user.email!,
    company: "",
  });
  useEffect(() => {
    let disposed = false;
    const stops: (() => void)[] = [];
    const error = () => tell("Unable to load this record. Check your account and connection.");
    async function start() {
      const role = await getDoc(doc(db, "hubAdmins", user.uid));
      if (disposed) return;
      allow(role.exists());
      if (admin && !role.exists()) return;
      const me = doc(db, "hubUsers", user.uid),
        snapshot = await getDoc(me);
      if (disposed) return;
      if (!snapshot.exists())
        await setDoc(me, {
          name: (user.displayName || user.email!.split("@")[0]).slice(0, 80),
          email: user.email,
          company: "",
        });
      else save(snapshot.data() as typeof profile);
      if (disposed) return;
      const work = collection(db, "hubWork");
      stops.push(
        onSnapshot(
          admin ? work : query(work, where("owner", "==", user.uid)),
          (snap) =>
            load(
              snap.docs
                .map((d) => ({ ...d.data(), id: d.id }) as Work)
                .sort((a, b) => (b.created?.seconds || 0) - (a.created?.seconds || 0)),
            ),
          error,
        ),
      );
      if (admin)
        stops.push(
          onSnapshot(
            collection(db, "hubUsers"),
            (snap) => list(snap.docs.map((d) => ({ ...d.data(), id: d.id }) as Profile)),
            error,
          ),
        );
      const token = new URLSearchParams(location.search).get("invite");
      if (!admin && token && /^[a-zA-Z0-9]{20}$/.test(token)) {
        const inv = await getDoc(doc(work, token)).catch(() => null);
        if (
          inv?.exists() &&
          inv.data().status === "Invited" &&
          inv.data().email === user.email?.toLowerCase()
        )
          offer({ ...inv.data(), id: token } as Work);
        else tell("Invitation unavailable. Check the invited email or your projects.");
      }
    }
    start().catch(error);
    return () => {
      disposed = true;
      stops.forEach((stop) => stop());
    };
  }, [user, admin, db]);
  const projects = jobs.filter(active),
    quotes = jobs.filter((j) => !active(j) && j.status !== "Invited");
  const shown = (tab === "Projects" ? projects : tab === "Quotes" ? quotes : jobs).filter(
    (j) =>
      (!status || j.status === status) &&
      (j.title + " " + j.email + " " + j.status).toLowerCase().includes(filter.toLowerCase()),
  );
  const job = shown.find((j) => j.id === selected) || shown[0];
  const record = (id: string) => doc(db, "hubWork", id);
  async function run(fn: () => Promise<unknown>, text: string) {
    if (busy) return;
    lock(true);
    tell("");
    try {
      await fn();
      tell(text);
    } catch {
      tell("Could not save. Check the details and your access, then try again.");
    } finally {
      lock(false);
    }
  }
  function change(t: string) {
    view(t);
    setStatus("");
    search("");
    choose("");
    tell("");
    share("");
  }
  function patch(
    fields: Partial<Omit<Work, "milestones">> & { milestones?: ReturnType<typeof arrayUnion> },
  ) {
    return run(() => updateDoc(record(job.id), fields), "Saved");
  }
  const makeLink = (id: string) => location.origin + "/login?invite=" + id;
  if (admin && access !== true)
    return (
      <div className={s.form}>
        <h2>{access === false ? "Admin access required" : "Checking access…"}</h2>
        <p>{message}</p>
        <a href="/dashboard">Open client hub →</a>
      </div>
    );
  const tabs = [
    "Overview",
    "Projects",
    "Quotes",
    ...(admin ? ["Customers", "Assign project"] : ["Request quote", "Profile"]),
  ];
  return (
    <div className={s.board} data-admin={admin}>
      <aside>
        <small>{admin ? "Operations" : "Client hub"}</small>
        {tabs.map((t, i) => {
          const Icon = [
            LayoutDashboard,
            Layers3,
            FileText,
            admin ? Users : Plus,
            admin ? Plus : UserRound,
          ][i];
          return (
            <button key={t} aria-pressed={tab === t} onClick={() => change(t)}>
              <Icon size={17} />
              {t}
            </button>
          );
        })}
        {access && (
          <a href={admin ? "/dashboard" : "/admin"}>{admin ? "Client hub" : "Admin panel"} ↗</a>
        )}
      </aside>
      <main>
        <small>{admin ? "ESYSTEMLK / Team" : "Signed in · " + user.email}</small>
        <h1>
          {tab === "Overview"
            ? admin
              ? "Work queue"
              : profile.company || profile.name + "’s workspace"
            : tab}
        </h1>
        {invite && (
          <div className={s.box}>
            <strong>Project invitation · {invite.title}</strong>
            <p>{invite.brief}</p>
            <button
              className={s.primary}
              disabled={busy}
              onClick={() =>
                run(async () => {
                  await updateDoc(record(invite.id), { owner: user.uid, status: "Active" });
                  offer(undefined);
                  history.replaceState(null, "", "/dashboard");
                  change("Projects");
                }, "Project added")
              }
            >
              Accept invitation
            </button>
          </div>
        )}
        <output role="status">{message}</output>
        {tab === "Overview" && (
          <div className={s.stats}>
            {[
              [projects.filter((j) => j.status === "Active").length, "Active projects", "Projects"],
              [quotes.length, "Quotes", "Quotes"],
              admin
                ? [people.length, "Customers", "Customers"]
                : [projects.filter((j) => j.status === "Complete").length, "Completed", "Projects"],
            ].map(([n, label, t]) => (
              <button key={label} onClick={() => change(String(t))}>
                <strong>{n}</strong>
                {label}
              </button>
            ))}
          </div>
        )}
        {["Overview", "Quotes", "Projects", "Customers"].includes(tab) && (
          <div className={s.filters}>
            <input
              type="search"
              placeholder={
                tab === "Customers" ? "Search customers" : "Filter by title, email or status"
              }
              aria-label="Search records"
              value={filter}
              onChange={(e) => search(e.target.value)}
            />
            {tab !== "Customers" && (
              <select
                aria-label="Filter status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="">All statuses</option>
                {[
                  ...new Set(
                    (tab === "Projects" ? projects : tab === "Quotes" ? quotes : jobs).map(
                      (j) => j.status,
                    ),
                  ),
                ].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            )}
          </div>
        )}
        {tab === "Customers" ? (
          <div className={s.box}>
            {people
              .filter((p) =>
                (p.name + p.email + p.company).toLowerCase().includes(filter.toLowerCase()),
              )
              .map((p) => (
                <div className={s.row} key={p.id}>
                  <span>
                    {p.name} · {p.company}
                    <p>{p.email}</p>
                  </span>
                  <button
                    onClick={() => {
                      change("Assign project");
                      choose(p.id);
                    }}
                  >
                    Assign →
                  </button>
                </div>
              ))}
          </div>
        ) : tab === "Profile" ? (
          <form
            className={s.box}
            onSubmit={(e) => {
              e.preventDefault();
              void run(
                () => setDoc(doc(db, "hubUsers", user.uid), { ...profile, email: user.email }),
                "Profile saved",
              );
            }}
          >
            <label>
              Name
              <input
                required
                maxLength={80}
                value={profile.name}
                onChange={(e) => save({ ...profile, name: e.target.value })}
              />
            </label>
            <label>
              Company
              <input
                maxLength={100}
                value={profile.company}
                onChange={(e) => save({ ...profile, company: e.target.value })}
              />
            </label>
            <button disabled={busy}>Save profile</button>
          </form>
        ) : tab === "Request quote" || tab === "Assign project" ? (
          <form
            className={s.box}
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget),
                customer = people.find((p) => p.id === f.get("customer"));
              void run(
                async () => {
                  const ref = await addDoc(collection(db, "hubWork"), {
                    title: f.get("title"),
                    brief: f.get("brief"),
                    owner: admin ? customer?.id || "" : user.uid,
                    email: admin
                      ? customer?.email || String(f.get("email")).trim().toLowerCase()
                      : user.email,
                    status: admin ? (customer ? "Active" : "Invited") : "Submitted",
                    created: serverTimestamp(),
                  });
                  change("Overview");
                  choose(ref.id);
                  if (!admin) {
                    sessionStorage.removeItem("es-brief");
                    edit("");
                  }
                },
                admin ? "Project saved" : "Quote submitted",
              );
            }}
          >
            {admin ? (
              <>
                <label>
                  Assign to
                  <select name="customer" value={selected} onChange={(e) => choose(e.target.value)}>
                    <option value="">Invite by email</option>
                    {people.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.email}
                      </option>
                    ))}
                  </select>
                </label>
                {!selected && (
                  <label>
                    Invited email
                    <input required type="email" maxLength={254} name="email" />
                  </label>
                )}
              </>
            ) : (
              <a href="/quote">Build an estimate first ↗</a>
            )}
            <label>
              Project name
              <input required maxLength={100} name="title" />
            </label>
            <label>
              Project brief
              <textarea
                name="brief"
                defaultValue={admin ? "" : draft}
                required
                rows={8}
                maxLength={3500}
              />
            </label>
            <button disabled={busy} className={s.primary}>
              {admin ? (selected ? "Assign project" : "Create invitation") : "Submit for review"}
            </button>
          </form>
        ) : !job ? (
          <div className={s.box}>
            <h2>{filter || status ? "No matches" : "No records yet"}</h2>
            <button onClick={() => change(admin ? "Assign project" : "Request quote")}>
              {admin ? "Assign project" : "Request quote"} →
            </button>
          </div>
        ) : (
          <div className={s.grid}>
            <div className={s.list}>
              {shown.map((j) => (
                <button
                  aria-pressed={job.id === j.id}
                  key={j.id}
                  onClick={() => {
                    choose(j.id);
                    tell("");
                    share("");
                  }}
                >
                  <strong>{j.title}</strong>
                  <span>
                    {j.status} {active(j) ? (j.progress || 0) + "%" : ""}
                  </span>
                  {admin && j.email}
                </button>
              ))}
            </div>
            <article className={s.box} key={job.id}>
              <small>
                {job.status} / {job.id.slice(-6)}
              </small>
              <h2>{job.title}</h2>
              <p>
                {admin ? job.email + " · " : ""}
                {job.created &&
                  new Date(job.created.seconds * 1000).toLocaleDateString("en-GB", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
              </p>
              {active(job) && (
                <>
                  <div
                    className={s.planet}
                    role="progressbar"
                    aria-label="Project completion"
                    aria-valuenow={job.progress || 0}
                  >
                    <strong>{job.progress || 0}%</strong>
                    <span>
                      <i style={{ width: (job.progress || 0) + "%" }} />
                    </span>
                  </div>
                  <b>{job.update || "Project opened"}</b>
                  {!!job.milestones?.length && (
                    <details>
                      <summary>Milestone history ({job.milestones.length})</summary>
                      {job.milestones
                        .slice()
                        .reverse()
                        .map((m) => (
                          <div className={s.entry} key={m.date}>
                            <small>
                              {new Date(m.date).toLocaleDateString()} · {m.percent}%
                            </small>
                            <p>{m.note}</p>
                          </div>
                        ))}
                    </details>
                  )}
                </>
              )}
              <p>{job.brief}</p>
              {job.price && (
                <>
                  <strong>Team quote · {job.price}</strong>
                  <p>{job.terms}</p>
                </>
              )}
              {!admin && job.status === "Offered" && (
                <div className={s.row}>
                  <button disabled={busy} onClick={() => patch({ status: "Revision" })}>
                    Ask for a change
                  </button>
                  <button
                    disabled={busy}
                    className={s.primary}
                    onClick={() => patch({ status: "Active" })}
                  >
                    Accept and start the project
                  </button>
                </div>
              )}
              {admin && job.status === "Invited" && (
                <>
                  <p>
                    Share this link privately with {job.email}. Only their verified account can
                    accept it.
                  </p>
                  <input
                    aria-label="Invitation link"
                    readOnly
                    value={makeLink(job.id)}
                    onFocus={(e) => e.target.select()}
                  />
                  <button
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(makeLink(job.id));
                        share("Copied");
                      } catch {
                        share("Select the link to copy manually");
                      }
                    }}
                  >
                    {link || "Copy invitation"}
                  </button>
                  <button
                    disabled={busy}
                    onClick={() => run(() => deleteDoc(record(job.id)), "Invitation revoked")}
                  >
                    Revoke invitation
                  </button>
                </>
              )}
              {admin && ["Submitted", "Revision"].includes(job.status) && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const f = new FormData(e.currentTarget);
                    void patch({
                      price: String(f.get("price")),
                      terms: String(f.get("terms")),
                      status: "Offered",
                    });
                  }}
                >
                  <label>
                    Agreed price and currency
                    <input
                      name="price"
                      required
                      maxLength={60}
                      placeholder="LKR 120,000"
                      defaultValue={job.price}
                    />
                  </label>
                  <label>
                    Scope and delivery
                    <textarea name="terms" required maxLength={1500} defaultValue={job.terms} />
                  </label>
                  <button disabled={busy} className={s.primary}>
                    Send offer
                  </button>
                </form>
              )}
              {admin && active(job) && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const f = new FormData(e.currentTarget),
                      progress = Number(f.get("progress"));
                    void patch({
                      progress,
                      update: String(f.get("update")),
                      milestones: arrayUnion({
                        date: new Date().toISOString(),
                        note: String(f.get("update")),
                        percent: progress,
                      }),
                      status: progress === 100 ? "Complete" : "Active",
                    });
                  }}
                >
                  <label>
                    Progress %
                    <input
                      required
                      type="number"
                      min={0}
                      max={100}
                      name="progress"
                      defaultValue={job.progress || 0}
                    />
                  </label>
                  <label>
                    Latest milestone
                    <textarea required name="update" maxLength={1200} defaultValue={job.update} />
                  </label>
                  <button disabled={busy}>Publish update</button>
                </form>
              )}
            </article>
          </div>
        )}
      </main>
    </div>
  );
}
