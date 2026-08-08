import { MOON_NAME_ATTRIBUTION } from '../../lib/moon/moonNames';
import styles from './MoonNameCard.module.css';

interface MoonNameCardProps {
  moonName: string;
  moonNameDescription: string;
}

export function MoonNameCard({ moonName, moonNameDescription }: MoonNameCardProps) {
  return (
    <section className={styles.card} aria-label="This cycle's moon name">
      <p className={styles.label}>This cycle&rsquo;s moon</p>
      <h2 className={styles.name}>{moonName}</h2>
      <p className={styles.description}>{moonNameDescription}</p>
      <p className={styles.attribution}>{MOON_NAME_ATTRIBUTION}</p>
    </section>
  );
}
