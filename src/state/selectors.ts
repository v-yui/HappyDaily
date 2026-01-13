import type { AppState, Todo } from './types';
import type { DateKey } from '../utils/date';
import { toDateKey } from '../utils/date';

export function getActiveHabits(state: AppState) {
  return Object.values(state.habits).filter((h) => !h.archivedAt).sort((a, b) => a.createdAt - b.createdAt);
}

export function getTodosArray(state: AppState) {
  return Object.values(state.todos).sort((a, b) => b.updatedAt - a.updatedAt);
}

export function getTodayKey(now = new Date()): DateKey {
  return toDateKey(now);
}

export function isTodoDone(todo: Todo) {
  return Boolean(todo.completedAt);
}

export function getDayStats(state: AppState, date: DateKey) {
  const activeHabits = getActiveHabits(state);
  const habitsTotal = activeHabits.length;
  let habitsDone = 0;
  for (const habit of activeHabits) {
    const done = state.habitCompletions[habit.id]?.[date] ?? false;
    if (done) habitsDone += 1;
  }

  const todos = getTodosArray(state);
  const todosForDate = todos.filter((t) => (t.dueDate ? t.dueDate === date : false));
  const todosTotal = todosForDate.length;
  const todosDone = todosForDate.filter((t) => Boolean(t.completedAt)).length;

  const auto = state.settings.autoCheckIn;
  const override = state.dayOverrides[date]?.checkedIn;
  const computed = habitsDone > 0 || todosDone > 0;
  const checkedIn = override ?? (auto ? computed : false);

  return {
    checkedIn,
    habitsDone,
    habitsTotal,
    todosDone,
    todosTotal,
  };
}

export function getCheckedInDaysInRange(state: AppState, from: Date, to: Date) {
  const days: DateKey[] = [];
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const end = new Date(to.getFullYear(), to.getMonth(), to.getDate());
  while (d <= end) {
    const key = toDateKey(d);
    if (getDayStats(state, key).checkedIn) days.push(key);
    d.setDate(d.getDate() + 1);
  }
  return days;
}

export function getCurrentStreak(state: AppState, now = new Date()) {
  const today = toDateKey(now);
  let streak = 0;
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  while (true) {
    const key = toDateKey(d);
    if (!getDayStats(state, key).checkedIn) break;
    streak += 1;
    d.setDate(d.getDate() - 1);
    if (streak > 3660) break;
  }
  const todayChecked = getDayStats(state, today).checkedIn;
  return { streak, todayChecked };
}

