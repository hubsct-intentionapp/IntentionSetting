import styles from './Starfield.module.css';

// Deterministic pseudo-random star field (fixed seed) — computed once at module load so
// the background doesn't jitter between renders.
function mulberry32(seed: number) {
  let state = seed;
  return function random() {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface StarPoint {
  x: number;
  y: number;
  r: number;
  opacity: number;
}

function generateStars(count: number): StarPoint[] {
  const random = mulberry32(1337);
  return Array.from({ length: count }, () => ({
    x: random() * 100,
    y: random() * 100,
    r: 0.12 + random() * 0.28,
    opacity: 0.15 + random() * 0.4,
  }));
}

const STARS = generateStars(70);

export function Starfield() {
  return (
    <svg
      className={styles.starfield}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {STARS.map((star, index) => (
        <circle
          key={index}
          cx={star.x}
          cy={star.y}
          r={star.r}
          fill="var(--color-accent-silver)"
          opacity={star.opacity}
        />
      ))}
    </svg>
  );
}
