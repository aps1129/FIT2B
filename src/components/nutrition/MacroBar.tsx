import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius, spacing } from '../../theme/spacing';

interface MacroBarProps {
  label: string;
  current: number;
  goal: number;
  color: string;
  unit?: string;
}

export function MacroBar({ label, current, goal, color, unit = 'g' }: MacroBarProps) {
  const pct = Math.min(current / goal, 1);
  const isOver = current > goal;
  const animWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animWidth, {
      toValue: pct,
      duration: 900,
      delay: 400,
      useNativeDriver: false,
    }).start();
  }, [pct]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.labelRow}>
          <View style={[styles.dot, { backgroundColor: color }]} />
          <Text style={styles.labelText}>{label}</Text>
        </View>
        <View style={styles.values}>
          <Text style={[styles.currentVal, { color }]}>
            {Math.round(current * 10) / 10}
          </Text>
          <Text style={styles.goalVal}>/ {goal}{unit}</Text>
        </View>
      </View>

      {/* Track */}
      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            {
              backgroundColor: isOver ? colors.error : color,
              width: animWidth.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
        {/* Glow at the leading edge */}
        <Animated.View
          style={[
            styles.glow,
            {
              backgroundColor: isOver ? colors.error : color,
              left: animWidth.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
      </View>

      {/* Pct text */}
      <Text style={[styles.pctText, isOver && { color: colors.error }]}>
        {Math.round(pct * 100)}%{isOver ? ' — over goal' : ''}
      </Text>
    </View>
  );
}

export function MacroGrid({ consumed, goals }: {
  consumed: { protein: number; carbs: number; fat: number; fiber: number };
  goals: { protein: number; carbs: number; fat: number; fiber: number };
}) {
  return (
    <View style={styles.grid}>
      <MacroBar label="Protein" current={consumed.protein} goal={goals.protein} color={colors.protein} />
      <MacroBar label="Carbs"   current={consumed.carbs}   goal={goals.carbs}   color={colors.carbs} />
      <MacroBar label="Fat"     current={consumed.fat}     goal={goals.fat}     color={colors.fat} />
      <MacroBar label="Fiber"   current={consumed.fiber}   goal={goals.fiber}   color={colors.fiber} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 7,
  },
  labelText: {
    ...typography.bodyS,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  values: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  currentVal: {
    ...typography.statS,
    fontWeight: '700',
  },
  goalVal: {
    ...typography.bodyS,
    color: colors.textMuted,
    marginLeft: 2,
  },
  track: {
    height: 5,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    overflow: 'hidden',
    position: 'relative',
  },
  fill: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    borderRadius: radius.pill,
  },
  glow: {
    position: 'absolute',
    top: -2,
    width: 8,
    height: 8,
    borderRadius: 4,
    opacity: 0.8,
    marginLeft: -4,
  },
  pctText: {
    ...typography.label,
    fontSize: 9,
    color: colors.textMuted,
    marginTop: 3,
  },
  grid: {
    gap: 4,
  },
});
