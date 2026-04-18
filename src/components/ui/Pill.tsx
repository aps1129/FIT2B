import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius } from '../../theme/spacing';

interface PillProps {
  label: string;
  selected?: boolean;
  onPress: () => void;
  style?: ViewStyle;
  emoji?: string;
  accentColor?: string;
}

export function Pill({ label, selected, onPress, style, emoji, accentColor }: PillProps) {
  const accent = accentColor ?? colors.accent;
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.base,
        selected ? [styles.selected, { backgroundColor: `${accent}18`, borderColor: accent }] : styles.idle,
        style,
      ]}
    >
      {emoji && <Text style={styles.emoji}>{emoji}</Text>}
      <Text style={[styles.text, selected && { color: accent }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    borderWidth: 1,
    marginRight: 8,
  },
  idle: {
    backgroundColor: colors.card,
    borderColor: colors.border,
  },
  selected: {},
  emoji: {
    fontSize: 14,
    marginRight: 5,
  },
  text: {
    ...typography.bodyS,
    fontWeight: '600',
    color: colors.textSecondary,
  },
});
