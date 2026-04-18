import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius, spacing } from '../../theme/spacing';

interface WaterTrackerProps {
  totalMl: number;
  goalMl: number;
  glassMl: number;
  onAdd: (ml: number) => void;
  onUndo: () => void;
}

const QUICK_OPTIONS = [
  { label: 'Sip', ml: 100, emoji: '💧' },
  { label: 'Glass', ml: 250, emoji: '🥛' },
  { label: 'Bottle', ml: 500, emoji: '🍶' },
  { label: '1L', ml: 1000, emoji: '💦' },
];

export function WaterTracker({ totalMl, goalMl, glassMl, onAdd, onUndo }: WaterTrackerProps) {
  const glassCount = Math.floor(totalMl / glassMl);
  const totalGlasses = Math.ceil(goalMl / glassMl);
  const pct = Math.min(totalMl / goalMl, 1);

  return (
    <View style={styles.container}>
      {/* Header row */}
      <View style={styles.row}>
        <View>
          <Text style={styles.sectionLabel}>HYDRATION</Text>
          <View style={styles.amountRow}>
            <Text style={styles.amount}>{(totalMl / 1000).toFixed(1)}</Text>
            <Text style={styles.unit}>L</Text>
            <Text style={styles.goal}> / {(goalMl / 1000).toFixed(1)}L</Text>
          </View>
        </View>
        <TouchableOpacity onPress={onUndo} style={styles.undoBtn}>
          <Text style={styles.undoText}>↩ Undo</Text>
        </TouchableOpacity>
      </View>

      {/* Progress bar */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${pct * 100}%` }]} />
      </View>

      {/* Glass indicators */}
      <View style={styles.glassGrid}>
        {Array.from({ length: Math.min(totalGlasses, 12) }).map((_, i) => (
          <GlassIcon key={i} filled={i < glassCount} />
        ))}
        {totalGlasses > 12 && (
          <Text style={styles.moreText}>+{totalGlasses - 12}</Text>
        )}
      </View>

      {/* Quick add buttons */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickScroll}>
        {QUICK_OPTIONS.map(opt => (
          <TouchableOpacity
            key={opt.ml}
            onPress={() => onAdd(opt.ml)}
            style={styles.quickBtn}
            activeOpacity={0.7}
          >
            <Text style={styles.quickEmoji}>{opt.emoji}</Text>
            <Text style={styles.quickLabel}>{opt.label}</Text>
            <Text style={styles.quickMl}>{opt.ml}ml</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

function GlassIcon({ filled }: { filled: boolean }) {
  return (
    <View style={[styles.glass, filled && styles.glassFilled]}>
      {filled && <View style={styles.glassFill} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  sectionLabel: {
    ...typography.label,
    color: colors.textMuted,
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 4,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  amount: {
    ...typography.statL,
    color: colors.water,
  },
  unit: {
    ...typography.h3,
    color: colors.water,
    marginLeft: 2,
  },
  goal: {
    ...typography.bodyM,
    color: colors.textMuted,
  },
  undoBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
  },
  undoText: {
    ...typography.bodyS,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  progressTrack: {
    height: 4,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.water,
    borderRadius: radius.pill,
  },
  glassGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  glass: {
    width: 20,
    height: 26,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: colors.border,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  glassFilled: {
    borderColor: colors.water,
  },
  glassFill: {
    height: '85%',
    backgroundColor: `${colors.water}40`,
    borderTopWidth: 1.5,
    borderTopColor: colors.water,
  },
  moreText: {
    ...typography.bodyS,
    color: colors.textMuted,
    alignSelf: 'center',
  },
  quickScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  quickBtn: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 10,
    minWidth: 72,
  },
  quickEmoji: {
    fontSize: 20,
    marginBottom: 4,
  },
  quickLabel: {
    ...typography.bodyS,
    color: colors.text,
    fontWeight: '600',
  },
  quickMl: {
    ...typography.label,
    fontSize: 9,
    color: colors.textMuted,
    marginTop: 2,
  },
});
