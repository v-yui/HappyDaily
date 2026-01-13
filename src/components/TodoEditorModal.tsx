import React, { useEffect, useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import type { DateKey } from '../utils/date';
import { parseDateKey, toDateKey } from '../utils/date';
import { PrimaryButton } from './PrimaryButton';

export function TodoEditorModal(props: {
  visible: boolean;
  title: string;
  initial?: { title: string; note?: string; dueDate?: DateKey };
  defaultDueDate?: DateKey;
  onCancel: () => void;
  onSave: (v: { title: string; note?: string; dueDate?: DateKey }) => void;
  saveTitle?: string;
}) {
  const [name, setName] = useState(props.initial?.title ?? '');
  const [note, setNote] = useState(props.initial?.note ?? '');
  const [dueDateText, setDueDateText] = useState(props.initial?.dueDate ?? props.defaultDueDate ?? '');
  const saveTitle = props.saveTitle ?? '保存';

  useEffect(() => {
    if (!props.visible) return;
    setName(props.initial?.title ?? '');
    setNote(props.initial?.note ?? '');
    setDueDateText(props.initial?.dueDate ?? props.defaultDueDate ?? '');
  }, [props.visible, props.initial, props.defaultDueDate]);

  const canSave = useMemo(() => name.trim().length > 0, [name]);
  const dueDateKey = useMemo<DateKey | undefined>(() => {
    const t = dueDateText.trim();
    if (t.length === 0) return undefined;
    const dt = parseDateKey(t);
    if (!dt) return undefined;
    return toDateKey(dt);
  }, [dueDateText]);

  return (
    <Modal animationType="fade" visible={props.visible} transparent onRequestClose={props.onCancel}>
      <Pressable style={styles.backdrop} onPress={props.onCancel} />
      <View style={styles.center}>
        <View style={styles.card}>
          <Text style={styles.title}>{props.title}</Text>
          <Text style={styles.label}>标题</Text>
          <TextInput value={name} onChangeText={setName} placeholder="例如：写周报、买牛奶" style={styles.input} />
          <Text style={styles.label}>日期（YYYY-MM-DD，可留空）</Text>
          <TextInput value={dueDateText} onChangeText={setDueDateText} placeholder="2026-01-13" style={styles.input} />
          <Text style={styles.label}>备注（可选）</Text>
          <TextInput value={note} onChangeText={setNote} placeholder="补充说明" style={[styles.input, styles.multi]} multiline />
          <View style={styles.row}>
            <Pressable onPress={props.onCancel} accessibilityRole="button" style={styles.cancelBtn}>
              <Text style={styles.cancelText}>取消</Text>
            </Pressable>
            <PrimaryButton
              title={saveTitle}
              onPress={() => props.onSave({ title: name.trim(), note: note.trim() || undefined, dueDate: dueDateKey })}
              disabled={!canSave}
              style={styles.saveBtn}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 12,
  },
  label: {
    marginTop: 10,
    fontSize: 12,
    fontWeight: '700',
    color: '#6b7280',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#111827',
    backgroundColor: '#ffffff',
  },
  multi: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  cancelBtn: {
    flex: 1,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    backgroundColor: '#f3f4f6',
  },
  cancelText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  saveBtn: {
    flex: 1,
  },
});

