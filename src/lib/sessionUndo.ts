/**
 * Teaching model of `beyin.py session-undo` (V3.20.0): it only PLANS, never writes.
 * A note is a candidate when the session's own chained `cli` writes are the last
 * rows for that note and a byte-identical backup exists. Ownership stays unverified.
 */

export interface WriteRow {
  seq: number;
  note: string;
  session: string;
  writer: 'cli' | 'editor';
  before: string;
  after: string;
  backup: boolean;
  private?: boolean;
}

export type UndoReason = 'chain_break' | 'not_cli' | 'no_backup';

export interface UndoEntry {
  note: string;
  status: 'candidate' | 'already_at_target' | 'skip';
  reason?: UndoReason;
  restoreTo?: string;
  rows: number[];
  ownership: 'unverified';
}

export interface UndoPlan {
  changesFiles: false;
  entries: UndoEntry[];
  hiddenCount: number;
}

export function planUndo(rows: WriteRow[], session: string, current: Record<string, string>): UndoPlan {
  const touched = Array.from(new Set(rows.filter((r) => r.session === session).map((r) => r.note)));
  let hiddenCount = 0;
  const entries: UndoEntry[] = [];

  for (const note of touched) {
    const noteRows = rows.filter((r) => r.note === note).sort((a, b) => a.seq - b.seq);
    if (noteRows.some((r) => r.private)) {
      hiddenCount += 1;
      continue;
    }
    const mine = noteRows.filter((r) => r.session === session);
    const base: Omit<UndoEntry, 'status'> = { note, rows: mine.map((r) => r.seq), ownership: 'unverified' };

    if (mine.some((r) => r.writer !== 'cli')) {
      entries.push({ ...base, status: 'skip', reason: 'not_cli' });
      continue;
    }
    const last = noteRows[noteRows.length - 1];
    const firstMineIndex = noteRows.findIndex((r) => r.session === session);
    const trailing = noteRows.slice(firstMineIndex);
    const chained = trailing.every((r, i) => r.session === session && (i === 0 || r.before === trailing[i - 1].after));
    if (last.session !== session || !chained) {
      entries.push({ ...base, status: 'skip', reason: 'chain_break' });
      continue;
    }
    const restoreTo = mine[0].before;
    if (current[note] === restoreTo) {
      entries.push({ ...base, status: 'already_at_target', restoreTo });
      continue;
    }
    if (!mine[0].backup) {
      entries.push({ ...base, status: 'skip', reason: 'no_backup' });
      continue;
    }
    entries.push({ ...base, status: 'candidate', restoreTo });
  }

  return { changesFiles: false, entries, hiddenCount };
}
