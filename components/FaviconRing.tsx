"use client";

import { useEffect } from "react";
import {
  createRingEngine,
  piecePath,
  RING_BAND,
  RING_RADIUS,
  type RingFrame,
} from "@/lib/ring";

const CANVAS = 128;
const SEED = 0x5a7a21;
const FRAME_MS = 100;
const GOLD = "#E2A23A";

function draw(canvas: HTMLCanvasElement, frame: RingFrame): string {
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const radius = CANVAS * RING_RADIUS;
  const band = radius * RING_BAND;
  const mid = CANVAS / 2;
  ctx.clearRect(0, 0, CANVAS, CANVAS);
  ctx.save();
  ctx.translate(mid + frame.dx * radius, mid + frame.dy * radius);
  ctx.scale(frame.sx, frame.sy);
  ctx.fillStyle = GOLD;
  for (const piece of frame.pieces) {
    if (piece.alpha <= 0.01) continue;
    const body = piecePath(0, 0, radius, band, piece, true);
    if (body === "") continue;
    ctx.globalAlpha = piece.alpha;
    ctx.fill(new Path2D(body));
  }
  ctx.restore();
  return canvas.toDataURL("image/png");
}

function apply(href: string) {
  const links = document.querySelectorAll('link[rel="icon"]');
  const link = links.item(0);
  const icon =
    link instanceof HTMLLinkElement ? link : document.createElement("link");
  if (!(link instanceof HTMLLinkElement)) {
    icon.rel = "icon";
    document.head.appendChild(icon);
  }
  for (let index = 1; index < links.length; index += 1) {
    links.item(index)?.remove();
  }
  icon.type = "image/png";
  icon.href = href;
}

/** The tab icon, drawn from the same ring as the mark. */
export function FaviconRing() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = document.createElement("canvas");
    canvas.width = CANVAS;
    canvas.height = CANVAS;
    const engine = createRingEngine(SEED, reduced ? "idle" : "sweep");
    let frame = engine.step(0);
    if (reduced) {
      for (let elapsed = 0; elapsed < 3; elapsed += 0.05) {
        frame = engine.step(0.05);
      }
    }

    const paint = () => {
      const href = draw(canvas, frame);
      if (href !== "") apply(href);
    };
    paint();
    if (reduced) return;

    let last = performance.now();
    let handle = 0;
    const tick = (now: number) => {
      handle = requestAnimationFrame(tick);
      if (document.hidden) {
        last = now;
        return;
      }
      const elapsed = now - last;
      if (elapsed < FRAME_MS) return;
      last = now;
      let pending = elapsed / 1000;
      while (pending > 0) {
        const slice = Math.min(pending, 0.05);
        frame = engine.step(slice);
        pending -= slice;
      }
      paint();
    };
    handle = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(handle);
  }, []);

  return null;
}
