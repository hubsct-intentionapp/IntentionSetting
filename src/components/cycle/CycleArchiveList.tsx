import { formatDisplayDate } from '../../lib/dates';
import { getCycleLabel, getCycleStartDate } from '../../lib/cycle';
import { Crescent } from '../icons/Crescent';
import { Wheel } from '../icons/Wheel';
import type { Cycle } from '../../types/models';
import styles from './CycleArchiveList.module.css';

interface CycleArchiveListProps {
  cycles: Cycle[];
  selectedCycleId: string | null;
  onSelect: (cycleId: string) => void;
}

export function CycleArchiveList({ cycles, selectedCycleId, onSelect }: CycleArchiveListProps) {
  if (cycles.length === 0) {
    return <p className={styles.empty}>No past cycles yet — once this cycle ends, it will show up here.</p>;
  }

  return (
    <ul className={styles.list}>
      {cycles.map((cycle) => {
        const isSelected = cycle.id === selectedCycleId;
        return (
          <li key={cycle.id}>
            <button
              type="button"
              className={isSelected ? `${styles.item} ${styles.selected}` : styles.item}
              onClick={() => onSelect(cycle.id)}
              aria-current={isSelected ? 'true' : undefined}
            >
              <span className={styles.label}>
                {cycle.type === 'moon' ? (
                  <Crescent size={16} className={styles.typeIcon} />
                ) : (
                  <Wheel size={16} className={styles.typeIcon} />
                )}
                <span className={styles.moonName}>{getCycleLabel(cycle)}</span>
              </span>
              <span className={styles.date}>{formatDisplayDate(getCycleStartDate(cycle))}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
