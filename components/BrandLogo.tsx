"use client";

import { useEffect, useRef, useState } from "react";
import { marks, morph } from "@/lib/logoMorph";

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

/**
 * The My Digital Setups logo. `dark` is for dark backgrounds.
 * `animated` plays the three marks once per visit and shortens the name to MDS while the page is scrolled.
 */
export default function BrandLogo({ dark, animated }: { dark?: boolean; animated?: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const [intro, setIntro] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const open = !intro && !scrolled;

  useEffect(() => {
    if (!animated) return;
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [animated]);

  useEffect(() => {
    if (!animated || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem("logo-intro")) return;
    } catch {
      return; // storage is blocked, so "once per visit" cannot be kept
    }
    const paths = [...svg.current!.querySelectorAll("path")];
    const stop = new AbortController();
    const { signal } = stop;

    (async () => {
      await wait(500);
      if (signal.aborted) return;
      sessionStorage.setItem("logo-intro", "1");
      setIntro(true);
      await morph(paths, "parcel", "shop", signal);
      await wait(550);
      await morph(paths, "shop", "tick", signal);
      await wait(450);
      if (signal.aborted) return;
      setTimeout(() => setIntro(false), 250);
      await morph(paths, "tick", "parcel", signal);
    })();
    return () => stop.abort();
  }, [animated]);

  return (
    <span role="img" aria-label="My Digital Setups, a Nabla-X company" className="inline-flex items-center gap-2.5 whitespace-nowrap">
      <svg
        ref={svg}
        viewBox="0 0 100 100"
        className={`w-10 h-10 shrink-0 ${dark ? "text-white" : "text-brand-dark"}`}
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {marks.parcel.map(([d, width], i) => (
          <path key={i} d={d} strokeWidth={width} className={i < 4 ? "fill-current stroke-current" : "fill-brand-green stroke-brand-green"} />
        ))}
      </svg>
      <span aria-hidden="true">
        <span className={`flex font-display text-[1.15rem] leading-6 font-bold ${dark ? "text-white" : "text-brand-dark"}`}>
          M<Rest open={open}>{"y\u00a0"}</Rest>D<Rest open={open}>{"igital\u00a0"}</Rest>S<Rest open={open}>etups</Rest>
        </span>
        <span
          className={`block w-0 text-xs leading-4 font-medium text-muted transition-[height,opacity] duration-300 ${
            open ? "h-4 opacity-100 delay-300" : "h-0 opacity-0"
          }`}
        >
          A Nabla-<span className={`font-bold ${dark ? "text-[#D4AF37]" : "text-[#80640F]"}`}>X</span> Company
        </span>
      </span>
    </span>
  );
}
