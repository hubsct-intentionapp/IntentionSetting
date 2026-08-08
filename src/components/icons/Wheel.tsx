interface IconProps {
  size?: number;
  className?: string;
}

/** An 8-spoke wheel, marking a Wheel of the Year / sabbat entry (as opposed to a moon cycle). */
export function Wheel({ size = 24, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 3v18M3 12h18M5.64 5.64l12.72 12.72M18.36 5.64 5.64 18.36"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}
