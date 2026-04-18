// IndexedDB-backed store with schema versioning and migrations.
// Survives cache-clears better than localStorage, no 5 MB cap, async by default.

import type { UserProfile } from './bmr'
import { DEFAULT_PROFILE } from './bmr'

export interface Food {
  id: number; name: string; hindi?: string
  cal: number; protein: number; carbs: number; fat: number; fiber: number
  serving: string; category: string
}

export interface LogEntry {
  id: string
  food: Food
  qty: number
  cal: number; protein: number; carbs: number; fat: number
  time: string
  date: string               // local YYYY-MM-DD
  method: 'scan' | 'manual'
  confidence?: number
  photo?: string             // data: URL captured at scan time
}

/** Root of persisted state. Bump `version` when the shape changes. */
export interface AppState {
  version: number
  profile: UserProfile | null
  entries: LogEntry[]
  water:   Record<string, number>   // { 'YYYY-MM-DD': ml }
  onboardedAt: string | null
}

export const EMPTY_STATE: AppState = {
  version: 1,
  profile: null,
  entries: [],
  water: {},
  onboardedAt: null,
}

const DB_NAME = 'nutrisnap'
const DB_VER  = 1
const STORE   = 'state'
const KEY     = 'root'
const LS_FALLBACK = 'nutrisnap_state_v1'

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VER)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE)
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror   = () => reject(req.error)
  })
}

function lsLoad(): AppState | null {
  try { const raw = localStorage.getItem(LS_FALLBACK); return raw ? JSON.parse(raw) : null }
  catch { return null }
}
function lsSave(s: AppState) {
  try { localStorage.setItem(LS_FALLBACK, JSON.stringify(s)) } catch { /* quota, ignore */ }
}

// Migrate from any prior shape. Extend this when bumping version.
function migrate(raw: any): AppState {
  if (!raw) return EMPTY_STATE
  // v0 (localStorage-only array from the previous build)
  if (Array.isArray(raw)) {
    return { ...EMPTY_STATE, entries: raw.filter(e => e && e.id && e.food) }
  }
  if (raw.version === 1) return { ...EMPTY_STATE, ...raw }
  return EMPTY_STATE
}

export async function loadState(): Promise<AppState> {
  // Try IndexedDB first; fall back to localStorage; fall back to empty.
  try {
    const db = await openDB()
    const tx = db.transaction(STORE, 'readonly')
    const req = tx.objectStore(STORE).get(KEY)
    const data = await new Promise<any>((res, rej) => {
      req.onsuccess = () => res(req.result)
      req.onerror   = () => rej(req.error)
    })
    db.close()
    if (data) return migrate(data)

    // First run: migrate from any legacy keys
    const legacy = localStorage.getItem('nutrisnap_log')
    if (legacy) {
      try { return migrate(JSON.parse(legacy)) } catch { /* ignore */ }
    }
    const ls = lsLoad()
    if (ls) return migrate(ls)
    return EMPTY_STATE
  } catch {
    return lsLoad() ?? EMPTY_STATE
  }
}

export async function saveState(state: AppState): Promise<void> {
  // Write to IndexedDB + mirror to localStorage as a cheap redundancy.
  lsSave(state)
  try {
    const db = await openDB()
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).put(state, KEY)
    await new Promise<void>((res, rej) => {
      tx.oncomplete = () => res()
      tx.onerror    = () => rej(tx.error)
    })
    db.close()
  } catch {
    // IDB blocked (e.g. private-mode Safari). localStorage mirror already saved.
  }
}

export { DEFAULT_PROFILE }
