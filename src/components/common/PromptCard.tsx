import { Star } from '../icons/Star';
import styles from './PromptCard.module.css';

interface PromptCardProps {
  /** Small eyebrow label, e.g. "This phase" or "New moon". */
  label: string;
  theme: string;
  prompt: string;
}

/** A themed reflection prompt, shown above an Intentions or Journal section. */
export function PromptCard({ label, theme, prompt }: PromptCardProps) {
  return (
    <section className={styles.card} aria-label={`${label} prompt`}>
      <p className={styles.label}>
        <Star size={12} className={styles.star} />
        {label} &middot; {theme}
      </p>
      <p className={styles.prompt}>{prompt}</p>
    </section>
  );
}
