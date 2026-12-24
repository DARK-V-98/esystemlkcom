"use client";
import { useEffect, useState } from "react";
import { WHATSAPP } from "@/data/contact";
import Studio from "@/components/studio/Studio";
import s from "@/components/studio/studio.module.css";
const items = ["Ceylon tea", "Iced coffee", "Lime soda"],
  prices = [250, 650, 400],
  initial = [8, 6, 4];
const modes = [
  "Counter",
  "Kitchen",
  "Inventory",
  "Rooms",
  "Classroom",
  "Reports",
  "Appointments",
  "Store",
  "Campaigns",
  "Website",
  "Invoices",
  "Customers",
];
const money = (n: number) => "Rs. " + n.toLocaleString("en-US");
function Desk({ embedded }: { embedded: boolean }) {
  const [tab, move] = useState(0),
    [stock, update] = useState(initial),
    [cart, change] = useState([0, 0, 0]),
    [sales, record] = useState<{ qty: number[]; total: number; ready: boolean }[]>([]),
    [rooms, book] = useState<string[]>([]),
    [students, mark] = useState<string[]>([]);
  const [slot, reserve] = useState("");
  const [order, advance] = useState(0);
  const [budget, spend] = useState(5000);
  const [compact, resize] = useState(false);
  const [follow, remind] = useState("");
  useEffect(() => {
    if (!embedded) return;
    function choose() {
      const selection = document.getElementById("playground")?.dataset.selection;
      if (selection) move(Math.max(0, modes.indexOf(selection)));
    }
    choose();
    window.addEventListener("demochange", choose);
    return () => window.removeEventListener("demochange", choose);
  }, [embedded]);
  const total = cart.reduce((sum, n, i) => sum + n * prices[i], 0),
    last = sales.at(-1);
  function adjust(i: number, d: number) {
    change(cart.map((v, j) => (j === i ? v + d : v)));
  }
  return (
    <>
      <label>
        What kind of business do you run?
        <select value={tab} onChange={(e) => move(Number(e.target.value))}>
          <option disabled value="">
            Find a demo
          </option>
          {[
            "Café",
            "Restaurant",
            "Retail shop",
            "Guesthouse",
            "School",
            "Multi-branch business",
            "Salon",
            "Online shop",
            "Advertising agency",
            "Web studio",
            "Freelance business",
            "Service business",
          ].map((v, i) => (
            <option key={v} value={i}>
              {v} · {modes[i]}
            </option>
          ))}
        </select>
      </label>
      <div className={s.choices}>
        {modes.map((m, i) => (
          <button key={m} aria-pressed={tab === i} onClick={() => move(i)}>
            {m}
          </button>
        ))}
      </div>
      <div key={tab} className={s.panel}>
        <small>Demo / {modes[tab]}</small>
        {tab === 0 && (
          <>
            <h2>Take a café order</h2>
            {items.map((v, i) => (
              <div className={s.row} key={v}>
                <span>
                  {v}
                  <p>
                    {money(prices[i])} · {stock[i]} left
                  </p>
                </span>
                <button
                  disabled={!cart[i]}
                  aria-label={"Remove " + v}
                  onClick={() => adjust(i, -1)}
                >
                  −
                </button>
                {cart[i]}
                <button
                  disabled={cart[i] >= stock[i]}
                  aria-label={"Add " + v}
                  onClick={() => adjust(i, 1)}
                >
                  +
                </button>
              </div>
            ))}
            <button
              className={s.primary}
              disabled={!total}
              onClick={() => {
                record([...sales, { qty: cart, total, ready: false }]);
                update(stock.map((n, i) => n - cart[i]));
                change([0, 0, 0]);
              }}
            >
              Complete sale · {money(total)}
            </button>
            {last && (
              <p role="status">
                Receipt #{sales.length} ·{" "}
                {last.qty
                  .map((q, i) => (q ? q + " × " + items[i] : ""))
                  .filter(Boolean)
                  .join(", ")}{" "}
                · {money(last.total)} <button onClick={() => move(1)}>View kitchen →</button>
              </p>
            )}
          </>
        )}
        {tab === 1 && (
          <>
            <h2>Kitchen queue</h2>
            {!sales.some((x) => !x.ready) && (
              <button onClick={() => move(0)}>No open orders. Go to counter →</button>
            )}
            {sales.map(
              (x, i) =>
                !x.ready && (
                  <div key={i} className={s.row}>
                    <span>
                      #{i + 1}
                      {x.qty
                        .map((q, j) => (q ? q + " × " + items[j] : ""))
                        .filter(Boolean)
                        .join(", ")}
                    </span>
                    <button
                      onClick={() =>
                        record(sales.map((a, j) => (i === j ? { ...a, ready: true } : a)))
                      }
                    >
                      Mark ready
                    </button>
                  </div>
                ),
            )}
          </>
        )}
        {tab === 2 && (
          <>
            <h2>Stock on hand</h2>
            {items.map((v, i) => (
              <div key={v} className={s.row}>
                <span>
                  {v} · {stock[i]} {stock[i] <= 2 && " · Running low"}
                </span>
                <button onClick={() => update(stock.map((n, j) => (j === i ? n + 5 : n)))}>
                  Restock +5
                </button>
              </div>
            ))}
          </>
        )}
        {(tab === 3 || tab === 4) && (
          <>
            <h2>{tab === 3 ? "Tonight’s bookings" : "Today’s attendance"}</h2>
            {(tab === 3
              ? ["Room 201", "Room 202", "Room 203"]
              : ["Asha", "Nimal", "Sara", "Dinesh"]
            ).map((v) => {
              const a = tab === 3 ? rooms : students,
                on = a.includes(v);
              return (
                <div key={v} className={s.row}>
                  <span>{v}</span>
                  <button
                    aria-pressed={on}
                    onClick={() =>
                      (tab === 3 ? book : mark)(on ? a.filter((x) => x !== v) : [...a, v])
                    }
                  >
                    {tab === 3 ? (on ? "Booked · Cancel" : "Book room") : on ? "Present" : "Absent"}
                  </button>
                </div>
              );
            })}
          </>
        )}
        {tab === 5 && (
          <>
            <h2>{money(sales.reduce((sum, x) => sum + x.total, 0))} in café sales</h2>
            {[
              ["Orders", sales.length],
              ["Ready", sales.filter((x) => x.ready).length],
              ["Rooms booked", rooms.length + " / 3"],
              ["Students present", students.length + " / 4"],
            ].map(([k, v]) => (
              <div key={k} className={s.row}>
                <span>{k}</span>
                {v}
              </div>
            ))}
          </>
        )}
        {tab === 6 && (
          <>
            <h2>Book a haircut</h2>
            <p>Pick a time for Saturday. You can change it here.</p>
            {["9 am", "11 am", "2 pm"].map((t) => (
              <button key={t} aria-pressed={slot === t} onClick={() => reserve(t)}>
                {t}
              </button>
            ))}
            <p role="status">{slot && "Booked for Saturday at " + slot}</p>
            {slot && <button onClick={() => reserve("")}>Cancel booking</button>}
          </>
        )}
        {tab === 7 && (
          <>
            <h2>Order Ceylon tea</h2>
            <p>
              One pack · {money(prices[0])} · {stock[0] - cart[0]} available after counter
              reservations
            </p>
            <progress value={order} max={4} />
            <p role="status">
              {
                [
                  "Ready to order",
                  "Order received. Stock updated.",
                  "Packed for delivery",
                  "On the way · Expected by 4 pm",
                  "Delivered",
                ][order]
              }
            </p>
            <button
              disabled={stock[0] <= cart[0] && !order}
              onClick={() => {
                if (!order) {
                  update([stock[0] - 1, ...stock.slice(1)]);
                  record([...sales, { qty: [1, 0, 0], total: prices[0], ready: true }]);
                }
                advance((order + 1) % 5);
              }}
            >
              {
                [
                  "Place sample order",
                  "Pack order",
                  "Send with courier",
                  "Mark delivered",
                  "Start again",
                ][order]
              }
            </button>
          </>
        )}
        {tab === 8 && (
          <>
            <h2>Where would you spend {money(budget)}?</h2>
            <label>
              Sample ad budget
              <input
                type="range"
                min="1000"
                max="25000"
                step="500"
                value={budget}
                onChange={(e) => spend(+e.target.value)}
              />
            </label>
            {[
              ["Search", 250],
              ["Social", 400],
            ].map(([label, cost]) => (
              <div key={label}>
                <p>
                  {label} · {Math.floor(budget / Number(cost))} enquiries at {money(Number(cost))}{" "}
                  each
                </p>
                <progress max={100} value={budget / Number(cost)} />
              </div>
            ))}
            <small>Made-up costs for comparison only</small>
          </>
        )}
        {tab === 9 && (
          <>
            <h2>A café on two screens</h2>
            <button onClick={() => resize(!compact)}>
              Show {compact ? "desktop" : "phone"} layout
            </button>
            <div className={s.preview} style={{ maxWidth: compact ? 190 : 520 }}>
              <strong>Hill Street Café</strong>
              <p>Open daily from 8 am</p>
              <button onClick={() => move(0)}>See the menu</button>
            </div>
          </>
        )}
        {tab === 10 && (
          <>
            <h2>Your latest invoice</h2>
            {last ? (
              <>
                <small>Sample #{sales.length}</small>
                {last.qty.map((q, i) =>
                  q > 0 ? (
                    <p key={i}>
                      {q} × {items[i]} · {money(q * prices[i])}
                    </p>
                  ) : null,
                )}
                <h3>Total paid · {money(last.total)}</h3>
              </>
            ) : (
              <button onClick={() => move(0)}>Make a sale first</button>
            )}
          </>
        )}
        {tab === 11 && (
          <>
            <h2>Follow up with Nila</h2>
            <p>Asked for a price on 20 packs of tea.</p>
            <label>
              Call back on
              <input type="date" value={follow} onChange={(e) => remind(e.target.value)} />
            </label>
            <p role="status">{follow && "Sample reminder set for " + follow}</p>
          </>
        )}
      </div>
      <a
        className={s.primary}
        onClick={() => {
          const topic = modes[tab];
          if (embedded) {
            document.getElementById("quote")!.dataset.topic = topic;
            window.dispatchEvent(new Event("briefchange"));
          }
        }}
        href={embedded ? "#quote" : "/quote?demo=" + modes[tab]}
      >
        Discuss a similar project ↗
      </a>
      <a
        className={s.whatsapp}
        target="_blank"
        rel="noreferrer"
        href={
          "https://wa.me/" +
          WHATSAPP +
          "?text=" +
          encodeURIComponent(
            "Hi ESYSTEMLK, I tried the " +
              modes[tab] +
              " demo. Could we talk about something similar for my business?",
          )
        }
      >
        Ask on WhatsApp ↗
      </a>
    </>
  );
}
export default function Client({ embedded = false }: { embedded?: boolean }) {
  const [session, reset] = useState(0);
  return (
    <Studio embedded={embedded} active="playground">
      <div data-stage="" className={s.split}>
        <div>
          <small>Software playground</small>
          <h1>Try it yourself.</h1>
          <p>
            Sell a coffee, send the order to the kitchen and check what’s left in stock. Or pick a
            demo that fits your business.
          </p>
          <em>Sample data · resets on reload</em>
          <button onClick={() => reset(session + 1)}>Reset demo ↺</button>
        </div>
        <div>
          <Desk key={session} embedded={embedded} />
        </div>
      </div>
    </Studio>
  );
}
