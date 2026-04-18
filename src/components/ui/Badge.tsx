import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius } from '../../theme/spacing';

type BadgeVariant = 'calories' | 'protein' | 'carbs' | 'fat' | 'fiber' | 'success' | 'warning' | 'error' | 'info' | 'neutral';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: ViewStyle;
  size?: 'sm' | 'md';
}

const VARIANT_COLORS: Record<BadgeVariant, { bg: string; text: string }> = {
  calories: { bg: colors.caloriesDim,  text: colors.calories },
  protein:  { bg: colors.proteinDim,   text: colors.protein },
  carbs:    { bg: colors.carbsDim,     text: colors.carbs },
  fat:      { bg: colors.fatDim,       text: colors.fat },
  fiber:    { bg: colors.skyDim,       text: colors.fiber },
  success:  { bg: colors.caloriesDim,  text: colors.success },
  warning:  { bg: colors.carbsDim,     text: colors.warning },
  error:    { bg: colors.proteinDim,   text: colors.error },
  info:     { bg: colors.skyDim,       text: colors.info },
  neutral:  { bg: 'rgba(255,255,255,0.06)', text: colors.textSecondary },
};

export function Badge({ label, variant = 'neutral', style, size = 'sm' }: BadgeProps) {
  const { bg, text } = VARIANT_COLORS[variant];
  return (
    <View style={[styles.base, size === 'md' && styles.md, { backgroundColor: bg }, style]}>
      <Text style={[styles.text, { color: text }, size === 'md' && styles.textMd]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  md: {
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  text: {
    ...typography.label,
    fontSize: 10,
  },
  textMd: {
    fontSize: 12,
    letterSpacing: 0.8,
  },
});
