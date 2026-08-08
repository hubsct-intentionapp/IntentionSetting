import type { ReactNode } from 'react';
import { Starfield } from './Starfield';
import { NavBar } from './NavBar';
import styles from './AppShell.module.css';

export type View = 'home' | 'archive' | 'settings';

interface AppShellProps {
  view: View;
  onNavigate: (view: View) => void;
  children: ReactNode;
}

export function AppShell({ view, onNavigate, children }: AppShellProps) {
  return (
    <div className={styles.shell}>
      <Starfield />
      <header className={styles.header}>
        <h1 className={styles.title}>Moon Cycle Intentions</h1>
        <NavBar current={view} onNavigate={onNavigate} />
      </header>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
