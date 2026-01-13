import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CalendarMonth } from '../components/CalendarMonth';
import { EditTextModal } from '../components/EditTextModal';
import { PrimaryButton } from '../components/PrimaryButton';
import { useAppDispatch, useAppSelector } from '../state/AppStateContext';
import { getDayStats, getTodayKey } from '../state/selectors';
import { addMonths, formatMonthTitle } from '../utils/date';

export function CheckInScreen() {
  const dispatch = useAppDispatch();
  const state = useAppSelector((s) => s);

  const todayKey = getTodayKey();
  const [month, setMonth] = useState(() => new Date());
  const [selected, setSelected] = useState(() => todayKey);
  const selectedStats = useMemo(() => getDayStats(state, selected), [state, selected]);

  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const currentNote = state.dayOverrides[selected]?.note ?? '';

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.container}>
      <View style={styles.headerRow}>
        <Pressable onPress={() => setMonth((m) => addMonths(m, -1))} style={styles.navBtn}>
          <Text style={styles.navText}>上月</Text>
        </Pressable>
        <Text style={styles.h1}>{formatMonthTitle(month)}</Text>
        <Pressable onPress={() => setMonth((m) => addMonths(m, 1))} style={styles.navBtn}>
          <Text style={styles.navText}>下月</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <CalendarMonth
          month={month}
          selected={selected}
          isCheckedIn={(d) => getDayStats(state, d).checkedIn}
          onSelect={(d) => setSelected(d)}
        />
        <View style={styles.quickRow}>
          <Pressable
            onPress={() => {
              setSelected(todayKey);
              setMonth(new Date());
            }}
            style={styles.quickBtn}
          >
            <Text style={styles.quickText}>回到今天</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>当天详情</Text>
        <View style={styles.kpis}>
          <View style={styles.kpi}>
            <Text style={styles.kpiLabel}>习惯</Text>
            <Text style={styles.kpiValue}>
              {selectedStats.habitsDone}/{selectedStats.habitsTotal}
            </Text>
          </View>
          <View style={styles.kpi}>
            <Text style={styles.kpiLabel}>待办</Text>
            <Text style={styles.kpiValue}>
              {selectedStats.todosDone}/{selectedStats.todosTotal}
            </Text>
          </View>
          <View style={styles.kpi}>
            <Text style={styles.kpiLabel}>打卡</Text>
            <Text style={[styles.kpiValue, selectedStats.checkedIn ? styles.kpiGood : styles.kpiBad]}>
              {selectedStats.checkedIn ? '已打卡' : '未打卡'}
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <PrimaryButton
            title={selectedStats.checkedIn ? '取消打卡（仅覆盖当天）' : '手动打卡'}
            onPress={() =>
              dispatch({
                type: 'DAY_OVERRIDE_PATCH',
                date: selected,
                patch: { checkedIn: !selectedStats.checkedIn },
                at: Date.now(),
              })
            }
            style={selectedStats.checkedIn ? styles.btnAlt : undefined}
          />
          <PrimaryButton title="写一句话" onPress={() => setNoteModalOpen(true)} style={styles.btnAlt2} />
        </View>

        {currentNote ? (
          <View style={styles.noteBox}>
            <Text style={styles.noteTitle}>记录</Text>
            <Text style={styles.noteText}>{currentNote}</Text>
          </View>
        ) : null}
      </View>

      <EditTextModal
        visible={noteModalOpen}
        title={`记录 ${selected}`}
        placeholder="今天发生了什么？"
        initialValue={currentNote}
        multiline
        allowEmpty
        onCancel={() => setNoteModalOpen(false)}
        onSave={(v) => {
          const note = v.trim();
          dispatch({
            type: 'DAY_OVERRIDE_PATCH',
            date: selected,
            patch: { note: note.length > 0 ? note : undefined },
            at: Date.now(),
          });
          setNoteModalOpen(false);
        }}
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  h1: {
    fontSize: 18,
    fontWeight: '900',
    color: '#111827',
  },
  navBtn: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: '#f3f4f6',
  },
  navText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#111827',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  quickRow: {
    marginTop: 12,
    alignItems: 'flex-end',
  },
  quickBtn: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: '#f3f4f6',
  },
  quickText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#111827',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 10,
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
    fontSize: 14,
    fontWeight: '900',
    color: '#111827',
  },
  kpiGood: {
    color: '#059669',
  },
  kpiBad: {
    color: '#dc2626',
  },
  actions: {
    marginTop: 12,
    gap: 10,
  },
  btnAlt: {
    backgroundColor: '#374151',
  },
  btnAlt2: {
    backgroundColor: '#111827',
  },
  noteBox: {
    marginTop: 12,
    padding: 12,
    borderRadius: 14,
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  noteTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#6b7280',
  },
  noteText: {
    marginTop: 6,
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
    lineHeight: 20,
  },
});
