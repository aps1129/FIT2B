import { create } from 'zustand';
import { WaterLogEntry } from '../types';
import { getTodayString } from '../utils/formatters';

interface WaterStore {
  log: WaterLogEntry[];
  todayTotal: number;
  addWater: (ml: number) => void;
  removeLastEntry: () => void;
  getTodayTotal: () => number;
}

const TODAY = getTodayString();
const SEED_WATER: WaterLogEntry[] = [
  { id: 'w-1', amountMl: 250, loggedAt: `${TODAY}T07:00:00`, date: TODAY },
  { id: 'w-2', amountMl: 250, loggedAt: `${TODAY}T09:30:00`, date: TODAY },
  { id: 'w-3', amountMl: 500, loggedAt: `${TODAY}T12:00:00`, date: TODAY },
  { id: 'w-4', amountMl: 250, loggedAt: `${TODAY}T14:00:00`, date: TODAY },
];

const seedTotal = SEED_WATER.reduce((s, e) => s + e.amountMl, 0);

export const useWaterStore = create<WaterStore>((set, get) => ({
  log: SEED_WATER,
  todayTotal: seedTotal,

  addWater: (ml) => {
    const id = `w-${Date.now()}`;
    const date = getTodayString();
    const entry: WaterLogEntry = { id, amountMl: ml, loggedAt: new Date().toISOString(), date };
    set(state => ({
      log: [...state.log, entry],
      todayTotal: state.todayTotal + ml,
    }));
  },

  removeLastEntry: () => {
    const today = getTodayString();
    set(state => {
      const todayLog = state.log.filter(e => e.date === today);
      if (todayLog.length === 0) return state;
      const last = todayLog[todayLog.length - 1];
      return {
        log: state.log.filter(e => e.id !== last.id),
        todayTotal: Math.max(0, state.todayTotal - last.amountMl),
      };
    });
  },

  getTodayTotal: () => {
    const today = getTodayString();
    return get().log.filter(e => e.date === today).reduce((s, e) => s + e.amountMl, 0);
  },
}));
