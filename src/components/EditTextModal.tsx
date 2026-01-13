import React, { useEffect, useMemo, useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { PrimaryButton } from './PrimaryButton';

export function EditTextModal(props: {
  visible: boolean;
  title: string;
  placeholder?: string;
  initialValue?: string;
  multiline?: boolean;
  allowEmpty?: boolean;
  onCancel: () => void;
  onSave: (value: string) => void;
  saveTitle?: string;
}) {
  const [value, setValue] = useState(props.initialValue ?? '');
  const saveTitle = props.saveTitle ?? '保存';

  useEffect(() => {
    if (props.visible) setValue(props.initialValue ?? '');
  }, [props.visible, props.initialValue]);

  const canSave = useMemo(() => (props.allowEmpty ? true : value.trim().length > 0), [value, props.allowEmpty]);

  return (
    <Modal animationType="fade" visible={props.visible} transparent onRequestClose={props.onCancel}>
      <Pressable style={styles.backdrop} onPress={props.onCancel} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.center}>
        <View style={styles.card}>
          <Text style={styles.title}>{props.title}</Text>
          <TextInput
            value={value}
            onChangeText={setValue}
            placeholder={props.placeholder}
            multiline={props.multiline}
            style={[styles.input, props.multiline ? styles.inputMulti : null]}
          />
          <View style={styles.row}>
            <Pressable onPress={props.onCancel} accessibilityRole="button" style={styles.cancelBtn}>
              <Text style={styles.cancelText}>取消</Text>
            </Pressable>
            <PrimaryButton title={saveTitle} onPress={() => props.onSave(props.allowEmpty ? value : value.trim())} disabled={!canSave} style={styles.saveBtn} />
          </View>
        </View>
      </KeyboardAvoidingView>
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
    fontWeight: '700',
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
  inputMulti: {
    minHeight: 110,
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
