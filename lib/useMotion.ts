"use client";

import { useSyncExternalStore } from "react";

// One switch for everything on the site that keeps moving: the logo and the example board.
const KEY = "motion";
const listeners = new Set<() => void>();
let paused: boolean | undefined;

function isOn() {
  if (paused === undefined) {
    try {
      paused = localStorage.getItem(KEY) === "off";
    } catch {
      paused = false;
    }
  }
  return !paused && !matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribe(listener: () => void) {
  const device = matchMedia("(prefers-reduced-motion: reduce)");
  listeners.add(listener);
  device.addEventListener("change", listener);
  return () => {
    listeners.delete(listener);
    device.removeEventListener("change", listener);
  };
}

export function toggleMotion() {
  paused = isOn();
  try {
    localStorage.setItem(KEY, paused ? "off" : "on");
  } catch {
    // Storage is blocked: the choice lasts until the page is reloaded.
  }
  document.documentElement.classList.toggle("still", paused);
  listeners.forEach((listener) => listener());
}

export const useMotion = () => useSyncExternalStore(subscribe, isOn, () => false);
