import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { DateKey } from '../utils/date';
import { getMonthMatrix, toDateKey } from '../utils/date';

export function CalendarMonth(props: {
  month: Date;
  selected?: DateKey;
  isCheckedIn: (date: DateKey) => boolean;
  onSelect: (date: DateKey) => void;
}) {
  const cells = useMemo(() => getMonthMatrix(props.month), [props.month]);

  return (
    <View>
      <View style={styles.weekRow}>
        {['日', '一', '二', '三', '四', '五', '六'].map((w) => (
          <Text key={w} style={styles.weekText}>
            {w}
          </Text>
        ))}
      </View>
      <View style={styles.grid}>
        {cells.map((c) => {
          const key = toDateKey(c.date);
          const checked = props.isCheckedIn(key);
          const selected = props.selected === key;
          return (
            <Pressable
              key={`${key}_${c.inMonth ? 'm' : 'o'}`}
              onPress={() => props.onSelect(key)}
              style={[
                styles.cell,
                !c.inMonth ? styles.cellOutside : null,
                selected ? styles.cellSelected : null,
              ]}
            >
              <View style={[styles.dot, checked ? styles.dotOn : styles.dotOff]} />
              <Text style={[styles.dayText, !c.inMonth ? styles.dayTextOutside : null]}>{c.date.getDate()}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  weekRow: {
    flexDirection: 'row',
    paddingHorizontal: 4,
    marginBottom: 8,
  },
  weekText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '700',
    color: '#6b7280',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    width: `${100 / 7}%`,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  cellOutside: {
    opacity: 0.45,
  },
  cellSelected: {
    backgroundColor: '#111827',
  },
  dayText: {
    fontSize: 13,
    color: '#111827',
    fontWeight: '700',
    marginTop: 4,
  },
  dayTextOutside: {
    color: '#6b7280',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotOn: {
    backgroundColor: '#10b981',
  },
  dotOff: {
    backgroundColor: '#e5e7eb',
  },
});

