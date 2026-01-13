import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../state/AppStateContext';

export function SettingsScreen() {
  const dispatch = useAppDispatch();
  const autoCheckIn = useAppSelector((s) => s.settings.autoCheckIn);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.h1}>设置</Text>
        <Text style={styles.sub}>本地存储，不依赖账号。</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.left}>
            <Text style={styles.rowTitle}>自动打卡</Text>
            <Text style={styles.rowSub}>当天完成任一习惯/待办，自动算打卡。</Text>
          </View>
          <Switch
            value={autoCheckIn}
            onValueChange={(v) => dispatch({ type: 'SETTINGS_PATCH', patch: { autoCheckIn: v } })}
          />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>数据</Text>
        <Pressable
          accessibilityRole="button"
          style={styles.dangerBtn}
          onPress={() => {
            Alert.alert('清空所有数据？', '此操作不可撤销。', [
              { text: '取消', style: 'cancel' },
              { text: '清空', style: 'destructive', onPress: () => dispatch({ type: 'RESET_ALL' }) },
            ]);
          }}
        >
          <Text style={styles.dangerText}>清空所有数据</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>关于</Text>
        <Text style={styles.about}>Happy Daily · v1</Text>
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  left: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#111827',
  },
  rowSub: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
  },
  dangerBtn: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: '#fee2e2',
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  dangerText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#991b1b',
    textAlign: 'center',
  },
  about: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
  },
});

