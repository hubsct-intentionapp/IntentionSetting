import { SABBAT_ATTRIBUTION } from '../../lib/season/sabbatNames';
import styles from './SabbatNameCard.module.css';

interface SabbatNameCardProps {
  sabbatName: string;
  sabbatDescription: string;
}

export function SabbatNameCard({ sabbatName, sabbatDescription }: SabbatNameCardProps) {
  return (
    <section className={styles.card} aria-label="This season's sabbat">
      <p className={styles.label}>This season&rsquo;s sabbat</p>
      <h2 className={styles.name}>{sabbatName}</h2>
      <p className={styles.description}>{sabbatDescription}</p>
      <p className={styles.attribution}>{SABBAT_ATTRIBUTION}</p>
    </section>
  );
}
