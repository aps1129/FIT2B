import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { colors, palette } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius, spacing } from '../../theme/spacing';
import { Card } from '../../components/ui/Card';
import { useProfileStore } from '../../stores/useProfileStore';
import { calculateBMR, calculateTDEE } from '../../utils/calculations';
import { formatWeight } from '../../utils/formatters';

export function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const profile = useProfileStore(s => s.profile);

  const bmr = Math.round(calculateBMR(profile));
  const tdee = Math.round(calculateTDEE(profile));

  const STATS = [
    { label: 'Height', value: `${profile.heightCm} cm` },
    { label: 'Weight', value: formatWeight(profile.currentWeightKg) },
    { label: 'Goal', value: formatWeight(profile.goalWeightKg) },
    { label: 'Age', value: `${profile.age} yr` },
  ];

  const GOALS = [
    { label: 'Calories', value: profile.calorieGoal, unit: 'kcal', color: colors.calories },
    { label: 'Protein',  value: profile.proteinGoal, unit: 'g',    color: colors.protein },
    { label: 'Carbs',    value: profile.carbGoal,    unit: 'g',    color: colors.carbs },
    { label: 'Fat',      value: profile.fatGoal,     unit: 'g',    color: colors.fat },
    { label: 'Water',    value: profile.waterGoalMl / 1000, unit: 'L', color: colors.water },
    { label: 'Steps',    value: profile.stepGoal,    unit: 'steps',color: colors.accent },
  ];

  const SECTIONS = [
    { icon: '📊', label: 'Body Tracking', sub: 'Weight, measurements, photos' },
    { icon: '📅', label: 'History', sub: 'All logged days' },
    { icon: '📤', label: 'Export Data', sub: 'CSV, PDF report' },
    { icon: '🔔', label: 'Notifications', sub: 'Water reminders, meal nudges' },
    { icon: '🎨', label: 'Theme', sub: 'Dark mode (active)' },
    { icon: '📐', label: 'Units', sub: 'Metric' },
  ];

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 100 }]}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerLabel}>PROFILE</Text>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Avatar + name card */}
        <LinearGradient colors={[colors.cardElevated, colors.card]} style={styles.avatarCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{profile.name[0]}</Text>
          </View>
          <View>
            <Text style={styles.profileName}>{profile.name}</Text>
            <Text style={styles.profileDiet}>🌱 {profile.dietType.charAt(0).toUpperCase() + profile.dietType.slice(1)}</Text>
            <Text style={styles.profileActivity}>{profile.activityLevel.replace('_', ' ')} activity</Text>
          </View>
        </LinearGradient>

        {/* Body Stats */}
        <Card style={styles.card}>
          <Text style={styles.sectionLabel}>BODY STATS</Text>
          <View style={styles.statsGrid}>
            {STATS.map(s => (
              <View key={s.label} style={styles.statCell}>
                <Text style={styles.statValue}>{s.value}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Metabolism */}
        <Card style={styles.card}>
          <Text style={styles.sectionLabel}>METABOLISM</Text>
          <View style={styles.metaRow}>
            <View style={styles.metaCell}>
              <Text style={styles.metaValue}>{bmr}</Text>
              <Text style={styles.metaLabel}>BMR</Text>
              <Text style={styles.metaSub}>Base metabolic rate</Text>
            </View>
            <View style={[styles.metaDivider]} />
            <View style={styles.metaCell}>
              <Text style={[styles.metaValue, { color: colors.accent }]}>{tdee}</Text>
              <Text style={styles.metaLabel}>TDEE</Text>
              <Text style={styles.metaSub}>With activity factor</Text>
            </View>
          </View>
        </Card>

        {/* Daily Goals */}
        <Card style={styles.card}>
          <Text style={styles.sectionLabel}>DAILY GOALS</Text>
          <View style={styles.goalsGrid}>
            {GOALS.map(g => (
              <View key={g.label} style={[styles.goalCell, { borderColor: `${g.color}30` }]}>
                <Text style={[styles.goalValue, { color: g.color }]}>{g.value}</Text>
                <Text style={styles.goalUnit}>{g.unit}</Text>
                <Text style={styles.goalLabel}>{g.label}</Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Settings sections */}
        <Card style={styles.card} noPadding>
          {SECTIONS.map((s, i) => (
            <TouchableOpacity key={s.label} style={[styles.settingRow, i < SECTIONS.length - 1 && styles.settingBorder]} activeOpacity={0.7}>
              <Text style={styles.settingIcon}>{s.icon}</Text>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>{s.label}</Text>
                <Text style={styles.settingSub}>{s.sub}</Text>
              </View>
              <Text style={styles.settingArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </Card>

        <Text style={styles.version}>NutriSnap v1.0.0 — Your Indian Health OS</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: spacing.lg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xl, marginTop: spacing.md },
  headerLabel: { ...typography.label, color: colors.textMuted, fontSize: 9, letterSpacing: 2 },
  editBtn: { paddingHorizontal: 14, paddingVertical: 7, backgroundColor: colors.surface, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.border },
  editText: { ...typography.buttonS, color: colors.textSecondary },
  avatarCard: { flexDirection: 'row', alignItems: 'center', padding: 20, borderRadius: radius.lg, marginBottom: spacing.lg, borderWidth: 1, borderColor: colors.borderUp, gap: 16 },
  avatarCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.caloriesDim, borderWidth: 2, borderColor: colors.accent, justifyContent: 'center', alignItems: 'center' },
  avatarText: { ...typography.h2, color: colors.accent },
  profileName: { ...typography.h2, color: colors.text },
  profileDiet: { ...typography.bodyM, color: colors.textSecondary, marginTop: 4 },
  profileActivity: { ...typography.bodyS, color: colors.textMuted, marginTop: 2 },
  card: { marginBottom: spacing.lg },
  sectionLabel: { ...typography.label, color: colors.textMuted, fontSize: 9, letterSpacing: 2, marginBottom: 14 },
  statsGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  statCell: { alignItems: 'center', flex: 1 },
  statValue: { ...typography.statM, color: colors.text, fontSize: 18 },
  statLabel: { ...typography.label, fontSize: 9, color: colors.textMuted, letterSpacing: 1, marginTop: 4 },
  metaRow: { flexDirection: 'row', alignItems: 'center' },
  metaCell: { flex: 1, alignItems: 'center' },
  metaDivider: { width: 1, height: 50, backgroundColor: colors.border },
  metaValue: { ...typography.statL, color: colors.text },
  metaLabel: { ...typography.label, fontSize: 9, color: colors.textMuted, letterSpacing: 1.5, marginTop: 4 },
  metaSub: { ...typography.label, fontSize: 8, color: colors.textGhost, letterSpacing: 0, textTransform: 'none', marginTop: 3 },
  goalsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  goalCell: { width: '30%', flex: 1, backgroundColor: colors.surface, borderRadius: radius.sm, padding: 12, borderWidth: 1, alignItems: 'center' },
  goalValue: { ...typography.statS, fontWeight: '700', fontSize: 16 },
  goalUnit: { ...typography.label, fontSize: 8, color: colors.textMuted, letterSpacing: 0.5, textTransform: 'none', marginTop: 2 },
  goalLabel: { ...typography.label, fontSize: 9, color: colors.textSecondary, letterSpacing: 0.8, marginTop: 6 },
  settingRow: { flexDirection: 'row', alignItems: 'center', padding: 16, minHeight: 60, gap: 14 },
  settingBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  settingIcon: { fontSize: 20, width: 28 },
  settingInfo: { flex: 1 },
  settingLabel: { ...typography.bodyMBold, color: colors.text },
  settingSub: { ...typography.bodyS, color: colors.textMuted, marginTop: 2 },
  settingArrow: { fontSize: 20, color: colors.textMuted },
  version: { ...typography.label, fontSize: 9, color: colors.textGhost, textAlign: 'center', letterSpacing: 1, marginTop: 8, marginBottom: 8 },
});
