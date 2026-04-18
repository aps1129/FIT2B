import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  StatusBar, Animated, Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { CalorieRing } from '../../components/nutrition/CalorieRing';
import { MacroGrid } from '../../components/nutrition/MacroBar';
import { WaterTracker } from '../../components/nutrition/WaterTracker';
import { MealSection } from '../../components/nutrition/MealCard';
import { Card } from '../../components/ui/Card';

import { useMealStore } from '../../stores/useMealStore';
import { useWaterStore } from '../../stores/useWaterStore';
import { useProfileStore } from '../../stores/useProfileStore';

import { colors, palette } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, radius } from '../../theme/spacing';
import { formatDate, getGreeting, formatSteps } from '../../utils/formatters';
import { calculateHealthScore } from '../../utils/calculations';
import { RootStackParamList, MealType } from '../../types';

const { width: SCREEN_W } = Dimensions.get('window');

type Nav = NativeStackNavigationProp<RootStackParamList>;

// Meal types to display in order
const MEAL_ORDER: MealType[] = ['Breakfast', 'Lunch', 'Snack', 'Dinner', 'Pre-Workout', 'Post-Workout'];

export function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();

  const profile = useProfileStore(s => s.profile);
  const getDailyNutrition = useMealStore(s => s.getDailyNutrition);
  const getMealsByType = useMealStore(s => s.getMealsByType);
  const removeMeal = useMealStore(s => s.removeMeal);
  const waterTotal = useWaterStore(s => s.todayTotal);
  const addWater = useWaterStore(s => s.addWater);
  const removeLastWater = useWaterStore(s => s.removeLastEntry);

  const nutrition = getDailyNutrition();
  const mealsByType = getMealsByType();

  const totalMeals = Object.values(mealsByType).flat().length;

  const score = calculateHealthScore({
    caloriesConsumed: nutrition.calories,
    calorieGoal: profile.calorieGoal,
    proteinConsumed: nutrition.protein,
    proteinGoal: profile.proteinGoal,
    waterConsumed: waterTotal,
    waterGoal: profile.waterGoalMl,
    stepsToday: 6240, // TODO: from step counter
    stepGoal: profile.stepGoal,
    mealCount: totalMeals,
    workoutCompleted: false,
  });

  const MOCK_STEPS = 6240;
  const stepPct = Math.min(MOCK_STEPS / profile.stepGoal, 1);

  // Entry animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  const scoreColor = score >= 90 ? colors.success : score >= 70 ? colors.warning : score >= 50 ? colors.coral : colors.error;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Top gradient fade */}
      <LinearGradient
        colors={[colors.bg, 'transparent']}
        style={[styles.topFade, { paddingTop: insets.top }]}
        pointerEvents="none"
      />

      <Animated.ScrollView
        style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 100 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* ─── Header ─────────────────────────────────────── */}
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <View>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.userName}>{profile.name} 👋</Text>
            <Text style={styles.date}>{formatDate(new Date())}</Text>
          </View>

          <View style={styles.headerRight}>
            {/* Health Score Badge */}
            <TouchableOpacity style={[styles.scoreBadge, { borderColor: scoreColor }]}>
              <Text style={[styles.scoreNum, { color: scoreColor }]}>{score}</Text>
              <Text style={styles.scoreLabel}>SCORE</Text>
            </TouchableOpacity>

            {/* Avatar */}
            <TouchableOpacity style={styles.avatar}>
              <Text style={styles.avatarText}>{profile.name[0]}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ─── Calorie Ring ────────────────────────────────── */}
        <View style={styles.ringSection}>
          <CalorieRing
            consumed={nutrition.calories}
            goal={profile.calorieGoal}
            size={230}
          />
        </View>

        {/* ─── Macro Stats Row ─────────────────────────────── */}
        <View style={styles.statsRow}>
          <StatChip label="Protein" value={`${Math.round(nutrition.protein)}g`} goal={`${profile.proteinGoal}g`} color={colors.protein} />
          <View style={styles.statDivider} />
          <StatChip label="Carbs"   value={`${Math.round(nutrition.carbs)}g`}   goal={`${profile.carbGoal}g`}    color={colors.carbs} />
          <View style={styles.statDivider} />
          <StatChip label="Fat"     value={`${Math.round(nutrition.fat)}g`}     goal={`${profile.fatGoal}g`}     color={colors.fat} />
        </View>

        {/* ─── Macro Bars ──────────────────────────────────── */}
        <Card style={styles.card}>
          <SectionLabel title="MACROS" />
          <MacroGrid
            consumed={{
              protein: nutrition.protein,
              carbs: nutrition.carbs,
              fat: nutrition.fat,
              fiber: nutrition.fiber,
            }}
            goals={{
              protein: profile.proteinGoal,
              carbs: profile.carbGoal,
              fat: profile.fatGoal,
              fiber: profile.fiberGoal,
            }}
          />
        </Card>

        {/* ─── Activity Quick Stats ────────────────────────── */}
        <View style={styles.activityRow}>
          <ActivityCard
            icon="👣"
            label="Steps"
            value={formatSteps(MOCK_STEPS)}
            sub={`of ${formatSteps(profile.stepGoal)}`}
            pct={stepPct}
            color={colors.accent}
          />
          <ActivityCard
            icon="🔥"
            label="Burned"
            value="0"
            sub="kcal"
            pct={0}
            color={colors.error}
          />
          <ActivityCard
            icon="😴"
            label="Net Cal"
            value={Math.round(nutrition.calories).toString()}
            sub="kcal in"
            pct={Math.min(nutrition.calories / profile.calorieGoal, 1)}
            color={colors.calories}
          />
        </View>

        {/* ─── Water Tracker ───────────────────────────────── */}
        <Card style={styles.card}>
          <WaterTracker
            totalMl={waterTotal}
            goalMl={profile.waterGoalMl}
            glassMl={profile.waterGlassMl}
            onAdd={addWater}
            onUndo={removeLastWater}
          />
        </Card>

        {/* ─── Today's Meals ───────────────────────────────── */}
        <View style={styles.mealsSection}>
          <View style={styles.mealsSectionHeader}>
            <SectionLabel title="TODAY'S MEALS" />
            <TouchableOpacity
              onPress={() => navigation.navigate('FoodSearch', {})}
              style={styles.addFoodBtn}
            >
              <Text style={styles.addFoodText}>+ Add food</Text>
            </TouchableOpacity>
          </View>

          {totalMeals === 0 ? (
            <EmptyMeals onAdd={() => navigation.navigate('FoodSearch', {})} />
          ) : (
            MEAL_ORDER.map(type => (
              <MealSection
                key={type}
                mealType={type}
                entries={mealsByType[type]}
                onDeleteEntry={removeMeal}
              />
            ))
          )}
        </View>

        {/* ─── Micronutrients ──────────────────────────────── */}
        <Card style={[styles.card, styles.microCard]}>
          <SectionLabel title="MICROS" />
          <View style={styles.microRow}>
            <MicroChip label="Fiber" value={`${Math.round(nutrition.fiber)}g`} goal={`${profile.fiberGoal}g`} color={colors.fiber} />
            <MicroChip label="Sodium" value={`${Math.round(nutrition.sodium)}mg`} goal="2300mg" color={colors.warning} />
            <MicroChip label="Water" value={`${(waterTotal/1000).toFixed(1)}L`} goal={`${profile.waterGoalMl/1000}L`} color={colors.water} />
          </View>
        </Card>
      </Animated.ScrollView>

      {/* ─── FAB ─────────────────────────────────────────── */}
      <TouchableOpacity
        style={[styles.fab, { bottom: insets.bottom + 90 }]}
        onPress={() => navigation.navigate('FoodSearch', {})}
        activeOpacity={0.85}
      >
        <LinearGradient
          colors={palette.gradGreen}
          style={styles.fabGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.fabIcon}>+</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

