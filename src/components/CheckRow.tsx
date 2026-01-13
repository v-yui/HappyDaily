import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export function CheckRow(props: {
  title: string;
  subtitle?: string;
  done: boolean;
  color?: string;
  onToggle: () => void;
  onLongPress?: () => void;
  rightHint?: string;
}) {
  const color = props.color ?? '#111827';
  return (
    <Pressable onPress={props.onToggle} onLongPress={props.onLongPress} style={styles.row}>
      <View style={[styles.checkbox, props.done ? { backgroundColor: color, borderColor: color } : null]}>
        {props.done ? <View style={styles.checkboxInner} /> : null}
      </View>
      <View style={styles.mid}>
        <Text style={[styles.title, props.done ? styles.titleDone : null]} numberOfLines={1}>
          {props.title}
        </Text>
        {props.subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {props.subtitle}
          </Text>
        ) : null}
      </View>
      {props.rightHint ? <Text style={styles.rightHint}>{props.rightHint}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#ffffff',
    borderRadius: 14,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#d1d5db',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ffffff',
  },
  mid: {
    flex: 1,
    marginLeft: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  titleDone: {
    textDecorationLine: 'line-through',
    color: '#6b7280',
  },
  subtitle: {
    marginTop: 2,
    fontSize: 12,
    color: '#6b7280',
  },
  rightHint: {
    fontSize: 12,
    color: '#6b7280',
    marginLeft: 8,
  },
});

