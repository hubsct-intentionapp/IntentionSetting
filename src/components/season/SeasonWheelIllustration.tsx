import { WHEEL_OF_THE_YEAR_SABBATS } from '../../lib/season/sabbatNames';
import styles from './SeasonWheelIllustration.module.css';

interface SeasonWheelIllustrationProps {
  /** Name of the currently active sabbat — its wedge is highlighted. */
  currentSabbatName: string;
  size?: number;
}

const WEDGE_ANGLE_DEG = 360 / WHEEL_OF_THE_YEAR_SABBATS.length;

function polarPoint(cx: number, cy: number, radius: number, angleDeg: number): [number, number] {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + radius * Math.cos(angleRad), cy + radius * Math.sin(angleRad)];
}

function buildWedgePath(cx: number, cy: number, radius: number, index: number): string {
  const startAngle = index * WEDGE_ANGLE_DEG;
  const endAngle = startAngle + WEDGE_ANGLE_DEG;
  const [x1, y1] = polarPoint(cx, cy, radius, startAngle);
  const [x2, y2] = polarPoint(cx, cy, radius, endAngle);
  return [`M ${cx} ${cy}`, `L ${x1} ${y1}`, `A ${radius} ${radius} 0 0 1 ${x2} ${y2}`, 'Z'].join(' ');
}

/**
 * A discrete 8-wedge wheel — the season equivalent of DR-1's moon illustration. Unlike the
 * moon phase (a continuous position within one cycle), a season is one of eight fixed
 * sabbats, so this highlights a single wedge rather than computing a continuous arc.
 */
export function SeasonWheelIllustration({ currentSabbatName, size = 160 }: SeasonWheelIllustrationProps) {
  const viewBoxSize = 100;
  const center = viewBoxSize / 2;
  const radius = center - 4;

  return (
    <svg
      className={styles.illustration}
      width={size}
      height={size}
      viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
      role="img"
      aria-label={`Wheel of the Year, currently ${currentSabbatName}`}
    >
      {WHEEL_OF_THE_YEAR_SABBATS.map((entry, index) => (
        <path
          key={entry.name}
          d={buildWedgePath(center, center, radius, index)}
          className={entry.name === currentSabbatName ? styles.wedgeActive : styles.wedge}
        />
      ))}
      <circle cx={center} cy={center} r={radius} className={styles.outline} />
      <circle cx={center} cy={center} r={radius * 0.18} className={styles.hub} />
    </svg>
  );
}
