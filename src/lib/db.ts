import type { FavoriteEntry, HistoryEntry } from '../types/vibe';

const DB_NAME = 'vibe-ai-db';
const DB_VERSION = 1;
const STORE_FAVORITES = 'favorites';
const STORE_HISTORY = 'history';
const MAX_HISTORY_ITEMS = 30;

let dbPromise: Promise<IDBDatabase> | null = null;
let fallbackMode = false;

// In-memory fallback when IndexedDB is restricted (e.g. strict private browsing)
const memFavorites = new Map<string, FavoriteEntry>();
let memHistory: HistoryEntry[] = [];

export function isUsingMemoryFallback(): boolean {
  return fallbackMode;
}

function openDatabase(): Promise<IDBDatabase> {
  if (typeof indexedDB === 'undefined') {
    fallbackMode = true;
    return Promise.reject(new Error('IndexedDB no disponible'));
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_FAVORITES)) {
          db.createObjectStore(STORE_FAVORITES, { keyPath: 'songId' });
        }
        if (!db.objectStoreNames.contains(STORE_HISTORY)) {
          db.createObjectStore(STORE_HISTORY, { keyPath: 'id' });
        }
      };

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => {
        fallbackMode = true;
        reject(request.error ?? new Error('No se pudo abrir IndexedDB'));
      };
    } catch (err) {
      fallbackMode = true;
      reject(err);
    }
  });

  return dbPromise;
}

function reqToPromise<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function getAllFavorites(): Promise<FavoriteEntry[]> {
  try {
    const db = await openDatabase();
    const tx = db.transaction(STORE_FAVORITES, 'readonly');
    const items = (await reqToPromise(tx.objectStore(STORE_FAVORITES).getAll())) as FavoriteEntry[];
    return items.sort((a, b) => b.savedAt - a.savedAt);
  } catch {
    fallbackMode = true;
    return Array.from(memFavorites.values()).sort((a, b) => b.savedAt - a.savedAt);
  }
}

export async function saveFavorite(entry: FavoriteEntry): Promise<void> {
  try {
    const db = await openDatabase();
    const tx = db.transaction(STORE_FAVORITES, 'readwrite');
    await reqToPromise(tx.objectStore(STORE_FAVORITES).put(entry));
  } catch {
    fallbackMode = true;
    memFavorites.set(entry.songId, entry);
  }
}

export async function removeFavorite(songId: string): Promise<void> {
  try {
    const db = await openDatabase();
    const tx = db.transaction(STORE_FAVORITES, 'readwrite');
    await reqToPromise(tx.objectStore(STORE_FAVORITES).delete(songId));
  } catch {
    fallbackMode = true;
    memFavorites.delete(songId);
  }
}

export async function getAllHistory(): Promise<HistoryEntry[]> {
  try {
    const db = await openDatabase();
    const tx = db.transaction(STORE_HISTORY, 'readonly');
    const items = (await reqToPromise(tx.objectStore(STORE_HISTORY).getAll())) as HistoryEntry[];
    return items.sort((a, b) => b.createdAt - a.createdAt);
  } catch {
    fallbackMode = true;
    return [...memHistory].sort((a, b) => b.createdAt - a.createdAt);
  }
}

export async function saveHistoryEntry(entry: HistoryEntry): Promise<void> {
  try {
    const db = await openDatabase();
    const tx = db.transaction(STORE_HISTORY, 'readwrite');
    const store = tx.objectStore(STORE_HISTORY);
    await reqToPromise(store.put(entry));

    // Prune oldest items beyond MAX_HISTORY_ITEMS to protect low-storage Android devices
    const all = (await reqToPromise(store.getAll())) as HistoryEntry[];
    if (all.length > MAX_HISTORY_ITEMS) {
      all.sort((a, b) => b.createdAt - a.createdAt);
      const stale = all.slice(MAX_HISTORY_ITEMS);
      for (const old of stale) {
        await reqToPromise(store.delete(old.id));
      }
    }
  } catch {
    fallbackMode = true;
    memHistory = [entry, ...memHistory.filter((h) => h.id !== entry.id)].slice(0, MAX_HISTORY_ITEMS);
  }
}

export async function deleteHistoryEntry(id: string): Promise<void> {
  try {
    const db = await openDatabase();
    const tx = db.transaction(STORE_HISTORY, 'readwrite');
    await reqToPromise(tx.objectStore(STORE_HISTORY).delete(id));
  } catch {
    fallbackMode = true;
    memHistory = memHistory.filter((h) => h.id !== id);
  }
}

export async function clearAllHistory(): Promise<void> {
  try {
    const db = await openDatabase();
    const tx = db.transaction(STORE_HISTORY, 'readwrite');
    await reqToPromise(tx.objectStore(STORE_HISTORY).clear());
  } catch {
    fallbackMode = true;
    memHistory = [];
  }
}
