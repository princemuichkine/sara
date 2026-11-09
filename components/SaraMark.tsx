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
            x="-3.2"
            y="-32"
            width="6.4"
            height="11"
            rx="3.2"
            fill={SUN}
            transform={`rotate(${angle})`}
          />
        ))}
      </g>
      <circle cx="36" cy="36" r="18.5" fill={SUN} />
      <path
        d="M26.5 34.2c1.3-2.1 3.4-2.1 4.7 0"
        fill="none"
        stroke={SUN_INK}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M40.8 34.2c1.3-2.1 3.4-2.1 4.7 0"
        fill="none"
        stroke={SUN_INK}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M26.5 40.2c2.6 5.4 6.2 7.6 9.5 7.6s6.9-2.2 9.5-7.6"
        fill="none"
        stroke={SUN_INK}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
    </svg>
  );
}
