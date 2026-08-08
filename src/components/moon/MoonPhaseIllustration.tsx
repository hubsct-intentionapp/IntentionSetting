import styles from './MoonPhaseIllustration.module.css';

interface MoonPhaseIllustrationProps {
  /** 0 = new moon, 0.5 = full moon, approaching 1 = new moon again. */
  phaseFraction: number;
  size?: number;
}

/**
 * Builds the SVG path for the illuminated region of the moon disc at a given phase
 * fraction, via a terminator ellipse + outer half-circle arc. Verified programmatically
 * (point-in-path testing) against all 8 named phases during development (DR-1) — the
 * progression this produces: New (dark) → waxing crescent/quarter/gibbous (left side lit,
 * growing) → full (fully lit) → waning gibbous/quarter/crescent (right side lit,
 * shrinking) → New. This is a decorative illustration, not a hemisphere-accurate
 * rendering — the left/right convention isn't astronomically tied to the viewer's
 * hemisphere.
 */
function buildLitPath(cx: number, cy: number, radius: number, phaseFraction: number): string {
  const angle = phaseFraction * 2 * Math.PI;
  const cosAngle = Math.cos(angle);
  const terminatorRadiusX = Math.abs(cosAngle) * radius;
  const isWaxing = phaseFraction < 0.5;
  const outerSweep = isWaxing ? 1 : 0;
  const isGibbous = cosAngle < 0;
  const innerSweep = isGibbous ? outerSweep : 1 - outerSweep;

  return [
    `M ${cx} ${cy - radius}`,
    `A ${terminatorRadiusX} ${radius} 0 0 ${innerSweep} ${cx} ${cy + radius}`,
    `A ${radius} ${radius} 0 0 ${outerSweep} ${cx} ${cy - radius}`,
    'Z',
  ].join(' ');
}

export function MoonPhaseIllustration({ phaseFraction, size = 160 }: MoonPhaseIllustrationProps) {
  const viewBoxSize = 100;
  const center = viewBoxSize / 2;
  const radius = center - 4;
  const litPath = buildLitPath(center, center, radius, phaseFraction);

  return (
    <svg
      className={styles.illustration}
      width={size}
      height={size}
      viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
      role="img"
      aria-label="Illustration of the current moon phase"
    >
      <circle cx={center} cy={center} r={radius} className={styles.shadow} />
      <path d={litPath} className={styles.lit} />
      <circle cx={center} cy={center} r={radius} className={styles.outline} />
    </svg>
  );
}
