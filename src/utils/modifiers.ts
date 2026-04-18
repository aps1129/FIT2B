import { FoodItem, MealModifiers, NutritionResult, OilType, OilQty, SaltLevel, CookingMethod, CreamButter } from '../types';

export const OIL_TYPES: Record<OilType, { label: string; calPerTbsp: number; fatPerTbsp: number; emoji: string }> = {
  none:    { label: 'No oil',      calPerTbsp: 0,   fatPerTbsp: 0,    emoji: '🚫' },
  mustard: { label: 'Mustard',     calPerTbsp: 124, fatPerTbsp: 14,   emoji: '🟡' },
  coconut: { label: 'Coconut',     calPerTbsp: 121, fatPerTbsp: 13.5, emoji: '🥥' },
  ghee:    { label: 'Ghee',        calPerTbsp: 112, fatPerTbsp: 12.7, emoji: '🧈' },
  refined: { label: 'Refined',     calPerTbsp: 120, fatPerTbsp: 14,   emoji: '🫙' },
  olive:   { label: 'Olive',       calPerTbsp: 119, fatPerTbsp: 13.5, emoji: '🫒' },
  sesame:  { label: 'Sesame',      calPerTbsp: 120, fatPerTbsp: 13.6, emoji: '⚫' },
  butter:  { label: 'Butter',      calPerTbsp: 102, fatPerTbsp: 11.5, emoji: '🧈' },
};

export const OIL_QUANTITIES: Record<OilQty, { label: string; shortLabel: string; multiplier: number }> = {
  none:          { label: 'No oil',         shortLabel: '0',      multiplier: 0 },
  light_1tsp:    { label: 'Light (1 tsp)',   shortLabel: '1 tsp',  multiplier: 0.33 },
  medium_1tbsp:  { label: 'Medium (1 tbsp)', shortLabel: '1 tbsp', multiplier: 1 },
  heavy_2tbsp:   { label: 'Heavy (2 tbsp)',  shortLabel: '2 tbsp', multiplier: 2 },
  extra_3tbsp:   { label: 'Extra (3 tbsp)',  shortLabel: '3 tbsp', multiplier: 3 },
};

export const SALT_LEVELS: Record<SaltLevel, { label: string; sodiumMg: number }> = {
  none:   { label: 'No salt',    sodiumMg: 0 },
  low:    { label: 'Low',        sodiumMg: 150 },
  normal: { label: 'Normal',     sodiumMg: 400 },
  high:   { label: 'High',       sodiumMg: 700 },
  extra:  { label: 'Extra',      sodiumMg: 1000 },
};

export const COOKING_METHODS: Record<CookingMethod, { label: string; emoji: string; calMultiplier: number }> = {
  homemade:        { label: 'Homemade',       emoji: '🏠', calMultiplier: 1.0 },
  restaurant:      { label: 'Restaurant',     emoji: '🍽️', calMultiplier: 1.30 },
  street_food:     { label: 'Street Food',    emoji: '🛺', calMultiplier: 1.40 },
  packaged:        { label: 'Packaged',       emoji: '📦', calMultiplier: 1.0 },
  raw:             { label: 'Raw',            emoji: '🥗', calMultiplier: 1.0 },
  boiled:          { label: 'Boiled',         emoji: '💧', calMultiplier: 0.95 },
  steamed:         { label: 'Steamed',        emoji: '♨️', calMultiplier: 0.95 },
  shallow_fried:   { label: 'Shallow Fried',  emoji: '🍳', calMultiplier: 1.10 },
  deep_fried:      { label: 'Deep Fried',     emoji: '🫕', calMultiplier: 1.20 },
  tandoor:         { label: 'Tandoor',        emoji: '🔥', calMultiplier: 1.05 },
  pressure_cooked: { label: 'Pressure Cooked',emoji: '🥘', calMultiplier: 1.0 },
};

export const CREAM_BUTTER: Record<CreamButter, { label: string; calAdd: number; fatAdd: number }> = {
  none:          { label: 'None',             calAdd: 0,   fatAdd: 0 },
  light_1tsp:    { label: 'Light (1 tsp)',    calAdd: 30,  fatAdd: 3.5 },
  medium_1tbsp:  { label: 'Medium (1 tbsp)',  calAdd: 100, fatAdd: 11 },
  heavy_2tbsp:   { label: 'Heavy (2 tbsp)',   calAdd: 200, fatAdd: 22 },
};

export const DEFAULT_MODIFIERS: MealModifiers = {
  oilType: 'none',
  oilQty: 'none',
  saltLevel: 'normal',
  cookingMethod: 'homemade',
  creamButter: 'none',
};

export function calculateNutrition(
  food: FoodItem,
  quantity: number,
  modifiers: MealModifiers,
): NutritionResult {
  const { oilType, oilQty, saltLevel, cookingMethod, creamButter } = modifiers;
  const oil = OIL_TYPES[oilType];
  const oilQ = OIL_QUANTITIES[oilQty];
  const salt = SALT_LEVELS[saltLevel];
  const method = COOKING_METHODS[cookingMethod];
  const cream = CREAM_BUTTER[creamButter];

  const oilCal = oil.calPerTbsp * oilQ.multiplier;
  const oilFat = oil.fatPerTbsp * oilQ.multiplier;

  const baseCal = food.caloriesPerServing * quantity;
  const baseFat = food.fatG * quantity;

  return {
    calories: Math.round((baseCal + oilCal + cream.calAdd) * method.calMultiplier),
    protein:  Math.round(food.proteinG * quantity * 10) / 10,
    carbs:    Math.round(food.carbsG   * quantity * 10) / 10,
    fat:      Math.round((baseFat + oilFat + cream.fatAdd) * method.calMultiplier * 10) / 10,
    fiber:    Math.round(food.fiberG   * quantity * 10) / 10,
    sodium:   Math.round(food.sodiumMg * quantity + salt.sodiumMg),
  };
}

export function getModifierCalorieDelta(food: FoodItem, quantity: number, modifiers: MealModifiers): number {
  const base = food.caloriesPerServing * quantity;
  const withModifiers = calculateNutrition(food, quantity, modifiers).calories;
  return withModifiers - base;
}
