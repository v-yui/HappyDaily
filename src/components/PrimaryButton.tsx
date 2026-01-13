import React from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

export function PrimaryButton(props: { title: string; onPress: () => void; style?: ViewStyle; disabled?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={props.disabled ? undefined : props.onPress}
      style={({ pressed }) => [
        styles.base,
        props.disabled ? styles.disabled : null,
        pressed && !props.disabled ? styles.pressed : null,
        props.style,
      ]}
    >
      <Text style={styles.text}>{props.title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: '#111827',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.86,
  },
  disabled: {
    opacity: 0.5,
  },
});

