import { useState } from 'react';
import { usePastCycles } from '../hooks/usePastCycles';
import { CycleArchiveList } from '../components/cycle/CycleArchiveList';
import { CycleArchiveDetail } from '../components/cycle/CycleArchiveDetail';

export function ArchivePage() {
  const cycles = usePastCycles();
  const [selectedCycleId, setSelectedCycleId] = useState<string | null>(null);
  const selectedCycle = cycles.find((cycle) => cycle.id === selectedCycleId) ?? null;

  return (
    <div>
      <h2>Archive</h2>
      <CycleArchiveList cycles={cycles} selectedCycleId={selectedCycleId} onSelect={setSelectedCycleId} />
      {selectedCycle && <CycleArchiveDetail cycle={selectedCycle} />}
    </div>
  );
}
