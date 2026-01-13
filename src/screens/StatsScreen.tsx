import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAppSelector } from '../state/AppStateContext';
import { getCheckedInDaysInRange, getCurrentStreak, getDayStats, getTodayKey } from '../state/selectors';
import { toDateKey } from '../utils/date';

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function StatsScreen() {
  const state = useAppSelector((s) => s);
  const today = getTodayKey();

  const streak = useMemo(() => getCurrentStreak(state), [state]);
  const last7 = useMemo(() => {
    const now = new Date();
    const to = startOfDay(now);
    const from = new Date(to);
    from.setDate(from.getDate() - 6);
    const days: Array<{ key: string; checked: boolean }> = [];
    const d = new Date(from);
    while (d <= to) {
      const key = toDateKey(d);
      days.push({ key, checked: getDayStats(state, key).checkedIn });
      d.setDate(d.getDate() + 1);
    }
    return days;
  }, [state]);

  const last30 = useMemo(() => {
    const now = new Date();
    const to = startOfDay(now);
    const from = new Date(to);
    from.setDate(from.getDate() - 29);
    return { from, to, checked: getCheckedInDaysInRange(state, from, to) };
  }, [state]);

  const counts = useMemo(() => {
    const habitsTotal = Object.values(state.habits).filter((h) => !h.archivedAt).length;
    const todosTotal = Object.values(state.todos).length;
    const todosDone = Object.values(state.todos).filter((t) => Boolean(t.completedAt)).length;
    return { habitsTotal, todosTotal, todosDone };
  }, [state]);

  const rate30 = Math.round((last30.checked.length / 30) * 100);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.h1}>统计</Text>
        <Text style={styles.sub}>连续 {streak.streak} 天 · 近 30 天打卡 {rate30}%</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>近 7 天</Text>
        <View style={styles.barRow}>
          {last7.map((d) => (
            <View key={d.key} style={styles.barItem}>
              <View style={[styles.bar, d.checked ? styles.barOn : styles.barOff]} />
              <Text style={styles.barLabel}>{d.key.slice(8, 10)}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>总览</Text>
        <View style={styles.kpis}>
          <View style={styles.kpi}>
            <Text style={styles.kpiLabel}>习惯数</Text>
            <Text style={styles.kpiValue}>{counts.habitsTotal}</Text>
          </View>
          <View style={styles.kpi}>
            <Text style={styles.kpiLabel}>待办完成</Text>
            <Text style={styles.kpiValue}>
              {counts.todosDone}/{counts.todosTotal}
            </Text>
          </View>
          <View style={styles.kpi}>
            <Text style={styles.kpiLabel}>今日状态</Text>
            <Text style={[styles.kpiValue, getDayStats(state, today).checkedIn ? styles.good : styles.bad]}>
              {getDayStats(state, today).checkedIn ? '已打卡' : '未打卡'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>近 30 天</Text>
        <Text style={styles.desc}>
          {toDateKey(last30.from)} ～ {toDateKey(last30.to)}：打卡 {last30.checked.length} 天
        </Text>
      </View>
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
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 10,
  },
  barRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  barItem: {
    alignItems: 'center',
    width: 34,
  },
  bar: {
    width: 16,
    height: 46,
    borderRadius: 8,
  },
  barOn: {
    backgroundColor: '#10b981',
  },
  barOff: {
    backgroundColor: '#e5e7eb',
  },
  barLabel: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '700',
    color: '#6b7280',
  },
  kpis: {
    flexDirection: 'row',
    gap: 10,
  },
  kpi: {
    flex: 1,
    borderRadius: 14,
    padding: 12,
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  kpiLabel: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '700',
  },
  kpiValue: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: '900',
    color: '#111827',
  },
  good: {
    color: '#059669',
  },
  bad: {
    color: '#dc2626',
  },
  desc: {
    fontSize: 13,
    color: '#111827',
    fontWeight: '600',
  },
});
