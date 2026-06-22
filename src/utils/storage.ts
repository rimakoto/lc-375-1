import type { CollectionRecord, BestRecord } from '@/types/game';

const COLLECTION_KEY = 'archaeo_collection';
const BEST_RECORD_KEY = 'archaeo_best_records';

export function loadCollection(): CollectionRecord {
  try {
    const data = localStorage.getItem(COLLECTION_KEY);
    if (data) return JSON.parse(data);
  } catch {}
  return { pottery: 0, coin: 0, porcelain: 0 };
}

export function saveCollection(record: CollectionRecord): void {
  localStorage.setItem(COLLECTION_KEY, JSON.stringify(record));
}

export function loadBestRecords(): BestRecord {
  try {
    const data = localStorage.getItem(BEST_RECORD_KEY);
    if (data) return JSON.parse(data);
  } catch {}
  return { beginner: null, intermediate: null };
}

export function saveBestRecords(records: BestRecord): void {
  localStorage.setItem(BEST_RECORD_KEY, JSON.stringify(records));
}
