import React, { useState, useCallback, useRef } from 'react';
import {
  View, Text, TextInput, FlatList, TouchableOpacity,
  StyleSheet, StatusBar, Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius, spacing } from '../../theme/spacing';
import { Badge } from '../../components/ui/Badge';
import { MOCK_FOODS, FOOD_CATEGORIES, searchFoods } from '../../data/mockFoods';
import { FoodItem, RootStackParamList, MealType, TabParamList } from '../../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'FoodSearch'>;

const RECENT_IDS = [50, 1, 72, 60, 80]; // mock recent

export function FoodSearchScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const mealType = route.params?.mealType;

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const searchRef = useRef<TextInput>(null);

  const results = searchFoods(query, category === 'All' ? undefined : category);
  const recent = MOCK_FOODS.filter(f => RECENT_IDS.includes(f.id));

  const handleSelect = useCallback((food: FoodItem) => {
    navigation.navigate('FoodDetail', { foodId: food.id, mealType });
  }, [mealType, navigation]);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* ─── Header ─────────────────────────────────── */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>Add Food</Text>
          {mealType && <Text style={styles.subtitle}>{mealType}</Text>}
        </View>
      </View>

      {/* ─── Search Bar ─────────────────────────────── */}
      <View style={styles.searchWrap}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          ref={searchRef}
          style={styles.input}
          placeholder="Search Indian foods..."
          placeholderTextColor={colors.textMuted}
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')} style={styles.clearBtn}>
            <Text style={styles.clearText}>×</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* ─── Category Chips ─────────────────────────── */}
      <FlatList
        data={FOOD_CATEGORIES}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={c => c}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => setCategory(item)}
            style={[styles.categoryChip, item === category && styles.categoryChipActive]}
            activeOpacity={0.7}
          >
            <Text style={[styles.categoryText, item === category && styles.categoryTextActive]}>
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* ─── Results ───────────────────────────────── */}
      <FlatList
        data={query.trim() || category !== 'All' ? results : recent}
        keyExtractor={f => f.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.listContent, { paddingBottom: insets.bottom + 20 }]}
        ListHeaderComponent={
          !query.trim() && category === 'All' ? (
            <Text style={styles.listHeader}>RECENTLY USED</Text>
          ) : (
            <Text style={styles.listHeader}>{results.length} RESULTS</Text>
          )
        }
        renderItem={({ item }) => (
          <FoodListItem food={item} onPress={() => handleSelect(item)} />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<EmptyResults />}
      />
    </View>
  );
}

function FoodListItem({ food, onPress }: { food: FoodItem; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.listItem} activeOpacity={0.75}>
      <View style={styles.listItemLeft}>
        <Text style={styles.foodName}>{food.name}</Text>
        {food.nameHindi && <Text style={styles.foodHindi}>{food.nameHindi}</Text>}
        <View style={styles.foodMeta}>
          <Badge label={food.category} variant="neutral" />
          <Text style={styles.servingText}>{food.servingSize}</Text>
        </View>
      </View>
      <View style={styles.listItemRight}>
        <Text style={styles.calText}>
          {Math.round(food.caloriesPerServing)}
        </Text>
        <Text style={styles.calUnit}>kcal</Text>
        <View style={styles.macroMini}>
          <MacroMiniChip label="P" value={food.proteinG} color={colors.protein} />
          <MacroMiniChip label="C" value={food.carbsG}   color={colors.carbs} />
          <MacroMiniChip label="F" value={food.fatG}     color={colors.fat} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

function MacroMiniChip({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <View style={[mmStyles.chip, { backgroundColor: `${color}14` }]}>
      <Text style={[mmStyles.text, { color }]}>{label} {Math.round(value * 10) / 10}g</Text>
    </View>
  );
}

function EmptyResults() {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyIcon}>🔍</Text>
      <Text style={styles.emptyTitle}>Nothing found</Text>
      <Text style={styles.emptyBody}>Try a different name or add it manually</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    gap: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 18,
    color: colors.text,
  },
  titleBlock: { flex: 1 },
  title: {
    ...typography.h2,
    color: colors.text,
  },
  subtitle: {
    ...typography.bodyS,
    color: colors.textMuted,
    marginTop: 2,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  searchIcon: { fontSize: 16, marginRight: 10 },
  input: {
    flex: 1,
    ...typography.bodyM,
    color: colors.text,
    padding: 0,
  },
  clearBtn: {
    padding: 4,
    marginLeft: 8,
  },
  clearText: {
    fontSize: 20,
    color: colors.textMuted,
    lineHeight: 22,
  },
  categoryScroll: {
    marginBottom: spacing.md,
  },
  categoryContent: {
    paddingHorizontal: spacing.lg,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: colors.caloriesDim,
    borderColor: colors.accent,
  },
  categoryText: {
    ...typography.bodyS,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: colors.accent,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
  },
  listHeader: {
    ...typography.label,
    color: colors.textMuted,
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 12,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    minHeight: 44,
  },
  listItemLeft: { flex: 1 },
  foodName: { ...typography.bodyMBold, color: colors.text },
  foodHindi: { ...typography.bodyS, color: colors.textMuted, marginTop: 1 },
  foodMeta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },
  servingText: { ...typography.label, fontSize: 9, color: colors.textMuted, letterSpacing: 0, textTransform: 'none' },
  listItemRight: { alignItems: 'flex-end', gap: 4 },
  calText: { ...typography.statS, color: colors.calories, fontSize: 18, fontWeight: '700' },
  calUnit: { ...typography.label, fontSize: 9, color: colors.textMuted, letterSpacing: 0.5 },
  macroMini: { flexDirection: 'row', gap: 4 },
  separator: {
    height: 1,
    backgroundColor: colors.border,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: { fontSize: 40, marginBottom: 12 },
  emptyTitle: { ...typography.h3, color: colors.text, marginBottom: 6 },
  emptyBody: { ...typography.bodyM, color: colors.textMuted },
});

const mmStyles = StyleSheet.create({
  chip: {
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
  },
  text: {
    ...typography.label,
    fontSize: 9,
    letterSpacing: 0,
    textTransform: 'none',
    fontWeight: '600',
  },
});
