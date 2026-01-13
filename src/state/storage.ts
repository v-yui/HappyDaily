import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AppState } from './types';
import { getInitialState } from './types';

const STORAGE_KEY = 'happyDaily.state.v1';

export async function loadState(): Promise<AppState> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return getInitialState();
  const parsed = JSON.parse(raw) as unknown;
  return coerceState(parsed);
}

export async function saveState(state: AppState): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function coerceState(input: unknown): AppState {
  const fallback = getInitialState();
  if (!input || typeof input !== 'object') return fallback;
  const s = input as Partial<AppState>;
  if (s.version !== 1) return fallback;
  return {
    version: 1,
    settings: { autoCheckIn: s.settings?.autoCheckIn ?? true },
    habits: s.habits ?? {},
    habitCompletions: s.habitCompletions ?? {},
    todos: s.todos ?? {},
    dayOverrides: s.dayOverrides ?? {},
  };
}

