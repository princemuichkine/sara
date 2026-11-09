"use client";

import { useId } from "react";

const rays = [
  { angle: -6, length: 13.5, width: 4.4, bend: 1.2, wash: "#F3C15A", delay: "0s" },
  { angle: 26, length: 8.5, width: 3.3, bend: -0.9, wash: "#E7A63A", delay: "0.45s" },
  { angle: 58, length: 15.5, width: 4.8, bend: 1.5, wash: "#F6D27A", delay: "0.15s" },
  { angle: 96, length: 10, width: 3.6, bend: -1.3, wash: "#E8A83C", delay: "0.7s" },
  { angle: 128, length: 14.5, width: 4.5, bend: 0.7, wash: "#F2BE4E", delay: "0.28s" },
  { angle: 164, length: 8, width: 3.2, bend: -1.1, wash: "#E39B32", delay: "0.55s" },
  { angle: 198, length: 15, width: 4.7, bend: 1.4, wash: "#F6D27A", delay: "0.1s" },
  { angle: 234, length: 9.5, width: 3.5, bend: -0.6, wash: "#E8A83C", delay: "0.82s" },
  { angle: 268, length: 13, width: 4.2, bend: 1, wash: "#F3C15A", delay: "0.36s" },
  { angle: 308, length: 8.8, width: 3.3, bend: -1.2, wash: "#E39B32", delay: "0.62s" },
] as const;

function n(value: number): number {
  return Math.round(value * 100) / 100;
}

function rayPath(length: number, width: number, bend: number): string {
  const base = -14.6;
  const tip = base - length;
  const neck = base - length * 0.42;
  return [
    `M${n(-width)} ${n(base)}`,
    `C${n(-width * 0.92)} ${n(neck)} ${n(-width * 0.28 + bend)} ${n(tip + length * 0.28)} ${n(bend * 0.4)} ${n(tip)}`,
    `C${n(width * 0.22 + bend)} ${n(tip + length * 0.24)} ${n(width * 0.95)} ${n(neck)} ${n(width)} ${n(base)}`,
    "Z",
  ].join("");
}

/** A painted sun. The rays sway, the disc stays. */
export function SaraMark({
  size = 72,
  awake = false,
}: {
  size?: number;
  awake?: boolean;
}) {
  const id = `sara-sun-${useId().replace(/:/g, "")}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden
      className={awake ? "sara-icon sara-icon-awake" : "sara-icon"}
    >
      <defs>
        <radialGradient id={id} cx="40%" cy="36%" r="70%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="46%" stopColor="#F8D56A" />
          <stop offset="100%" stopColor="#E7A23A" />
        </radialGradient>
      </defs>
      <circle className="ghibli-halo" cx="50" cy="50" r="34" fill="#F6C35A" />
      <g transform="translate(50 50)">
        {rays.map((ray) => (
          <g key={ray.angle} transform={`rotate(${ray.angle})`}>
            <path
              className="ghibli-ray"
              d={rayPath(ray.length, ray.width, ray.bend)}
              fill={ray.wash}
              style={{ animationDelay: ray.delay }}
            />
          </g>
        ))}
        <circle r="17.2" fill={`url(#${id})`} />
      </g>
    </svg>
  );
}
