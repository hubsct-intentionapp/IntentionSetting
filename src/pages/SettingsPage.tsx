import { useState, type ChangeEvent } from 'react';
import { Button } from '../components/common/Button';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { exportData, importData } from '../lib/storage/exportImport';
import styles from './SettingsPage.module.css';

export function SettingsPage() {
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  function handleExport() {
    const json = exportData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const today = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `moon-cycle-intentions-${today}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function handleFileSelected(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setMessage(null);
    if (file) setPendingFile(file);
    event.target.value = '';
  }

  async function handleConfirmImport() {
    if (!pendingFile) return;
    const text = await pendingFile.text();
    const result = importData(text);
    setPendingFile(null);
    if (result.success) {
      // Every hook reads storage at mount time — reload so the whole app picks up the new data.
      window.location.reload();
    } else {
      setMessage({ type: 'error', text: result.error ?? 'Import failed.' });
    }
  }

  return (
    <div>
      <h2>Settings</h2>

      <section className={styles.section} aria-labelledby="export-heading">
        <h3 id="export-heading">Export your data</h3>
        <p className={styles.description}>
          Download all your cycles, intentions, and journal entries as a JSON file — useful for backing up or
          moving to another device. Everything in this app lives only in this browser; there is no account or
          cloud sync.
        </p>
        <Button type="button" onClick={handleExport}>
          Export data
        </Button>
      </section>

      <section className={styles.section} aria-labelledby="import-heading">
        <h3 id="import-heading">Import data</h3>
        <p className={styles.description}>
          Restore from a previously exported file. This replaces everything currently stored in this browser.
        </p>
        <label className={styles.fileLabel} htmlFor="import-file">
          Choose a file to import
        </label>
        <input id="import-file" type="file" accept="application/json" onChange={handleFileSelected} />
        {message && (
          <p className={message.type === 'error' ? styles.errorMessage : styles.successMessage} role="status">
            {message.text}
          </p>
        )}
      </section>

      <section className={styles.section} aria-labelledby="support-heading">
        <h3 id="support-heading">Support this app</h3>
        <p className={styles.description}>
          Moon Cycle Intentions is free, with no ads and no tracking. If it's become part of your practice, a small
          tip helps keep it running.
        </p>
        <a className={styles.supportLink} href="https://ko-fi.com/teresahy" target="_blank" rel="noopener noreferrer">
          Support on Ko-fi
        </a>
      </section>

      <ConfirmDialog
        open={pendingFile !== null}
        title="Replace all data on this device?"
        message={`Importing "${pendingFile?.name ?? ''}" will replace all cycles, intentions, and journal entries currently stored here. This can't be undone.`}
        confirmLabel="Replace data"
        onConfirm={handleConfirmImport}
        onCancel={() => setPendingFile(null)}
      />
    </div>
  );
}
