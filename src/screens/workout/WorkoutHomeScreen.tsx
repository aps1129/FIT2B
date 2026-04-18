import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { colors, palette } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius, spacing } from '../../theme/spacing';
import { Card } from '../../components/ui/Card';

const TEMPLATES = [
  { name: 'Push Day',  split: 'PPL',        exercises: 7,  icon: '💪', color: colors.chest },
  { name: 'Pull Day',  split: 'PPL',        exercises: 7,  icon: '🔙', color: colors.back },
  { name: 'Leg Day',   split: 'PPL',        exercises: 6,  icon: '🦵', color: colors.legs },
  { name: 'Upper A',   split: 'Upper/Lower', exercises: 7, icon: '⬆️', color: colors.shoulders },
  { name: 'Lower A',   split: 'Upper/Lower', exercises: 6, icon: '⬇️', color: colors.legs },
];

const MUSCLE_GROUPS = [
  { name: 'Chest',     icon: '🫁', color: colors.chest },
  { name: 'Back',      icon: '🏋️', color: colors.back },
  { name: 'Shoulders', icon: '🎽', color: colors.shoulders },
  { name: 'Biceps',    icon: '💪', color: colors.arms },
  { name: 'Triceps',   icon: '🦾', color: colors.arms },
  { name: 'Legs',      icon: '🦵', color: colors.legs },
  { name: 'Core',      icon: '🎯', color: colors.core },
  { name: 'Cardio',    icon: '❤️', color: colors.cardio },
];

export function WorkoutHomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 100 }]}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerLabel}>WORKOUT</Text>
            <Text style={styles.headerTitle}>Training Hub</Text>
          </View>
          <TouchableOpacity style={styles.historyBtn}>
            <Text style={styles.historyText}>History</Text>
          </TouchableOpacity>
        </View>

        {/* Start empty workout */}
        <TouchableOpacity activeOpacity={0.85} style={styles.startCardWrap}>
          <LinearGradient
            colors={[colors.cardElevated, colors.card]}
            style={styles.startCard}
          >
            <Text style={styles.startIcon}>⚡</Text>
            <View>
              <Text style={styles.startTitle}>Quick Start</Text>
              <Text style={styles.startSub}>Begin an empty workout session</Text>
            </View>
            <View style={[styles.startArrow, { backgroundColor: colors.caloriesDim }]}>
              <Text style={{ color: colors.accent, fontSize: 18 }}>→</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Templates */}
        <Text style={styles.sectionLabel}>TEMPLATES</Text>
        {TEMPLATES.map(t => (
          <TouchableOpacity key={t.name} style={styles.templateCard} activeOpacity={0.75}>
            <View style={[styles.templateIcon, { backgroundColor: `${t.color}18` }]}>
              <Text style={{ fontSize: 22 }}>{t.icon}</Text>
            </View>
            <View style={styles.templateInfo}>
              <Text style={styles.templateName}>{t.name}</Text>
              <Text style={styles.templateMeta}>{t.split} · {t.exercises} exercises</Text>
            </View>
            <Text style={[styles.templateSplit, { color: t.color }]}>Start →</Text>
          </TouchableOpacity>
        ))}

        {/* Browse by muscle */}
        <Text style={styles.sectionLabel}>BROWSE BY MUSCLE</Text>
        <View style={styles.muscleGrid}>
          {MUSCLE_GROUPS.map(m => (
            <TouchableOpacity key={m.name} style={[styles.muscleCard, { borderColor: `${m.color}30` }]} activeOpacity={0.75}>
              <Text style={{ fontSize: 24, marginBottom: 6 }}>{m.icon}</Text>
              <Text style={[styles.muscleName, { color: m.color }]}>{m.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Stats */}
        <Card style={styles.statsCard}>
          <Text style={styles.sectionLabel}>THIS WEEK</Text>
          <View style={styles.statsRow}>
            <StatBox label="Workouts" value="0" unit="sessions" />
            <StatBox label="Volume" value="0" unit="kg lifted" />
            <StatBox label="Duration" value="0m" unit="total" />
          </View>
        </Card>
      </ScrollView>
    </View>
  );
}

function StatBox({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <View style={sbStyles.box}>
      <Text style={sbStyles.value}>{value}</Text>
      <Text style={sbStyles.label}>{label}</Text>
      <Text style={sbStyles.unit}>{unit}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: spacing.lg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: spacing.xl, marginTop: spacing.md },
  headerLabel: { ...typography.label, color: colors.textMuted, fontSize: 9, letterSpacing: 2 },
  headerTitle: { ...typography.h1, color: colors.text, marginTop: 4 },
  historyBtn: { paddingHorizontal: 14, paddingVertical: 7, backgroundColor: colors.surface, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.border },
  historyText: { ...typography.buttonS, color: colors.textSecondary },
  startCardWrap: { marginBottom: spacing.xxl, borderRadius: radius.lg, overflow: 'hidden' },
  startCard: { flexDirection: 'row', alignItems: 'center', padding: 20, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.borderUp, gap: 16 },
  startIcon: { fontSize: 32 },
  startTitle: { ...typography.h3, color: colors.text },
  startSub: { ...typography.bodyS, color: colors.textMuted, marginTop: 3 },
  startArrow: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginLeft: 'auto' },
  sectionLabel: { ...typography.label, color: colors.textMuted, fontSize: 9, letterSpacing: 2, marginBottom: 14 },
  templateCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 14, marginBottom: 10, gap: 14 },
  templateIcon: { width: 48, height: 48, borderRadius: radius.sm, justifyContent: 'center', alignItems: 'center' },
  templateInfo: { flex: 1 },
  templateName: { ...typography.bodyMBold, color: colors.text },
  templateMeta: { ...typography.bodyS, color: colors.textMuted, marginTop: 3 },
  templateSplit: { ...typography.buttonS, fontWeight: '700' },
  muscleGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: spacing.xxl },
  muscleCard: { width: '22%', aspectRatio: 1, backgroundColor: colors.card, borderRadius: radius.md, borderWidth: 1, justifyContent: 'center', alignItems: 'center' },
  muscleName: { ...typography.label, fontSize: 9, letterSpacing: 0.5, textTransform: 'none', fontWeight: '700' },
  statsCard: { marginBottom: spacing.lg },
  statsRow: { flexDirection: 'row', marginTop: 8 },
});

const sbStyles = StyleSheet.create({
  box: { flex: 1, alignItems: 'center' },
  value: { ...typography.statM, color: colors.text, fontSize: 22 },
  label: { ...typography.label, color: colors.textMuted, fontSize: 9, letterSpacing: 1, marginTop: 4 },
  unit: { ...typography.label, fontSize: 8, color: colors.textGhost, letterSpacing: 0, textTransform: 'none', marginTop: 2 },
});
