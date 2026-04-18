import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  StatusBar, Animated, Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { colors, palette } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius, spacing } from '../../theme/spacing';
import { Card } from '../../components/ui/Card';
import { Pill } from '../../components/ui/Pill';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

import { getFoodById } from '../../data/mockFoods';
import { useMealStore } from '../../stores/useMealStore';
import { calculateNutrition, OIL_TYPES, OIL_QUANTITIES, SALT_LEVELS, COOKING_METHODS, CREAM_BUTTER, DEFAULT_MODIFIERS } from '../../utils/modifiers';
import {
  RootStackParamList, MealType, OilType, OilQty, SaltLevel,
  CookingMethod, CreamButter, MealModifiers,
} from '../../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'FoodDetail'>;

const MEAL_TYPES: MealType[] = ['Breakfast', 'Lunch', 'Snack', 'Dinner', 'Pre-Workout', 'Post-Workout'];

const MEAL_ICONS: Record<MealType, string> = {
  Breakfast: '🌅', Lunch: '☀️', Snack: '🍎',
  Dinner: '🌙', 'Pre-Workout': '⚡', 'Post-Workout': '💪',
};

export function FoodDetailScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();

  const food = getFoodById(route.params.foodId);
  const addMeal = useMealStore(s => s.addMeal);

  const [mealType, setMealType] = useState<MealType>(route.params.mealType ?? 'Lunch');
  const [quantity, setQuantity] = useState(1);
  const [modifiers, setModifiers] = useState<MealModifiers>(DEFAULT_MODIFIERS);
  const [showModifiers, setShowModifiers] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  if (!food) {
    return (
      <View style={styles.root}>
        <Text style={{ color: colors.text, margin: 40 }}>Food not found.</Text>
      </View>
    );
  }

  const nutrition = calculateNutrition(food, quantity, modifiers);
  const baseCal = food.caloriesPerServing * quantity;
  const calDelta = nutrition.calories - baseCal;

  const updateModifier = useCallback(<K extends keyof MealModifiers>(key: K, val: MealModifiers[K]) => {
    setModifiers(m => ({ ...m, [key]: val }));
  }, []);

  const handleAdd = useCallback(() => {
    addMeal({ food, foodId: food.id, mealType, quantity, modifiers, nutrition });
    navigation.goBack();
    navigation.goBack(); // back to Dashboard
  }, [food, mealType, quantity, modifiers, nutrition, addMeal, navigation]);

  return (
    <Animated.View style={[styles.root, { opacity: fadeAnim }]}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Back button */}
      <TouchableOpacity
        style={[styles.backBtn, { top: insets.top + 12 }]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backIcon}>←</Text>
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 60, paddingBottom: insets.bottom + 140 }]}
      >
        {/* ─── Food Header ───────────────────────────── */}
        <View style={styles.foodHeader}>
          <Badge label={food.category} variant="neutral" size="md" style={styles.catBadge} />
          <Text style={styles.foodName}>{food.name}</Text>
          {food.nameHindi && <Text style={styles.foodHindi}>{food.nameHindi}</Text>}
          <Text style={styles.servingBase}>Per {food.servingSize}</Text>
        </View>

        {/* ─── Live Nutrition Card ─────────────────── */}
        <LinearGradient
          colors={[colors.cardElevated, colors.card]}
          style={styles.nutritionCard}
        >
          <Text style={styles.nutritionLabel}>ESTIMATED NUTRITION</Text>

          {/* Big calorie number */}
          <View style={styles.calRow}>
            <Text style={styles.calNumber}>{nutrition.calories}</Text>
            <Text style={styles.calUnit}>kcal</Text>
            {calDelta !== 0 && (
              <View style={[styles.deltaBadge, { backgroundColor: calDelta > 0 ? colors.caloriesDim : colors.proteinDim }]}>
                <Text style={[styles.deltaText, { color: calDelta > 0 ? colors.calories : colors.success }]}>
                  {calDelta > 0 ? '+' : ''}{Math.round(calDelta)} from base
                </Text>
              </View>
            )}
          </View>

          {/* Macro grid */}
          <View style={styles.macroGrid}>
            <NutritionCell label="Protein" value={nutrition.protein} unit="g" color={colors.protein} />
            <NutritionCell label="Carbs"   value={nutrition.carbs}   unit="g" color={colors.carbs} />
            <NutritionCell label="Fat"     value={nutrition.fat}     unit="g" color={colors.fat} />
            <NutritionCell label="Fiber"   value={nutrition.fiber}   unit="g" color={colors.fiber} />
            <NutritionCell label="Sodium"  value={nutrition.sodium}  unit="mg" color={colors.warning} />
          </View>
        </LinearGradient>

        {/* ─── Quantity ───────────────────────────────── */}
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>QUANTITY</Text>
          <View style={styles.quantityRow}>
            <TouchableOpacity
              onPress={() => setQuantity(q => Math.max(0.5, Math.round((q - 0.5) * 10) / 10))}
              style={styles.qBtn}
            >
              <Text style={styles.qBtnText}>−</Text>
            </TouchableOpacity>
            <View style={styles.qDisplay}>
              <Text style={styles.qNumber}>{quantity}</Text>
              <Text style={styles.qUnit}>{food.servingSize}</Text>
            </View>
            <TouchableOpacity
              onPress={() => setQuantity(q => Math.round((q + 0.5) * 10) / 10)}
              style={styles.qBtn}
            >
              <Text style={styles.qBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        </Card>

        {/* ─── Meal Type ─────────────────────────────── */}
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>MEAL TYPE</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillScroll}>
            {MEAL_TYPES.map(t => (
              <Pill
                key={t}
                label={`${MEAL_ICONS[t]} ${t}`}
                selected={mealType === t}
                onPress={() => setMealType(t)}
              />
            ))}
          </ScrollView>
        </Card>

        {/* ─── Cooking Modifiers ─────────────────────── */}
        <Card style={styles.card}>
          <TouchableOpacity
            onPress={() => setShowModifiers(v => !v)}
            style={styles.modifierHeader}
          >
            <Text style={styles.cardTitle}>COOKING MODIFIERS</Text>
            <View style={styles.modifierHeaderRight}>
              {calDelta !== 0 && (
                <Text style={[styles.modifierDeltaHint, { color: calDelta > 0 ? colors.warning : colors.success }]}>
                  {calDelta > 0 ? '+' : ''}{Math.round(calDelta)} kcal
                </Text>
              )}
              <Text style={styles.modifierToggle}>{showModifiers ? '▲' : '▼'}</Text>
            </View>
          </TouchableOpacity>

          {showModifiers && (
            <View style={styles.modifiers}>
              {/* Cooking Method */}
              <ModifierSection title="METHOD">
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {(Object.keys(COOKING_METHODS) as CookingMethod[]).map(k => (
                    <Pill
                      key={k}
                      label={`${COOKING_METHODS[k].emoji} ${COOKING_METHODS[k].label}`}
                      selected={modifiers.cookingMethod === k}
                      onPress={() => updateModifier('cookingMethod', k)}
                      accentColor={colors.warning}
                    />
                  ))}
                </ScrollView>
              </ModifierSection>

              {/* Oil Type */}
              <ModifierSection title="OIL TYPE">
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {(Object.keys(OIL_TYPES) as OilType[]).map(k => (
                    <Pill
                      key={k}
                      label={`${OIL_TYPES[k].emoji} ${OIL_TYPES[k].label}`}
                      selected={modifiers.oilType === k}
                      onPress={() => updateModifier('oilType', k)}
                      accentColor={colors.fat}
                    />
                  ))}
                </ScrollView>
              </ModifierSection>

              {/* Oil Quantity */}
              {modifiers.oilType !== 'none' && (
                <ModifierSection title="OIL AMOUNT">
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {(Object.keys(OIL_QUANTITIES) as OilQty[]).map(k => (
                      <Pill
                        key={k}
                        label={OIL_QUANTITIES[k].shortLabel}
                        selected={modifiers.oilQty === k}
                        onPress={() => updateModifier('oilQty', k)}
                        accentColor={colors.fat}
                      />
                    ))}
                  </ScrollView>
                </ModifierSection>
              )}

              {/* Salt */}
              <ModifierSection title="SALT">
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {(Object.keys(SALT_LEVELS) as SaltLevel[]).map(k => (
                    <Pill
                      key={k}
                      label={SALT_LEVELS[k].label}
                      selected={modifiers.saltLevel === k}
                      onPress={() => updateModifier('saltLevel', k)}
                      accentColor={colors.info}
                    />
                  ))}
                </ScrollView>
              </ModifierSection>

              {/* Cream / Butter */}
              <ModifierSection title="CREAM / BUTTER">
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {(Object.keys(CREAM_BUTTER) as CreamButter[]).map(k => (
                    <Pill
                      key={k}
                      label={CREAM_BUTTER[k].label}
                      selected={modifiers.creamButter === k}
                      onPress={() => updateModifier('creamButter', k)}
                      accentColor={colors.warning}
                    />
                  ))}
                </ScrollView>
              </ModifierSection>
            </View>
          )}
        </Card>
      </ScrollView>

      {/* ─── Bottom CTA ────────────────────────────── */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 16 }]}>
        <View style={styles.bottomSummary}>
          <Text style={styles.bottomCal}>{nutrition.calories}</Text>
          <Text style={styles.bottomCalLabel}>kcal total</Text>
        </View>
        <Button
          label={`Add to ${mealType}`}
          onPress={handleAdd}
          variant="primary"
          size="lg"
          style={styles.addBtn}
        />
      </View>
    </Animated.View>
  );
}

