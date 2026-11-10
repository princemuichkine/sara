"use client";

import { memo, useEffect, useRef, useState } from "react";
import {
  createRingEngine,
  piecePath,
  RING_BAND,
  RING_BAND_SMALL,
  RING_RADIUS,
  type RingEngine,
  type RingFrame,
  type RingMood,
} from "@/lib/ring";

/** Same slow clock as the Nomad preview, so the ring drifts instead of sitting still. */
const DRIFT = 0.28;
const CANVAS = 1024;
const SEED = 0x5a7a21;
const STILL_SECONDS = 3;
const GOLD = "#E2A23A";

/** Arrival, the same sequence the Nomad mark plays. */
const GREET: readonly { mood: RingMood; ms?: number }[] = [
  { mood: "waking", ms: 1600 },
  { mood: "listening", ms: 1500 },
  { mood: "waiting", ms: 1600 },
  { mood: "idle" },
];

function settled(mood: RingMood): RingEngine {
  const engine = createRingEngine(SEED, mood);
  engine.step(0);
  for (let elapsed = 0; elapsed < STILL_SECONDS; elapsed += 0.05) {
    engine.step(0.05);
  }
  return engine;
}

/** The live ring. One band, the same engine as the Nomad preview. */
export const SaraMark = memo(function SaraMark({
  size = 72,
  awake = false,
  greet = false,
}: {
  size?: number;
  awake?: boolean;
  greet?: boolean;
}) {
  const mood: RingMood | null = greet && !awake ? null : awake ? "listening" : "idle";
  const engine = useRef<RingEngine | null>(null);
  const [frame, setFrame] = useState<RingFrame>(() =>
    settled(mood ?? "idle").step(0),
  );

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const greeting = mood == null && greet && !reduced;
    const ring = greeting
      ? createRingEngine(SEED, "waking")
      : settled(mood ?? "idle");
    engine.current = ring;
    if (reduced) {
      setFrame(ring.step(0));
      return;
    }

    let beat = 0;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const queue = () => {
      const step = GREET[beat];
      if (!greeting || step?.ms == null) return;
      timer = setTimeout(() => {
        beat += 1;
        const next = GREET[beat];
        if (next) ring.setMood(next.mood);
        queue();
      }, step.ms);
    };
    queue();

    const interval = 1000 / (size < 56 ? 20 : 30);
    let last = performance.now();
    let pending = 0;
    let handle = 0;
    const tick = (now: number) => {
      pending += now - last;
      last = now;
      if (pending >= interval) {
        let next: RingFrame | null = null;
        while (pending > 0) {
          const slice = Math.min(pending, 50);
          next = ring.step((slice / 1000) * DRIFT);
          pending -= slice;
        }
        pending = 0;
        if (next) setFrame(next);
      }
      handle = requestAnimationFrame(tick);
    };
    handle = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(handle);
      if (timer) clearTimeout(timer);
    };
  }, [greet, mood, size]);

  useEffect(() => {
    if (mood != null) engine.current?.setMood(mood);
  }, [mood]);

  const legible = size >= 64;
  const radius = CANVAS * RING_RADIUS;
  const band = radius * (legible ? RING_BAND : RING_BAND_SMALL);
  const mid = CANVAS / 2;
  const transform = `translate(${mid + frame.dx * radius} ${mid + frame.dy * radius}) scale(${frame.sx} ${frame.sy})`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${CANVAS} ${CANVAS}`}
      aria-hidden
      className="sara-icon"
    >
      <g transform={transform}>
        {frame.pieces.map((piece, index) => {
          if (piece.alpha <= 0.01) return null;
          const body = piecePath(0, 0, radius, band, piece, legible);
          if (body === "") return null;
          return <path d={body} fill={GOLD} fillOpacity={piece.alpha} key={index} />;
        })}
      </g>
    </svg>
  );
});
