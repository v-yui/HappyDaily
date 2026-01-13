import React, { useEffect, useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { PrimaryButton } from './PrimaryButton';

const COLORS = ['#111827', '#2563eb', '#10b981', '#f59e0b', '#ef4444', '#a855f7'];

export function HabitEditorModal(props: {
  visible: boolean;
  title: string;
  initial?: { title: string; color: string };
  onCancel: () => void;
  onSave: (v: { title: string; color: string }) => void;
  saveTitle?: string;
}) {
  const [name, setName] = useState(props.initial?.title ?? '');
  const [color, setColor] = useState(props.initial?.color ?? COLORS[0]);
  const saveTitle = props.saveTitle ?? '保存';

  useEffect(() => {
    if (!props.visible) return;
    setName(props.initial?.title ?? '');
    setColor(props.initial?.color ?? COLORS[0]);
  }, [props.visible, props.initial]);

  const canSave = useMemo(() => name.trim().length > 0, [name]);

  return (
    <Modal animationType="fade" visible={props.visible} transparent onRequestClose={props.onCancel}>
      <Pressable style={styles.backdrop} onPress={props.onCancel} />
      <View style={styles.center}>
        <View style={styles.card}>
          <Text style={styles.title}>{props.title}</Text>
          <TextInput value={name} onChangeText={setName} placeholder="例如：早起、读书、运动" style={styles.input} />
          <Text style={styles.label}>颜色</Text>
          <View style={styles.colors}>
            {COLORS.map((c) => {
              const active = c === color;
              return (
                <Pressable
                  key={c}
                  onPress={() => setColor(c)}
                  accessibilityRole="button"
                  style={[styles.color, { backgroundColor: c }, active ? styles.colorActive : null]}
                />
              );
            })}
          </View>
          <View style={styles.row}>
            <Pressable onPress={props.onCancel} accessibilityRole="button" style={styles.cancelBtn}>
              <Text style={styles.cancelText}>取消</Text>
            </Pressable>
            <PrimaryButton
              title={saveTitle}
              onPress={() => props.onSave({ title: name.trim(), color })}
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
  label: {
    marginTop: 12,
    fontSize: 12,
    fontWeight: '700',
    color: '#6b7280',
  },
  colors: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  color: {
    width: 26,
    height: 26,
    borderRadius: 13,
  },
  colorActive: {
    borderWidth: 3,
    borderColor: '#111827',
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

