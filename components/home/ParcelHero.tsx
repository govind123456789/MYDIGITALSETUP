"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MessageCircle, RotateCcw, Play } from "lucide-react";
import { primary, secondary } from "@/components/page/styles";
import { FAN_OPEN, REVEAL_AT } from "@/lib/heroVideo";
import { useMotion } from "@/lib/useMotion";
import { ParcelDefs, SmallParcel } from "./Parcel";
import ParcelScene from "./ParcelScene";
import css from "./ParcelHero.module.css";

const delay = (d: number) => ({ "--d": d }) as React.CSSProperties;

/** Reads the clip's backdrop colour from its top right corner, so the page around it matches. */
function matchBackdrop(hero: HTMLElement, video: HTMLVideoElement) {
  try {
    const { videoWidth: w, videoHeight: h } = video;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const context = canvas.getContext("2d")!;
    context.drawImage(video, w * 0.94, h * 0.12, w * 0.04, h * 0.04, 0, 0, 1, 1);
    const rgb = [...context.getImageData(0, 0, 1, 1).data].slice(0, 3);
    if (Math.max(...rgb) > 90) return; // too light for white text: keep the page's charcoal
    hero.style.setProperty("--bg", `rgb(${rgb.join(" ")})`);
    hero.style.setProperty("--ghost", `rgb(${rgb.map((c) => Math.round(c + (255 - c) * 0.12)).join(" ")})`);
  } catch {
    // The clip cannot be read: the colours in the stylesheet stay.
  }
}

/** Cuts each card's picture out of the frame on screen. data-crop is x, y and size, as parts of the clip. */
function drawThumbs(hero: HTMLElement, video: HTMLVideoElement) {
  if (video.readyState < 2) return;
  const { videoWidth: w, videoHeight: h } = video;
  hero.querySelectorAll<HTMLCanvasElement>("canvas[data-crop]").forEach((canvas) => {
    const [x, y, size] = canvas.dataset.crop!.split(",").map(Number);
    canvas.getContext("2d")!.drawImage(video, x * w, y * h, size * w, size * w, 0, 0, 480, 480);
  });
}

type Props = { video: string | null; marketplaceCount: number; whatsapp: string };

