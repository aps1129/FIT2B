import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import Svg, { Circle, Defs, RadialGradient, Stop, G } from 'react-native-svg';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

interface CalorieRingProps {
  consumed: number;
  goal: number;
  burned?: number;
  size?: number;
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export function CalorieRing({ consumed, goal, burned = 0, size = 240 }: CalorieRingProps) {
  const STROKE = 16;
  const GAP = 6;
  const R_OUTER = (size - STROKE) / 2;
  const R_INNER = R_OUTER - STROKE - GAP;
  const C_OUTER = 2 * Math.PI * R_OUTER;
  const C_INNER = 2 * Math.PI * R_INNER;
  const CX = size / 2;
  const CY = size / 2;

  const progress = Math.min(consumed / goal, 1);
  const burnedProgress = Math.min((burned || 0) / goal, 1);

  const animProgress = useRef(new Animated.Value(0)).current;
  const animBurned = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(animProgress, {
        toValue: progress,
        duration: 1200,
        useNativeDriver: false,
        delay: 300,
      }),
      Animated.timing(animBurned, {
        toValue: burnedProgress,
        duration: 1000,
        useNativeDriver: false,
        delay: 500,
      }),
    ]).start();
  }, [progress, burnedProgress]);

  const outerDashOffset = animProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [C_OUTER, 0],
  });

  const innerDashOffset = animBurned.interpolate({
    inputRange: [0, 1],
    outputRange: [C_INNER, 0],
  });

  const remaining = Math.max(0, goal - consumed + (burned || 0));
  const isOver = consumed > goal;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Defs>
          <RadialGradient id="glow" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor={colors.calories} stopOpacity="0.2" />
            <Stop offset="100%" stopColor={colors.calories} stopOpacity="0" />
          </RadialGradient>
        </Defs>

        {/* Glow circle */}
        <Circle cx={CX} cy={CY} r={R_OUTER + 20} fill="url(#glow)" />

        {/* Outer track (background) */}
        <Circle
          cx={CX} cy={CY} r={R_OUTER}
          stroke={colors.border}
          strokeWidth={STROKE}
          fill="none"
          strokeLinecap="round"
        />

        {/* Outer progress — calories consumed */}
        <AnimatedCircle
          cx={CX} cy={CY} r={R_OUTER}
          stroke={isOver ? colors.error : colors.calories}
          strokeWidth={STROKE}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C_OUTER}
          strokeDashoffset={outerDashOffset}
          transform={`rotate(-90 ${CX} ${CY})`}
        />

        {/* Inner track (background) */}
        {burned > 0 && (
          <Circle
            cx={CX} cy={CY} r={R_INNER}
            stroke={colors.border}
            strokeWidth={STROKE - 4}
            fill="none"
          />
        )}

        {/* Inner ring — calories burned */}
        {burned > 0 && (
          <AnimatedCircle
            cx={CX} cy={CY} r={R_INNER}
            stroke={colors.error}
            strokeWidth={STROKE - 4}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={C_INNER}
            strokeDashoffset={innerDashOffset}
            transform={`rotate(-90 ${CX} ${CY})`}
          />
        )}
      </Svg>

      {/* Center content */}
      <View style={styles.center}>
        <Text style={styles.label}>CONSUMED</Text>
        <Text style={[styles.consumed, isOver && { color: colors.error }]}>
          {Math.round(consumed).toLocaleString('en-IN')}
        </Text>
        <View style={styles.divider} />
        <Text style={styles.goalText}>
          of {goal.toLocaleString('en-IN')} kcal
        </Text>
        {remaining > 0 && (
          <View style={styles.remainingBadge}>
            <Text style={styles.remainingText}>{Math.round(remaining)} left</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...typography.label,
    color: colors.textMuted,
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 4,
  },
  consumed: {
    ...typography.hero,
    color: colors.text,
  },
  divider: {
    width: 40,
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 6,
  },
  goalText: {
    ...typography.bodyS,
    color: colors.textSecondary,
  },
  remainingBadge: {
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: colors.caloriesDim,
    borderRadius: 999,
  },
  remainingText: {
    ...typography.label,
    color: colors.calories,
    fontSize: 10,
  },
});
