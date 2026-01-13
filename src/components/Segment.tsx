import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

export function Segment(props: {
  options: Array<{ key: string; label: string }>;
  value: string;
  onChange: (key: string) => void;
  style?: ViewStyle;
}) {
  return (
    <View style={[styles.wrap, props.style]}>
      {props.options.map((opt) => {
        const active = opt.key === props.value;
        return (
          <Pressable
            key={opt.key}
            onPress={() => props.onChange(opt.key)}
            accessibilityRole="button"
            style={[styles.item, active ? styles.itemActive : null]}
          >
            <Text style={[styles.label, active ? styles.labelActive : null]}>{opt.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 4,
  },
  item: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
  },
  itemActive: {
    backgroundColor: '#ffffff',
  },
  label: {
    fontSize: 13,
    color: '#6b7280',
    fontWeight: '600',
  },
  labelActive: {
    color: '#111827',
  },
});

