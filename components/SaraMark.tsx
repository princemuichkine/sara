export function SaraMark({ size = 72 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      aria-hidden
      className="sara-icon"
    >
      <g transform="translate(36 40)">
        <rect x="-2.2" y="-34" width="4.4" height="10" rx="2.2" fill="#FFF4E6" />
        <rect x="-2.2" y="-34" width="4.4" height="10" rx="2.2" fill="#FFF4E6" transform="rotate(32)" />
        <rect x="-2.2" y="-34" width="4.4" height="10" rx="2.2" fill="#FFF4E6" transform="rotate(-32)" />
      </g>
      <circle cx="36" cy="42" r="24" fill="#FFF4E6" />
      <circle cx="36" cy="42" r="18" fill="#2563EB" />
      <circle cx="29.5" cy="39" r="2" fill="#FFFFFF" />
      <circle cx="42.5" cy="39" r="2" fill="#FFFFFF" />
      <path
        d="M29 46.5c2.2 2.6 5 3.8 7 3.8s4.8-1.2 7-3.8"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
