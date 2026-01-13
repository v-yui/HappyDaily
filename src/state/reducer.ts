import type { Action, AppState } from './types';
import { getInitialState } from './types';

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'HYDRATE':
      return action.state;
    case 'SETTINGS_PATCH':
      return { ...state, settings: { ...state.settings, ...action.patch } };
    case 'HABIT_ADD':
      return { ...state, habits: { ...state.habits, [action.habit.id]: action.habit } };
    case 'HABIT_UPDATE': {
      const habit = state.habits[action.id];
      if (!habit) return state;
      return { ...state, habits: { ...state.habits, [action.id]: { ...habit, ...action.patch } } };
    }
    case 'HABIT_ARCHIVE': {
      const habit = state.habits[action.id];
      if (!habit) return state;
      return {
        ...state,
        habits: { ...state.habits, [action.id]: { ...habit, archivedAt: action.at } },
      };
    }
    case 'HABIT_TOGGLE_DONE': {
      const habit = state.habits[action.habitId];
      if (!habit || habit.archivedAt) return state;
      const map = state.habitCompletions[action.habitId] ?? {};
      return {
        ...state,
        habitCompletions: {
          ...state.habitCompletions,
          [action.habitId]: { ...map, [action.date]: action.done },
        },
      };
    }
    case 'TODO_ADD':
      return { ...state, todos: { ...state.todos, [action.todo.id]: action.todo } };
    case 'TODO_UPDATE': {
      const todo = state.todos[action.id];
      if (!todo) return state;
      return {
        ...state,
        todos: {
          ...state.todos,
          [action.id]: { ...todo, ...action.patch, updatedAt: action.at },
        },
      };
    }
    case 'TODO_TOGGLE_DONE': {
      const todo = state.todos[action.id];
      if (!todo) return state;
      return {
        ...state,
        todos: {
          ...state.todos,
          [action.id]: {
            ...todo,
            completedAt: action.done ? action.at : undefined,
            updatedAt: action.at,
          },
        },
      };
    }
    case 'TODO_DELETE': {
      const todo = state.todos[action.id];
      if (!todo) return state;
      const { [action.id]: _, ...rest } = state.todos;
      return { ...state, todos: rest };
    }
    case 'DAY_OVERRIDE_PATCH': {
      const existing = state.dayOverrides[action.date] ?? { updatedAt: action.at };
      return {
        ...state,
        dayOverrides: {
          ...state.dayOverrides,
          [action.date]: { ...existing, ...action.patch, updatedAt: action.at },
        },
      };
    }
    case 'RESET_ALL':
      return getInitialState();
    default:
      return state;
  }
}