// ─── Sub-components ──────────────────────────────────────────────

function NutritionCell({ label, value, unit, color }: {
  label: string; value: number; unit: string; color: string;
}) {
  return (
    <View style={nStyles.cell}>
      <Text style={[nStyles.value, { color }]}>{Math.round(value * 10) / 10}</Text>
      <Text style={[nStyles.unit, { color: `${color}90` }]}>{unit}</Text>
      <Text style={nStyles.label}>{label}</Text>
    </View>
  );
}

function ModifierSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={mStyles.section}>
      <Text style={mStyles.title}>{title}</Text>
      {children}
    </View>
  );
}

// ─── Styles ──────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  backBtn: {
    position: 'absolute',
    left: spacing.lg,
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  backIcon: { fontSize: 18, color: colors.text },
  scroll: { paddingHorizontal: spacing.lg },
  foodHeader: {
    marginBottom: spacing.lg,
  },
  catBadge: { marginBottom: 10 },
  foodName: { ...typography.h1, color: colors.text },
  foodHindi: { ...typography.h3, color: colors.textMuted, marginTop: 4, fontWeight: '400' },
  servingBase: { ...typography.bodyS, color: colors.textMuted, marginTop: 8 },
  nutritionCard: {
    borderRadius: radius.lg,
    padding: 20,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderUp,
  },
  nutritionLabel: {
    ...typography.label,
    color: colors.textMuted,
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 16,
  },
  calRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 20,
    gap: 8,
  },
  calNumber: {
    ...typography.statXL,
    color: colors.calories,
  },
  calUnit: {
    ...typography.h3,
    color: colors.textSecondary,
    fontWeight: '400',
  },
  deltaBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    marginLeft: 'auto',
  },
  deltaText: {
    ...typography.label,
    fontSize: 10,
    letterSpacing: 0,
    textTransform: 'none',
    fontWeight: '700',
  },
  macroGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    marginBottom: spacing.lg,
  },
  cardTitle: {
    ...typography.label,
    color: colors.textMuted,
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 14,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  qBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qBtnText: {
    fontSize: 22,
    color: colors.text,
    lineHeight: 26,
  },
  qDisplay: {
    alignItems: 'center',
    minWidth: 80,
  },
  qNumber: {
    ...typography.statL,
    color: colors.text,
  },
  qUnit: {
    ...typography.bodyS,
    color: colors.textMuted,
    marginTop: 2,
    textAlign: 'center',
  },
  pillScroll: { marginHorizontal: -4 },
  modifierHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 0,
  },
  modifierHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  modifierDeltaHint: {
    ...typography.label,
    fontSize: 10,
    letterSpacing: 0,
    textTransform: 'none',
    fontWeight: '700',
  },
  modifierToggle: {
    ...typography.bodyS,
    color: colors.textMuted,
  },
  modifiers: {
    marginTop: 16,
    gap: 0,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingTop: 16,
    gap: 16,
  },
  bottomSummary: { alignItems: 'center' },
  bottomCal: { ...typography.statM, color: colors.calories, fontWeight: '700' },
  bottomCalLabel: { ...typography.label, fontSize: 9, color: colors.textMuted, letterSpacing: 0.5 },
  addBtn: { flex: 1 },
});

const nStyles = StyleSheet.create({
  cell: {
    alignItems: 'center',
    flex: 1,
  },
  value: {
    ...typography.statS,
    fontWeight: '700',
    fontSize: 17,
  },
  unit: {
    ...typography.label,
    fontSize: 9,
    letterSpacing: 0.5,
    textTransform: 'none',
    marginTop: 2,
  },
  label: {
    ...typography.label,
    fontSize: 9,
    color: colors.textMuted,
    letterSpacing: 0.8,
    marginTop: 6,
  },
});

const mStyles = StyleSheet.create({
  section: {
    marginBottom: 16,
  },
  title: {
    ...typography.label,
    fontSize: 9,
    color: colors.textMuted,
    letterSpacing: 1.5,
    marginBottom: 8,
  },
});
