import React, { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CheckRow } from '../components/CheckRow';
import { HabitEditorModal } from '../components/HabitEditorModal';
import { PrimaryButton } from '../components/PrimaryButton';
import { Segment } from '../components/Segment';
import { TodoEditorModal } from '../components/TodoEditorModal';
import { useAppDispatch, useAppSelector } from '../state/AppStateContext';
import { getActiveHabits, getDayStats, getTodayKey, getTodosArray, isTodoDone } from '../state/selectors';
import type { Habit, Todo } from '../state/types';
import { createId } from '../utils/id';

export function TodosScreen() {
  const dispatch = useAppDispatch();
  const state = useAppSelector((s) => s);
  const today = getTodayKey();
  const day = useMemo(() => getDayStats(state, today), [state, today]);

  const habits = useMemo(() => getActiveHabits(state), [state]);
  const todos = useMemo(() => getTodosArray(state), [state]);

  const [todoFilter, setTodoFilter] = useState<'today' | 'all'>('today');

  const todosFiltered = useMemo(() => {
    if (todoFilter === 'all') return todos;
    return todos.filter((t) => (t.dueDate ? t.dueDate === today : false));
  }, [todos, todoFilter, today]);

  const [habitModalOpen, setHabitModalOpen] = useState(false);
  const [habitEditing, setHabitEditing] = useState<Habit | null>(null);

  const [todoModalOpen, setTodoModalOpen] = useState(false);
  const [todoEditing, setTodoEditing] = useState<Todo | null>(null);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.h1}>今日</Text>
        <Text style={styles.sub}>
          习惯 {day.habitsDone}/{day.habitsTotal} · 待办 {day.todosDone}/{day.todosTotal}
        </Text>
      </View>

      <View style={styles.card}>
        <View style={styles.cardTitleRow}>
          <Text style={styles.cardTitle}>每日习惯</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setHabitEditing(null);
              setHabitModalOpen(true);
            }}
            style={styles.linkBtn}
          >
            <Text style={styles.linkText}>新增</Text>
          </Pressable>
        </View>

        {habits.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>还没有习惯，先从一个开始。</Text>
            <PrimaryButton
              title="添加第一个习惯"
              onPress={() => {
                setHabitEditing(null);
                setHabitModalOpen(true);
              }}
            />
          </View>
        ) : (
          <View style={styles.list}>
            {habits.map((h) => {
              const done = state.habitCompletions[h.id]?.[today] ?? false;
              return (
                <CheckRow
                  key={h.id}
                  title={h.title}
                  done={done}
                  color={h.color}
                  onToggle={() => dispatch({ type: 'HABIT_TOGGLE_DONE', habitId: h.id, date: today, done: !done })}
                  onLongPress={() => {
                    Alert.alert(h.title, undefined, [
                      {
                        text: '编辑',
                        onPress: () => {
                          setHabitEditing(h);
                          setHabitModalOpen(true);
                        },
                      },
                      {
                        text: '归档',
                        style: 'destructive',
                        onPress: () => dispatch({ type: 'HABIT_ARCHIVE', id: h.id, at: Date.now() }),
                      },
                      { text: '取消', style: 'cancel' },
                    ]);
                  }}
                />
              );
            })}
          </View>
        )}
      </View>

      <View style={styles.card}>
        <View style={styles.cardTitleRow}>
          <Text style={styles.cardTitle}>待办事项</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setTodoEditing(null);
              setTodoModalOpen(true);
            }}
            style={styles.linkBtn}
          >
            <Text style={styles.linkText}>新增</Text>
          </Pressable>
        </View>

        <Segment
          options={[
            { key: 'today', label: '今天' },
            { key: 'all', label: '全部' },
          ]}
          value={todoFilter}
          onChange={(k) => setTodoFilter(k as 'today' | 'all')}
          style={styles.segment}
        />

        <View style={styles.list}>
          {todosFiltered.length === 0 ? (
            <Text style={styles.emptyText2}>暂无待办。</Text>
          ) : (
            todosFiltered.map((t) => {
              const done = isTodoDone(t);
              const hint = t.dueDate ? t.dueDate : undefined;
              return (
                <CheckRow
                  key={t.id}
                  title={t.title}
                  subtitle={t.note}
                  done={done}
                  onToggle={() => dispatch({ type: 'TODO_TOGGLE_DONE', id: t.id, done: !done, at: Date.now() })}
                  onLongPress={() => {
                    Alert.alert(t.title, undefined, [
                      {
                        text: '编辑',
                        onPress: () => {
                          setTodoEditing(t);
                          setTodoModalOpen(true);
                        },
                      },
                      {
                        text: '删除',
                        style: 'destructive',
                        onPress: () => dispatch({ type: 'TODO_DELETE', id: t.id }),
                      },
                      { text: '取消', style: 'cancel' },
                    ]);
                  }}
                  rightHint={todoFilter === 'all' ? hint : undefined}
                />
              );
            })
          )}
        </View>
      </View>

      <HabitEditorModal
        visible={habitModalOpen}
        title={habitEditing ? '编辑习惯' : '新增习惯'}
        initial={habitEditing ? { title: habitEditing.title, color: habitEditing.color } : undefined}
        onCancel={() => setHabitModalOpen(false)}
        onSave={(v) => {
          if (habitEditing) {
            dispatch({ type: 'HABIT_UPDATE', id: habitEditing.id, patch: v });
          } else {
            const habit: Habit = { id: createId('habit'), title: v.title, color: v.color, createdAt: Date.now() };
            dispatch({ type: 'HABIT_ADD', habit });
          }
          setHabitModalOpen(false);
        }}
        saveTitle={habitEditing ? '保存' : '添加'}
      />

      <TodoEditorModal
        visible={todoModalOpen}
        title={todoEditing ? '编辑待办' : '新增待办'}
        initial={todoEditing ? { title: todoEditing.title, note: todoEditing.note, dueDate: todoEditing.dueDate } : undefined}
        defaultDueDate={today}
        onCancel={() => setTodoModalOpen(false)}
        onSave={(v) => {
          const now = Date.now();
          if (todoEditing) {
            dispatch({ type: 'TODO_UPDATE', id: todoEditing.id, patch: v, at: now });
          } else {
            const todo: Todo = {
              id: createId('todo'),
              title: v.title,
              note: v.note,
              dueDate: v.dueDate,
              createdAt: now,
              updatedAt: now,
            };
            dispatch({ type: 'TODO_ADD', todo });
          }
          setTodoModalOpen(false);
        }}
        saveTitle={todoEditing ? '保存' : '添加'}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  container: {
    padding: 16,
    paddingBottom: 40,
    gap: 14,
  },
  header: {
    marginTop: 4,
  },
  h1: {
    fontSize: 26,
    fontWeight: '900',
    color: '#111827',
  },
  sub: {
    marginTop: 6,
    fontSize: 13,
    color: '#6b7280',
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
  },
  linkBtn: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: '#f3f4f6',
  },
  linkText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#111827',
  },
  list: {
    gap: 10,
  },
  empty: {
    paddingVertical: 10,
    gap: 10,
  },
  emptyText: {
    fontSize: 13,
    color: '#6b7280',
    fontWeight: '600',
  },
  emptyText2: {
    fontSize: 13,
    color: '#6b7280',
    fontWeight: '600',
    paddingVertical: 4,
  },
  segment: {
    marginBottom: 12,
  },
});

