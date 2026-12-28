"use client";

import { Pause, Play } from "lucide-react";
import { toggleMotion, useMotion } from "@/lib/useMotion";

/** Hidden for visitors who already turned motion off on their device. */
export default function MotionToggle({ label = false }: { label?: boolean }) {
  const on = useMotion();
  const Icon = on ? Pause : Play;
  const text = on ? "Pause animations" : "Play animations";
  return (
    <button
      type="button"
      onClick={toggleMotion}
      className="motion-reduce:hidden inline-flex items-center justify-center gap-2 min-w-9 h-9 rounded-lg text-muted hover:text-ink hover:bg-ink/5 transition-colors"
    >
      <Icon size={15} aria-hidden="true" />
      <span className={label ? "" : "sr-only"}>{text}</span>
    </button>
  );
}
