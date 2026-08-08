import type { View } from './AppShell';
import styles from './NavBar.module.css';

interface NavBarProps {
  current: View;
  onNavigate: (view: View) => void;
}

const NAV_ITEMS: { view: View; label: string }[] = [
  { view: 'home', label: 'Home' },
  { view: 'archive', label: 'Archive' },
  { view: 'settings', label: 'Settings' },
];

export function NavBar({ current, onNavigate }: NavBarProps) {
  return (
    <nav className={styles.nav} aria-label="Main">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.view}
          type="button"
          className={item.view === current ? `${styles.navButton} ${styles.active}` : styles.navButton}
          aria-current={item.view === current ? 'page' : undefined}
          onClick={() => onNavigate(item.view)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
