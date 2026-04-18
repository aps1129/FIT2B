import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MealLogEntry, MealType } from '../../types';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius, spacing } from '../../theme/spacing';
import { formatTime } from '../../utils/formatters';
import { COOKING_METHODS } from '../../utils/modifiers';

const MEAL_TYPE_ICONS: Record<MealType, string> = {
  Breakfast:      '🌅',
  Lunch:          '☀️',
  Snack:          '🍎',
  Dinner:         '🌙',
  'Pre-Workout':  '⚡',
  'Post-Workout': '💪',
};

interface MealCardProps {
  entry: MealLogEntry;
  onPress?: () => void;
  onDelete?: () => void;
}

export function MealCard({ entry, onPress, onDelete }: MealCardProps) {
  const cookingEmoji = COOKING_METHODS[entry.modifiers.cookingMethod]?.emoji ?? '🍽️';

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.container}>
      {/* Left accent bar */}
      <View style={styles.accentBar} />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={styles.nameRow}>
            <Text style={styles.name} numberOfLines={1}>
              {entry.food.name}
            </Text>
            {entry.modifiers.cookingMethod !== 'homemade' && (
              <Text style={styles.cookTag}>{cookingEmoji}</Text>
            )}
          </View>
          <Text style={styles.calories}>
            {Math.round(entry.nutrition.calories)}
            <Text style={styles.calUnit}> kcal</Text>
          </Text>
        </View>

        <View style={styles.bottomRow}>
          <View style={styles.macrosRow}>
            <MacroChip value={entry.nutrition.protein} label="P" color={colors.protein} />
            <MacroChip value={entry.nutrition.carbs}   label="C" color={colors.carbs} />
            <MacroChip value={entry.nutrition.fat}     label="F" color={colors.fat} />
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.serving}>
              {entry.quantity > 1 ? `×${entry.quantity} ` : ''}
              {entry.food.servingSize}
            </Text>
            <Text style={styles.time}>{formatTime(entry.loggedAt)}</Text>
          </View>
        </View>
      </View>

      {onDelete && (
        <TouchableOpacity onPress={onDelete} style={styles.deleteBtn} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
          <Text style={styles.deleteIcon}>×</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

function MacroChip({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <View style={[styles.chip, { backgroundColor: `${color}14` }]}>
      <Text style={[styles.chipLabel, { color }]}>{label}</Text>
      <Text style={[styles.chipValue, { color }]}>{Math.round(value * 10) / 10}g</Text>
    </View>
  );
}

export function MealSection({ mealType, entries, onDeleteEntry }: {
  mealType: MealType;
  entries: MealLogEntry[];
  onDeleteEntry?: (id: string) => void;
}) {
  if (entries.length === 0) return null;

  const totalCal = entries.reduce((s, e) => s + e.nutrition.calories, 0);

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionLeft}>
          <Text style={styles.sectionIcon}>{MEAL_TYPE_ICONS[mealType]}</Text>
          <Text style={styles.sectionTitle}>{mealType}</Text>
        </View>
        <Text style={styles.sectionTotal}>{Math.round(totalCal)} kcal</Text>
      </View>
      {entries.map(e => (
        <MealCard
          key={e.id}
          entry={e}
          onDelete={onDeleteEntry ? () => onDeleteEntry(e.id) : undefined}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 8,
    overflow: 'hidden',
    minHeight: 44,
  },
  accentBar: {
    width: 3,
    alignSelf: 'stretch',
    backgroundColor: colors.calories,
    opacity: 0.7,
  },
  content: {
    flex: 1,
    padding: 12,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  name: {
    ...typography.bodyMBold,
    color: colors.text,
    flex: 1,
  },
  cookTag: {
    fontSize: 12,
    marginLeft: 4,
  },
  calories: {
    ...typography.statS,
    color: colors.calories,
    fontWeight: '700',
  },
  calUnit: {
    ...typography.bodyS,
    color: colors.textMuted,
    fontWeight: '400',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  macrosRow: {
    flexDirection: 'row',
    gap: 5,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.xs,
    gap: 2,
  },
  chipLabel: {
    ...typography.label,
    fontSize: 9,
    fontWeight: '700',
  },
  chipValue: {
    ...typography.label,
    fontSize: 9,
  },
  metaRow: {
    alignItems: 'flex-end',
  },
  serving: {
    ...typography.label,
    fontSize: 9,
    color: colors.textMuted,
    letterSpacing: 0,
    textTransform: 'none',
  },
  time: {
    ...typography.label,
    fontSize: 9,
    color: colors.textMuted,
    letterSpacing: 0,
    textTransform: 'none',
    marginTop: 2,
  },
  deleteBtn: {
    paddingHorizontal: 12,
    paddingVertical: 16,
    justifyContent: 'center',
  },
  deleteIcon: {
    fontSize: 18,
    color: colors.textMuted,
    lineHeight: 20,
  },
  // Section styles
  section: {
    marginBottom: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  sectionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionIcon: {
    fontSize: 16,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    fontSize: 15,
  },
  sectionTotal: {
    ...typography.statS,
    color: colors.textSecondary,
    fontWeight: '600',
  },
});
