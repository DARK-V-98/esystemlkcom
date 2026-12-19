"use client";
import { useState } from "react";
import Studio from "@/components/studio/Studio";
import s from "@/components/studio/studio.module.css";
const items = ["Ceylon tea", "Iced coffee", "Lime soda"],
  prices = [250, 650, 400],
  initial = [8, 6, 4];
const modes = ["Counter", "Kitchen", "Inventory", "Rooms", "Classroom", "Reports"];
const money = (n: number) => "Rs. " + n.toLocaleString("en-US");
function Desk() {
  const [tab, move] = useState(0),
    [stock, update] = useState(initial),
    [cart, change] = useState([0, 0, 0]),
    [sales, record] = useState<{ qty: number[]; total: number; ready: boolean }[]>([]),
    [rooms, book] = useState<string[]>([]),
    [students, mark] = useState<string[]>([]);
  const total = cart.reduce((sum, n, i) => sum + n * prices[i], 0),
    last = sales.at(-1);
  function adjust(i: number, d: number) {
    change(cart.map((v, j) => (j === i ? v + d : v)));
  }
  return (
    <>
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
                  {v} · {stock[i]}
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
      </div>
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
          <h1>Run the counter.</h1>
          <p>
            Sell a coffee. Follow the ticket to the kitchen, then check what’s left in stock. Try
            room bookings and attendance in the same session.
          </p>
          <em>Sample data · resets on reload</em>
          <button onClick={() => reset(session + 1)}>Reset demo ↺</button>
        </div>
        <div>
          <Desk key={session} />
          <a className={s.primary} href={embedded ? "#quote" : "/quote"}>
            Plan your system ↗
          </a>
        </div>
      </div>
    </Studio>
  );
}
