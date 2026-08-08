interface IconProps {
  size?: number;
  className?: string;
}

/** A small 4-point sparkle, used as a decorative celestial accent (DR-3). */
export function Star({ size = 16, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0 14 10 24 12 14 14 12 24 10 14 0 12 10 10Z" fill="currentColor" />
    </svg>
  );
}
