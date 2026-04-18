// ─── Food & Nutrition ───────────────────────────────────────────

export type OilType = 'none' | 'mustard' | 'coconut' | 'ghee' | 'refined' | 'olive' | 'sesame' | 'butter';
export type OilQty  = 'none' | 'light_1tsp' | 'medium_1tbsp' | 'heavy_2tbsp' | 'extra_3tbsp';
export type SaltLevel = 'none' | 'low' | 'normal' | 'high' | 'extra';
export type CookingMethod = 'homemade' | 'restaurant' | 'street_food' | 'packaged' | 'raw' | 'boiled' | 'steamed' | 'shallow_fried' | 'deep_fried' | 'tandoor' | 'pressure_cooked';
export type CreamButter = 'none' | 'light_1tsp' | 'medium_1tbsp' | 'heavy_2tbsp';
export type MealType = 'Breakfast' | 'Lunch' | 'Snack' | 'Dinner' | 'Pre-Workout' | 'Post-Workout';

export interface FoodItem {
  id: number;
  name: string;
  nameHindi?: string;
  category: string;
  subcategory?: string;
  caloriesPerServing: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG: number;
  sodiumMg: number;
  servingSize: string;
  servingWeightG?: number;
  isCustom?: boolean;
  barcode?: string;
}

export interface NutritionResult {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodium: number;
}

export interface MealModifiers {
  oilType: OilType;
  oilQty: OilQty;
  saltLevel: SaltLevel;
  cookingMethod: CookingMethod;
  creamButter: CreamButter;
}

export interface MealLogEntry {
  id: string;
  foodId: number;
  food: FoodItem;
  mealType: MealType;
  quantity: number;
  modifiers: MealModifiers;
  nutrition: NutritionResult;
  loggedAt: string;
  date: string;
  photoUri?: string;
  aiDetected?: boolean;
  aiConfidence?: number;
  notes?: string;
}

export interface DailyNutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodium: number;
  water: number;
}

export interface MacroGoals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  waterMl: number;
}

// ─── Water ──────────────────────────────────────────────────────

export interface WaterLogEntry {
  id: string;
  amountMl: number;
  loggedAt: string;
  date: string;
}

// ─── User Profile ────────────────────────────────────────────────

export type DietType = 'vegetarian' | 'eggetarian' | 'non_veg' | 'vegan';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
export type Gender = 'male' | 'female' | 'other';

export interface UserProfile {
  name: string;
  age: number;
  gender: Gender;
  heightCm: number;
  currentWeightKg: number;
  goalWeightKg: number;
  activityLevel: ActivityLevel;
  dietType: DietType;
  calorieGoal: number;
  proteinGoal: number;
  carbGoal: number;
  fatGoal: number;
  fiberGoal: number;
  waterGoalMl: number;
  stepGoal: number;
  theme: 'dark' | 'light' | 'auto';
  units: 'metric' | 'imperial';
  waterGlassMl: number;
}

// ─── Workout ─────────────────────────────────────────────────────

export type EquipmentType = 'Barbell' | 'Dumbbell' | 'Cable' | 'Machine' | 'Bodyweight' | 'Band';
export type MuscleGroup = 'Chest' | 'Back' | 'Shoulders' | 'Biceps' | 'Triceps' | 'Forearms' | 'Quads' | 'Hamstrings' | 'Glutes' | 'Calves' | 'Core' | 'Cardio';
export type SetType = 'warmup' | 'working' | 'dropset' | 'failure' | 'amrap';

export interface Exercise {
  id: number;
  name: string;
  primaryMuscle: MuscleGroup;
  secondaryMuscles: string[];
  equipment: EquipmentType;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  metValue: number;
  instructions?: string;
  gifUrl?: string;
  isCustom?: boolean;
}

export interface WorkoutSet {
  id: string;
  workoutId: string;
  exerciseId: number;
  exercise?: Exercise;
  setOrder: number;
  setType: SetType;
  weightKg?: number;
  reps?: number;
  rpe?: number;
  restSeconds?: number;
  isPR?: boolean;
}

export interface Workout {
  id: string;
  templateId?: string;
  date: string;
  startTime: string;
  endTime?: string;
  durationMinutes?: number;
  totalVolumeKg: number;
  totalSets: number;
  caloriesBurned: number;
  sets: WorkoutSet[];
  notes?: string;
  rating?: number;
}

// ─── Activity & Running ──────────────────────────────────────────

export interface DailySteps {
  date: string;
  steps: number;
  distanceKm: number;
  caloriesBurned: number;
  activeMinutes: number;
}

export interface RunCoordinate {
  lat: number;
  lng: number;
  alt?: number;
  ts: string;
}

export interface RunSplit {
  km: number;
  paceSec: number;
  elapsedSec: number;
}

export interface Run {
  id: string;
  date: string;
  startTime: string;
  endTime?: string;
  activityType: 'run' | 'walk' | 'mixed';
  distanceKm: number;
  durationSeconds: number;
  avgPaceSecPerKm: number;
  bestPaceSecPerKm?: number;
  elevationGainM: number;
  caloriesBurned: number;
  routeCoordinates: RunCoordinate[];
  splits: RunSplit[];
  notes?: string;
}

// ─── Navigation ──────────────────────────────────────────────────

export type RootStackParamList = {
  Tabs: undefined;
  FoodDetail: { foodId: number; mealType?: MealType };
  FoodSearch: { mealType?: MealType };
  Camera: undefined;
  BarcodeScanner: undefined;
  ActiveWorkout: { workoutId?: string; templateId?: string };
  WorkoutSummary: { workoutId: string };
  RunTracker: undefined;
  RunDetail: { runId: string };
  ExerciseDetail: { exerciseId: number };
  BodyTracking: undefined;
};

export type TabParamList = {
  Home: undefined;
  Food: undefined;
  Workout: undefined;
  Activity: undefined;
  Profile: undefined;
};
