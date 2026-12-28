"use client";

import { useEffect, useRef, useState } from "react";

/** Sets data-in="true" once its content is on screen, so visuals inside can draw themselves with CSS. */
export default function InView({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.35 }
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-in={seen} className={`group/in ${className}`} aria-hidden="true">
      {children}
    </div>
  );
}
