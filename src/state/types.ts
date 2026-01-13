import type { DateKey } from '../utils/date';

export type Habit = {
  id: string;
  title: string;
  color: string;
  createdAt: number;
  archivedAt?: number;
};

export type Todo = {
  id: string;
  title: string;
  note?: string;
  dueDate?: DateKey;
  createdAt: number;
  updatedAt: number;
  completedAt?: number;
};

export type DayOverride = {
  checkedIn?: boolean;
  note?: string;
  updatedAt: number;
};

export type Settings = {
  autoCheckIn: boolean;
};

export type AppState = {
  version: 1;
  settings: Settings;
  habits: Record<string, Habit>;
  habitCompletions: Record<string, Record<DateKey, boolean>>;
  todos: Record<string, Todo>;
  dayOverrides: Record<DateKey, DayOverride>;
};

export type Action =
  | { type: 'HYDRATE'; state: AppState }
  | { type: 'SETTINGS_PATCH'; patch: Partial<Settings> }
  | { type: 'HABIT_ADD'; habit: Habit }
  | { type: 'HABIT_UPDATE'; id: string; patch: Partial<Pick<Habit, 'title' | 'color'>> }
  | { type: 'HABIT_ARCHIVE'; id: string; at: number }
  | { type: 'HABIT_TOGGLE_DONE'; habitId: string; date: DateKey; done: boolean }
  | { type: 'TODO_ADD'; todo: Todo }
  | { type: 'TODO_UPDATE'; id: string; patch: Partial<Pick<Todo, 'title' | 'note' | 'dueDate'>>; at: number }
  | { type: 'TODO_TOGGLE_DONE'; id: string; done: boolean; at: number }
  | { type: 'TODO_DELETE'; id: string }
  | { type: 'DAY_OVERRIDE_PATCH'; date: DateKey; patch: Partial<Pick<DayOverride, 'checkedIn' | 'note'>>; at: number }
  | { type: 'RESET_ALL' };

export function getInitialState(): AppState {
  return {
    version: 1,
    settings: { autoCheckIn: true },
    habits: {},
    habitCompletions: {},
    todos: {},
    dayOverrides: {},
  };
}