// ─── Sub-components ───────────────────────────────────────────────

function SectionLabel({ title }: { title: string }) {
  return <Text style={sStyles.label}>{title}</Text>;
}

function StatChip({ label, value, goal, color }: { label: string; value: string; goal: string; color: string }) {
  return (
    <View style={sStyles.statChip}>
      <Text style={[sStyles.statVal, { color }]}>{value}</Text>
      <Text style={sStyles.statLabel}>{label}</Text>
      <Text style={sStyles.statGoal}>{goal}</Text>
    </View>
  );
}

function ActivityCard({ icon, label, value, sub, pct, color }: {
  icon: string; label: string; value: string; sub: string; pct: number; color: string;
}) {
  return (
    <View style={sStyles.actCard}>
      <Text style={sStyles.actIcon}>{icon}</Text>
      <Text style={[sStyles.actVal, { color }]}>{value}</Text>
      <Text style={sStyles.actSub}>{sub}</Text>
      <Text style={sStyles.actLabel}>{label}</Text>
      {/* Mini progress arc */}
      <View style={sStyles.actTrack}>
        <View style={[sStyles.actFill, { width: `${pct * 100}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

function MicroChip({ label, value, goal, color }: { label: string; value: string; goal: string; color: string }) {
  return (
    <View style={[sStyles.microChip, { borderColor: `${color}30` }]}>
      <Text style={[sStyles.microVal, { color }]}>{value}</Text>
      <Text style={sStyles.microLabel}>{label}</Text>
      <Text style={sStyles.microGoal}>Goal {goal}</Text>
    </View>
  );
}

function EmptyMeals({ onAdd }: { onAdd: () => void }) {
  return (
    <TouchableOpacity onPress={onAdd} style={sStyles.empty}>
      <Text style={sStyles.emptyIcon}>🍱</Text>
      <Text style={sStyles.emptyTitle}>No meals logged yet</Text>
      <Text style={sStyles.emptyBody}>Tap to add your first meal today</Text>
    </TouchableOpacity>
  );
}

// ─── Styles ──────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  topFade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 120,
    zIndex: 10,
    pointerEvents: 'none',
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.xxl,
  },
  greeting: {
    ...typography.bodyM,
    color: colors.textMuted,
  },
  userName: {
    ...typography.h2,
    color: colors.text,
    marginTop: 2,
  },
  date: {
    ...typography.bodyS,
    color: colors.textMuted,
    marginTop: 4,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  scoreBadge: {
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.md,
    borderWidth: 1.5,
    backgroundColor: colors.surface,
  },
  scoreNum: {
    ...typography.statS,
    fontWeight: '800',
    fontSize: 18,
    lineHeight: 22,
  },
  scoreLabel: {
    ...typography.label,
    fontSize: 7,
    color: colors.textMuted,
    letterSpacing: 1.5,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.cardElevated,
    borderWidth: 1.5,
    borderColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    ...typography.h3,
    color: colors.accent,
  },
  ringSection: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.border,
    marginVertical: 4,
  },
  activityRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: spacing.lg,
  },
  card: {
    marginBottom: spacing.lg,
  },
  mealsSection: {
    marginBottom: spacing.lg,
  },
  mealsSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  addFoodBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: colors.caloriesDim,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  addFoodText: {
    ...typography.buttonS,
    color: colors.accent,
  },
  microCard: {},
  microRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  fab: {
    position: 'absolute',
    right: spacing.xl,
    borderRadius: radius.pill,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 12,
  },
  fabGradient: {
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabIcon: {
    fontSize: 28,
    color: colors.bg,
    fontWeight: '300',
    lineHeight: 32,
  },
});

const sStyles = StyleSheet.create({
  label: {
    ...typography.label,
    color: colors.textMuted,
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 12,
  },
  statChip: {
    flex: 1,
    alignItems: 'center',
  },
  statVal: {
    ...typography.statM,
    fontWeight: '700',
    fontSize: 18,
  },
  statLabel: {
    ...typography.label,
    color: colors.textMuted,
    fontSize: 9,
    letterSpacing: 1,
    marginTop: 3,
    textTransform: 'uppercase',
  },
  statGoal: {
    ...typography.label,
    color: colors.textGhost,
    fontSize: 9,
    letterSpacing: 0,
    textTransform: 'none',
    marginTop: 2,
  },
  actCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    alignItems: 'center',
  },
  actIcon: { fontSize: 20, marginBottom: 6 },
  actVal: { ...typography.statM, fontSize: 18, fontWeight: '700', lineHeight: 22 },
  actSub: { ...typography.label, fontSize: 9, color: colors.textMuted, letterSpacing: 0, textTransform: 'none', marginTop: 1 },
  actLabel: { ...typography.label, fontSize: 9, color: colors.textMuted, letterSpacing: 1, marginTop: 4 },
  actTrack: { width: '100%', height: 3, backgroundColor: colors.surface, borderRadius: 2, marginTop: 8, overflow: 'hidden' },
  actFill: { height: '100%', borderRadius: 2 },
  microChip: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    padding: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  microVal: { ...typography.statS, fontWeight: '700', fontSize: 15 },
  microLabel: { ...typography.label, fontSize: 9, color: colors.textSecondary, letterSpacing: 1, marginTop: 3 },
  microGoal: { ...typography.label, fontSize: 8, color: colors.textMuted, letterSpacing: 0, textTransform: 'none', marginTop: 2 },
  empty: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyTitle: { ...typography.h3, color: colors.text, marginBottom: 6 },
  emptyBody: { ...typography.bodyM, color: colors.textMuted, textAlign: 'center' },
});
