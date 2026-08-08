interface IconProps {
  size?: number;
  className?: string;
}

/** Maiden–mother–crone symbol: waxing crescent, full circle, waning crescent. */
export function TripleGoddess({ size = 24, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size / 2}
      viewBox="0 0 48 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 2a10 10 0 1 0 0 20 8 8 0 0 1 0-20Z" fill="currentColor" />
      <circle cx="24" cy="12" r="8" fill="currentColor" />
      <path d="M38 2a10 10 0 1 1 0 20 8 8 0 0 0 0-20Z" fill="currentColor" />
    </svg>
  );
}
