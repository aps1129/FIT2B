import React, { useRef, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { colors, palette } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius, spacing } from '../../theme/spacing';
import { Card } from '../../components/ui/Card';
import { formatSteps, formatDistance } from '../../utils/formatters';

const STEP_GOAL = 8000;
const TODAY_STEPS = 6240;
const STEP_PCT = TODAY_STEPS / STEP_GOAL;

const WEEKLY_STEPS = [4200, 7800, 8500, 6240, 0, 0, 0]; // Mon–Sun
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const RECENT_RUNS = [
  { id: 'r1', date: 'Yesterday', distance: 5.2, duration: '30:15', pace: '5:48', calories: 380 },
  { id: 'r2', date: '3 days ago', distance: 3.8, duration: '23:40', pace: '6:14', calories: 270 },
];

export function ActivityHomeScreen() {
  const insets = useSafeAreaInsets();
  const stepAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(stepAnim, { toValue: STEP_PCT, duration: 1000, delay: 300, useNativeDriver: false }).start();
  }, []);

  const maxWeek = Math.max(...WEEKLY_STEPS, 1);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 100 }]}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerLabel}>ACTIVITY</Text>
            <Text style={styles.headerTitle}>Movement</Text>
          </View>
          <Text style={styles.dateText}>Today</Text>
        </View>

        {/* Steps Hero Card */}
        <LinearGradient colors={[colors.cardElevated, colors.card]} style={styles.stepsCard}>
          <View style={styles.stepsHeader}>
            <Text style={styles.stepsLabel}>TODAY'S STEPS</Text>
            <Text style={styles.stepsGoal}>Goal {formatSteps(STEP_GOAL)}</Text>
          </View>
          <View style={styles.stepsNumRow}>
            <Text style={styles.stepsNum}>{formatSteps(TODAY_STEPS)}</Text>
            <Text style={styles.stepsUnit}>steps</Text>
          </View>
          {/* Progress ring proxy — bar */}
          <View style={styles.stepsTrack}>
            <Animated.View
              style={[styles.stepsFill, {
                width: stepAnim.interpolate({ inputRange: [0,1], outputRange: ['0%','100%'] })
              }]}
            />
          </View>
          <View style={styles.stepsMeta}>
            <MetaChip icon="📍" label={`${formatDistance(TODAY_STEPS * 0.00075)}`} sub="distance" />
            <MetaChip icon="🔥" label="168" sub="kcal" />
            <MetaChip icon="⏱️" label="52m" sub="active" />
          </View>
        </LinearGradient>

        {/* Weekly bar chart */}
        <Card style={styles.card}>
          <Text style={styles.sectionLabel}>THIS WEEK</Text>
          <View style={styles.barChart}>
            {WEEKLY_STEPS.map((s, i) => {
              const h = Math.max((s / maxWeek) * 80, s > 0 ? 4 : 2);
              const isToday = i === 3;
              const metGoal = s >= STEP_GOAL;
              return (
                <View key={i} style={styles.barCol}>
                  <View style={styles.barWrap}>
                    <View style={[
                      styles.bar,
                      { height: h, backgroundColor: metGoal ? colors.accent : isToday ? `${colors.accent}60` : colors.border }
                    ]} />
                  </View>
                  <Text style={[styles.barLabel, isToday && { color: colors.accent }]}>{DAYS[i]}</Text>
                  {s > 0 && <Text style={styles.barVal}>{formatSteps(s)}</Text>}
                </View>
              );
            })}
          </View>
        </Card>

        {/* Start Run CTA */}
        <TouchableOpacity activeOpacity={0.85} style={styles.runCardWrap}>
          <LinearGradient
            colors={['#1A1A2E', colors.card]}
            style={styles.runCard}
          >
            <View style={styles.runLeft}>
              <Text style={styles.runIcon}>🏃</Text>
              <View>
                <Text style={styles.runTitle}>Start a Run</Text>
                <Text style={styles.runSub}>GPS tracking · Live pace · Splits</Text>
              </View>
            </View>
            <View style={[styles.runBtn, { backgroundColor: colors.caloriesDim }]}>
              <Text style={{ color: colors.accent, fontSize: 16 }}>→</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Recent runs */}
        {RECENT_RUNS.length > 0 && (
          <>
            <Text style={[styles.sectionLabel, { marginTop: 8 }]}>RECENT RUNS</Text>
            {RECENT_RUNS.map(run => (
              <TouchableOpacity key={run.id} style={styles.runHistCard} activeOpacity={0.75}>
                <View style={[styles.runHistIcon, { backgroundColor: colors.caloriesDim }]}>
                  <Text style={{ fontSize: 20 }}>🏃</Text>
                </View>
                <View style={styles.runHistInfo}>
                  <Text style={styles.runHistDate}>{run.date}</Text>
                  <View style={styles.runHistStats}>
                    <Text style={styles.runHistDist}>{run.distance} km</Text>
                    <Text style={styles.runHistDot}>·</Text>
                    <Text style={styles.runHistMeta}>{run.duration}</Text>
                    <Text style={styles.runHistDot}>·</Text>
                    <Text style={styles.runHistMeta}>{run.pace}/km</Text>
                  </View>
                </View>
                <View style={styles.runHistRight}>
                  <Text style={[styles.runHistCal, { color: colors.error }]}>{run.calories}</Text>
                  <Text style={styles.runHistCalUnit}>kcal</Text>
                </View>
              </TouchableOpacity>
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}

function MetaChip({ icon, label, sub }: { icon: string; label: string; sub: string }) {
  return (
    <View style={mcStyles.chip}>
      <Text style={mcStyles.icon}>{icon}</Text>
      <Text style={mcStyles.value}>{label}</Text>
      <Text style={mcStyles.sub}>{sub}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: spacing.lg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: spacing.xl, marginTop: spacing.md },
  headerLabel: { ...typography.label, color: colors.textMuted, fontSize: 9, letterSpacing: 2 },
  headerTitle: { ...typography.h1, color: colors.text, marginTop: 4 },
  dateText: { ...typography.bodyM, color: colors.textMuted },
  stepsCard: { borderRadius: radius.lg, padding: 20, marginBottom: spacing.lg, borderWidth: 1, borderColor: colors.borderUp },
  stepsHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  stepsLabel: { ...typography.label, color: colors.textMuted, fontSize: 9, letterSpacing: 2 },
  stepsGoal: { ...typography.label, fontSize: 9, color: colors.textMuted, letterSpacing: 0, textTransform: 'none' },
  stepsNumRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginBottom: 16 },
  stepsNum: { ...typography.statXL, color: colors.accent },
  stepsUnit: { ...typography.h3, color: colors.textSecondary, fontWeight: '400' },
  stepsTrack: { height: 6, backgroundColor: colors.border, borderRadius: radius.pill, overflow: 'hidden', marginBottom: 20 },
  stepsFill: { height: '100%', backgroundColor: colors.accent, borderRadius: radius.pill },
  stepsMeta: { flexDirection: 'row', justifyContent: 'space-around' },
  card: { marginBottom: spacing.lg },
  sectionLabel: { ...typography.label, color: colors.textMuted, fontSize: 9, letterSpacing: 2, marginBottom: 14 },
  barChart: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 120 },
  barCol: { flex: 1, alignItems: 'center' },
  barWrap: { height: 80, justifyContent: 'flex-end', marginBottom: 6, width: '60%' },
  bar: { width: '100%', borderRadius: 3, minHeight: 2 },
  barLabel: { ...typography.label, fontSize: 9, color: colors.textMuted, letterSpacing: 0, textTransform: 'none' },
  barVal: { ...typography.label, fontSize: 8, color: colors.textGhost, letterSpacing: 0, textTransform: 'none', marginTop: 2 },
  runCardWrap: { marginBottom: spacing.lg, borderRadius: radius.lg, overflow: 'hidden' },
  runCard: { flexDirection: 'row', alignItems: 'center', padding: 18, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.borderUp },
  runLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14 },
  runIcon: { fontSize: 32 },
  runTitle: { ...typography.h3, color: colors.text },
  runSub: { ...typography.bodyS, color: colors.textMuted, marginTop: 2 },
  runBtn: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  runHistCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 14, marginBottom: 10, gap: 14 },
  runHistIcon: { width: 44, height: 44, borderRadius: radius.sm, justifyContent: 'center', alignItems: 'center' },
  runHistInfo: { flex: 1 },
  runHistDate: { ...typography.bodyS, color: colors.textMuted, marginBottom: 4 },
  runHistStats: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  runHistDist: { ...typography.bodyMBold, color: colors.text },
  runHistDot: { color: colors.textMuted },
  runHistMeta: { ...typography.bodyS, color: colors.textSecondary },
  runHistRight: { alignItems: 'flex-end' },
  runHistCal: { ...typography.statS, fontWeight: '700', fontSize: 16 },
  runHistCalUnit: { ...typography.label, fontSize: 9, color: colors.textMuted, letterSpacing: 0.5 },
});

const mcStyles = StyleSheet.create({
  chip: { alignItems: 'center' },
  icon: { fontSize: 18, marginBottom: 4 },
  value: { ...typography.statS, color: colors.text, fontSize: 14 },
  sub: { ...typography.label, fontSize: 9, color: colors.textMuted, letterSpacing: 0.5, marginTop: 2 },
});
