const SUN = "#E2A23A";
const SUN_INK = "#6B3E09";
const rays = [0, 45, 90, 135, 180, 225, 270, 315];

export function SaraMark({ size = 72 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      aria-hidden
      className="sara-icon"
    >
      <g transform="translate(36 36)">
        {rays.map((angle) => (
          <rect
            key={angle}
            x="-2.6"
            y="-33"
            width="5.2"
            height="12"
            rx="2.6"
            fill={SUN}
            transform={`rotate(${angle})`}
          />
        ))}
      </g>
      <circle cx="36" cy="36" r="18" fill={SUN} />
      <circle cx="29.5" cy="33.5" r="2.1" fill={SUN_INK} />
      <circle cx="42.5" cy="33.5" r="2.1" fill={SUN_INK} />
      <path
        d="M27.5 38.5c2.4 4.2 5.6 6.2 8.5 6.2s6.1-2 8.5-6.2"
        fill="none"
        stroke={SUN_INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