export default function ParcelHero({ video: src, marketplaceCount, whatsapp }: Props) {
  const hero = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [fanned, setFanned] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [run, setRun] = useState(0); // counts replays of the drawing
  const motionOn = useMotion();
  const useVideo = Boolean(src) && !failed;

  const stalled = useRef<ReturnType<typeof setTimeout>>(undefined);

  const reveal = useCallback(() => setRevealed(true), []);

  const start = useCallback(() => {
    const v = video.current!;
    v.muted = true;
    // A clip that stalls half way still shows the text.
    clearTimeout(stalled.current);
    stalled.current = setTimeout(reveal, (REVEAL_AT + 5) * 1000);
    v.play().then(
      () => setBlocked(false),
      () => {
        if (v.error) return; // the error handler deals with it
        setBlocked(true);
        setRevealed(true);
      }
    );
  }, [reveal]);

  useEffect(() => {
    if (!useVideo) return;
    const v = video.current!;
    const root = hero.current!;
    const still = () =>
      matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("still");
    const stop = new AbortController();
    const on = (type: string, listener: () => void) => v.addEventListener(type, listener, { signal: stop.signal });

    const thumbs = () => {
      drawThumbs(root, v);
      setDrawn(true);
    };
    const ready = () => {
      matchBackdrop(root, v);
      if (!still()) return start();
      v.currentTime = Math.max(0, (Number.isFinite(v.duration) ? v.duration : FAN_OPEN + 1) - 0.05);
    };

    on("playing", () => setPlaying(true));
    on("timeupdate", () => {
      if (still()) return;
      if (v.currentTime >= REVEAL_AT) {
        setRevealed(true);
        thumbs();
      }
      if (v.currentTime >= FAN_OPEN) setFanned(true);
    });
    on("ended", () => {
      setRevealed(true);
      setFanned(true);
      thumbs();
    });
    on("seeked", () => still() && thumbs());
    on("error", () => setFailed(true));
    if (still()) {
      setRevealed(true);
      setFanned(true);
    }
    if (v.error) setFailed(true);
    else if (v.readyState >= 2) ready();
    else on("loadeddata", ready);

    // Never leave the page empty: a clip that has not loaded by now gives way to the drawing.
    const late = setTimeout(() => v.readyState < 2 && setFailed(true), 8000);
    // Someone moving with the keyboard needs the buttons now.
    const onKey = (e: KeyboardEvent) => e.key === "Tab" && reveal();
    document.addEventListener("keydown", onKey, { signal: stop.signal });
    return () => {
      stop.abort();
      clearTimeout(late);
      clearTimeout(stalled.current);
    };
  }, [useVideo, start, reveal]);

  // Pausing animations half way through goes straight to the end of the clip.
  useEffect(() => {
    const v = video.current;
    // motionOn is also false for a moment while the page loads, so ask the page itself.
    const still = document.documentElement.classList.contains("still");
    if (still && !motionOn && v && !v.paused && v.duration) v.currentTime = v.duration;
  }, [motionOn]);

  function replay() {
    if (!useVideo) return setRun((n) => n + 1);
    setRevealed(false);
    setFanned(false);
    setPlaying(false);
    setDrawn(false);
    video.current!.currentTime = 0;
    start();
  }

  const state = [
    css.hero,
    useVideo ? css.video : css.drawing,
    playing && css.playing,
    revealed && css.revealed,
    useVideo && fanned && css.fanned,
    drawn && css.drawn,
    !motionOn && css.paused,
  ];

  const thumb = (crop: string, viewBox: string, caption: string) => (
    <div className={css.thumb}>
      {useVideo ? (
        <canvas width={480} height={480} data-crop={crop} aria-hidden="true" />
      ) : (
        <svg viewBox={viewBox} className="absolute inset-0 w-full h-full" aria-hidden="true">
          {caption === "One parcel in" ? (
            <SmallParcel />
          ) : (
            [[-58, -8, 0.62, -14], [2, -44, 0.8, 0], [62, -6, 0.62, 14], [-26, 40, 0.5, -6], [32, 42, 0.5, 8]].map(([x, y, s, r]) => (
              <g key={x} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
                <SmallParcel />
              </g>
            ))
          )}
        </svg>
      )}
      <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-darker to-transparent px-4 pt-10 pb-3 text-sm text-ink">{caption}</p>
    </div>
  );

  return (
    <section ref={hero} className={`bg-brand-darker text-ink ${state.filter(Boolean).join(" ")}`}>
      <ParcelDefs />
      {useVideo ? (
        <video ref={video} src={src!} className={css.media} muted playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
      ) : (
        <ParcelScene key={run} />
      )}
      <p className={`font-display ${css.word}`} aria-hidden="true">
        SCALE
      </p>
      <div className={css.shade} aria-hidden="true" />

      <div className={css.ui}>
        <div className="w-full max-w-[75rem] mx-auto px-4 sm:px-6 lg:pt-28 pb-10 lg:pb-9 grid lg:grid-cols-[23rem_19rem] xl:grid-cols-[28rem_22rem] gap-12 justify-between items-end">
          <div>
            <h1
              className={`font-display text-[2.6rem] sm:text-6xl lg:text-[clamp(2.8rem,4.5vw,4.3rem)] font-semibold leading-none ${css.rv}`}
              style={delay(1)}
            >
              Sell on every marketplace. <span className="block pb-[.12em] text-gradient-gold">Get paid for every order.</span>
            </h1>
            <p className={`mt-5 text-lg text-muted max-w-md lg:max-w-[19rem] xl:max-w-sm ${css.rv}`} style={delay(2)}>
              We set up and run your seller accounts, then check every fee, return and payout so the money you earn reaches
              you.
            </p>
            <div className={`mt-8 flex flex-wrap gap-3 ${css.rv}`} style={delay(3)}>
              <Link href="/services/account-audit" className={primary}>
                Get a free account audit
              </Link>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 ${secondary}`}>
                <MessageCircle size={18} /> WhatsApp us
              </a>
            </div>
          </div>

          <div className="max-w-md lg:max-w-none">
            <p className={`flex items-center gap-3 mb-5 ${css.rv}`} style={delay(4)}>
              <span className="flex -space-x-2" aria-hidden="true">
                {[0, 1, 2, 3].map((i) => (
                  <svg key={i} viewBox="-60 -60 120 124" className="w-8 h-8 rounded-full bg-night ring-2 ring-brand-darker p-1.5">
                    <SmallParcel />
                  </svg>
                ))}
              </span>
              <span>
                <strong className="font-semibold">100+ sellers</strong> <span className="text-muted">across India</span>
              </span>
            </p>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { d: 5, crop: "0.42,0.55,0.18", box: "-78 -86 156 156", caption: "One parcel in", value: marketplaceCount, label: "marketplaces" },
                { d: 6, crop: "0.36,0.22,0.24", box: "-104 -104 208 208", caption: "Every order out", value: "24 hours", label: "to start onboarding" },
              ].map((c) => (
                <div key={c.caption} className={css.rv} style={delay(c.d)}>
                  <div className={`overflow-hidden rounded-2xl border border-line bg-night shadow-lift ${c.d === 6 ? "lg:mt-5 lg:-mb-5" : ""}`}>
                    {thumb(c.crop, c.box, c.caption)}
                    <p className="px-4 pt-2 pb-4">
                      <span className="block font-display text-2xl lg:text-xl xl:text-2xl font-semibold whitespace-nowrap">{c.value}</span>
                      <span className="text-sm text-muted">{c.label}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={`w-full max-w-[75rem] mx-auto px-4 sm:px-6 pb-5 ${css.rv}`} style={delay(7)}>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line pt-4 min-[1400px]:pr-0 lg:pr-20 text-sm text-muted">
            <p>Consult, grow, succeed</p>
            <p>Meerut, U.P. and Falna, Rajasthan</p>
            <button
              type="button"
              onClick={replay}
              className={`${motionOn ? "" : "invisible"} inline-flex items-center gap-2 min-h-11 rounded-lg border border-line bg-ink/5 px-4 font-medium text-ink hover:bg-ink/10 transition-colors`}
            >
              <RotateCcw size={15} aria-hidden="true" /> Replay
            </button>
          </div>
        </div>
      </div>

      {useVideo && blocked && (
        <button
          type="button"
          onClick={replay}
          className="absolute left-1/2 top-[30svh] lg:top-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-4 font-semibold backdrop-blur-md hover:bg-white/20 transition-colors"
        >
          <Play size={18} aria-hidden="true" /> Play intro
        </button>
      )}
    </section>
  );
}
