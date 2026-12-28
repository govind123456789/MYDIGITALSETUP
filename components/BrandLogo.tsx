"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { marks, morph, showMark, type MarkName } from "@/lib/logoMorph";
import { useMotion } from "@/lib/useMotion";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** The part of a word after its first letter. Slides shut so that only M, D and S are left. */
function Rest({ open, children }: { open: boolean; children: string }) {
  return (
    <span
      className={`grid transition-[grid-template-columns] duration-700 ease-[cubic-bezier(.65,0,.2,1)] ${
        open ? "grid-cols-[1fr]" : "grid-cols-[0fr]"
      }`}
    >
      <span className={`min-w-0 overflow-hidden transition-opacity duration-300 ${open ? "opacity-100 delay-200" : "opacity-0"}`}>
        {children}
      </span>
    </span>
  );
}

const REST = 3000; // how long each mark stays before the next one

/**
 * The My Digital Setups logo, with a link to Nabla-X under the name. `dark` is for dark backgrounds.
 * `animated` keeps the mark changing, opens the name from MDS once per visit, and shortens it while the page is scrolled.
 */
export default function BrandLogo({ dark, animated }: { dark?: boolean; animated?: boolean }) {
  const root = useRef<HTMLSpanElement>(null);
  const [intro, setIntro] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const motionOn = useMotion();
  const open = !intro && !scrolled;

  useEffect(() => {
    if (!animated) return;
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [animated]);

  useEffect(() => {
    if (!animated || !motionOn) return;
    const logo = root.current!;
    const paths = [...logo.querySelectorAll<SVGPathElement>("svg path")];
    const stop = new AbortController();
    const { signal } = stop;

    /** Waits, and keeps waiting while the logo is under the mouse or the tab is hidden. */
    const rest = async (ms: number) => {
      do await wait(ms);
      while (!signal.aborted && (document.hidden || logo.matches(":hover")));
    };

    async function openName() {
      try {
        if (sessionStorage.getItem("logo-intro")) return;
        sessionStorage.setItem("logo-intro", "1");
      } catch {
        return; // storage is blocked, so "once per visit" cannot be kept
      }
      setIntro(true);
      await morph(paths, "parcel", "shop", signal);
      await wait(550);
      await morph(paths, "shop", "tick", signal);
      await wait(450);
      setTimeout(() => setIntro(false), 250);
      await morph(paths, "tick", "parcel", signal);
    }

    (async () => {
      await wait(500);
      if (!signal.aborted) await openName();
      const order: MarkName[] = ["parcel", "shop", "tick"];
      for (let i = 0; !signal.aborted; i++) {
        await rest(REST);
        await morph(paths, order[i % 3], order[(i + 1) % 3], signal);
      }
    })();
    return () => {
      stop.abort();
      setIntro(false);
      showMark(paths, "parcel");
    };
  }, [animated, motionOn]);

  return (
    <span ref={root} className="relative inline-flex whitespace-nowrap">
      <Link href="/" aria-label="My Digital Setups home" className="inline-flex items-center gap-2.5 rounded">
        <svg
          viewBox="0 0 100 100"
          className={`w-10 h-10 shrink-0 ${dark ? "text-white" : "text-brand-dark dark:text-white"}`}
          strokeLinejoin="round"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {marks.parcel.map(([d, width], i) => (
            <path key={i} d={d} strokeWidth={width} className={i < 4 ? "fill-current stroke-current" : "fill-brand-green stroke-brand-green"} />
          ))}
        </svg>
        <span
          aria-hidden="true"
          className={`flex font-display text-[1.15rem] leading-6 font-bold text-ink transition-[padding] duration-300 ${open ? "pb-4" : ""}`}
        >
          M<Rest open={open}>{"y\u00a0"}</Rest>D<Rest open={open}>{"igital\u00a0"}</Rest>S<Rest open={open}>etups</Rest>
        </span>
      </Link>
      <a
        href="https://www.nablax.in/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit Nabla-X, our parent company (opens in a new tab)"
        className={`absolute left-[3.125rem] top-5 h-6 pt-0.5 text-xs leading-4 font-medium text-muted hover:text-ink hover:underline underline-offset-2 transition-[opacity,visibility] duration-300 ${
          open ? "opacity-100 delay-300" : "invisible opacity-0"
        }`}
      >
        A Nabla-<span className={`font-bold ${dark ? "text-[#D4AF37]" : "text-[#80640F] dark:text-[#D4AF37]"}`}>X</span> Company
      </a>
    </span>
  );
}
