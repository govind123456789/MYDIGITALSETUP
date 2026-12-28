"use client";

import { useEffect, useRef, useState } from "react";
import { Check, CircleAlert, LoaderCircle, Send } from "lucide-react";
import MotionToggle from "@/components/MotionToggle";
import { useMotion } from "@/lib/useMotion";

type Order = { item: string; market: string; due: number; paid: number; why?: string };

// Made-up orders. They arrive one by one and start again after the last.
const orders: Order[] = [
  { item: "Cotton kurta, M", market: "Flipkart", due: 612, paid: 612 },
  { item: "Steel bottle, 1 L", market: "Amazon", due: 540, paid: 463, why: "Charged as 1 kg, weighs 480 g" },
  { item: "Bedsheet set", market: "Meesho", due: 705, paid: 705 },
  { item: "Running shoes, 8", market: "Myntra", due: 1890, paid: 1890 },
  { item: "Lunch box", market: "Amazon", due: 489, paid: 0, why: "Delivered, not paid" },
  { item: "Desk lamp", market: "Flipkart", due: 1240, paid: 1240 },
  { item: "Phone case", market: "Meesho", due: 199, paid: 162, why: "Wrong commission rate" },
  { item: "Basmati rice, 5 kg", market: "JioMart", due: 820, paid: 820 },
];
const FIRST = 7; // newest order when the page loads
const SHOWN = 5;
const ROW = 64; // px
const START = 18420; // recovered before the first order shown

const orderAt = (n: number) => orders[((n % orders.length) + orders.length) % orders.length];
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const gap = (o: Order) => o.due - o.paid;

function Status({ order, age }: { order: Order; age: number }) {
  if (age === 0)
    return (
      <span className="inline-flex items-center gap-1.5 text-muted">
        <LoaderCircle size={14} className="animate-spin" /> Checking
      </span>
    );
  if (!gap(order) || age >= 4)
    return (
      <span className="inline-flex items-center gap-1.5 text-accent">
        <Check size={14} strokeWidth={3} /> {gap(order) ? "Recovered" : "Paid in full"}
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-amber/25 px-2 py-0.5 text-ink">
      <CircleAlert size={14} /> {rupees(gap(order))} short
    </span>
  );
}

const stages = [
  { label: "Found", from: 1 },
  { label: "Claim sent", from: 2 },
  { label: "Recovered", from: 4 },
];

/** An example of the payment check we do for sellers, sped up. */
export default function PayoutBoard() {
  const [newest, setNewest] = useState(FIRST);
  const board = useRef<HTMLElement>(null);
  const motionOn = useMotion();

  useEffect(() => {
    if (!motionOn) return;
    let visible = false;
    const seen = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    seen.observe(board.current!);
    const timer = setInterval(() => visible && !document.hidden && setNewest((n) => n + 1), 2600);
    return () => {
      seen.disconnect();
      clearInterval(timer);
    };
  }, [motionOn]);

  let recovered = START;
  for (let n = FIRST - 3; n <= newest - 4; n++) recovered += gap(orderAt(n));

  const claims = [];
  for (let n = newest - 1; claims.length < 3; n--) if (gap(orderAt(n))) claims.push(n);

  return (
    <figure ref={board} className="rounded-2xl border border-line bg-card shadow-lift overflow-hidden">
      <figcaption className="flex items-center justify-between gap-4 border-b border-line pl-5 pr-3 py-3">
        <span className="font-semibold">
          Payment check <span className="font-normal text-muted">Example, sped up</span>
        </span>
        <MotionToggle />
      </figcaption>
      <div className="grid lg:grid-cols-[1.6fr_1fr]">
        <div className="relative overflow-hidden" style={{ height: ROW * SHOWN }}>
          {Array.from({ length: SHOWN + 1 }, (_, age) => {
            const n = newest - age;
            const order = orderAt(n);
            return (
              <div
                key={n}
                className="absolute inset-x-0 top-0 transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)]"
                style={{ height: ROW, transform: `translateY(${age * ROW}px)` }}
                aria-hidden={age === SHOWN}
              >
                <div
                  className={`h-full border-b border-line px-5 grid grid-cols-[1fr_auto] sm:grid-cols-[1.35fr_.9fr_8.5rem] items-center gap-4 ${
                    n > FIRST ? "animate-arrive" : ""
                  }`}
                >
                  <span className="min-w-0">
                    <span className="block truncate font-medium leading-tight">{order.item}</span>
                    <span className="block truncate text-sm text-muted">{age > 0 && order.why ? order.why : order.market}</span>
                  </span>
                  <span className="hidden sm:block font-mono text-sm">
                    {rupees(order.paid)} <span className="text-muted">of {rupees(order.due)}</span>
                  </span>
                  <span className="text-sm font-medium justify-self-end sm:justify-self-start">
                    <Status order={order} age={age} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="border-t lg:border-t-0 lg:border-l border-line p-5 sm:p-6 flex flex-col gap-6 justify-between">
          <div>
            <p className="text-sm text-muted">Recovered this month</p>
            <p className="mt-1 font-display text-5xl font-semibold tabular-nums">{rupees(recovered)}</p>
          </div>
          <ul className="space-y-4">
            {claims.map((n) => {
              const order = orderAt(n);
              const age = newest - n;
              const at = stages.filter((s) => age >= s.from).length;
              return (
                <li key={n}>
                  <p className="flex justify-between gap-3 text-sm">
                    <span className="truncate font-medium">{order.item}</span>
                    <span className="inline-flex items-center gap-1.5 text-muted whitespace-nowrap">
                      {at === 2 && <Send size={13} />}
                      {stages[at - 1].label}
                    </span>
                  </p>
                  <span className="mt-2 grid grid-cols-3 gap-1" aria-hidden="true">
                    {stages.map((s, i) => (
                      <span key={s.label} className="h-1.5 rounded-full bg-line overflow-hidden">
                        <span
                          className="block h-full rounded-full bg-brand-green origin-left transition-transform duration-700"
                          style={{ transform: `scaleX(${i < at ? 1 : 0})` }}
                        />
                      </span>
                    ))}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </figure>
  );
}
