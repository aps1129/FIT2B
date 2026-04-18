import { UserProfile, ActivityLevel } from '../types';

// ─── BMR (Mifflin-St Jeor) ───────────────────────────────────────
export function calculateBMR(profile: Pick<UserProfile, 'currentWeightKg' | 'heightCm' | 'age' | 'gender'>): number {
  const { currentWeightKg, heightCm, age, gender } = profile;
  const base = 10 * currentWeightKg + 6.25 * heightCm - 5 * age;
  return gender === 'male' ? base + 5 : base - 161;
}

// ─── TDEE ────────────────────────────────────────────────────────
const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary:   1.2,
  light:       1.375,
  moderate:    1.55,
  active:      1.725,
  very_active: 1.9,
};

export function calculateTDEE(profile: Pick<UserProfile, 'currentWeightKg' | 'heightCm' | 'age' | 'gender' | 'activityLevel'>): number {
  return Math.round(calculateBMR(profile) * ACTIVITY_MULTIPLIERS[profile.activityLevel]);
}

// ─── 1RM Estimation (Epley) ──────────────────────────────────────
export function estimate1RM(weightKg: number, reps: number): number {
  if (reps === 1) return weightKg;
  if (reps > 10) return weightKg; // unreliable above 10 reps
  return Math.round(weightKg * (1 + reps / 30));
}

// ─── Calorie Burn ────────────────────────────────────────────────
export function calculateCaloriesBurned(metValue: number, weightKg: number, durationMinutes: number): number {
  return Math.round(metValue * weightKg * (durationMinutes / 60));
}

// ─── Body Fat % (US Navy Method) ────────────────────────────────
export function estimateBodyFatMale(waistCm: number, neckCm: number, heightCm: number): number {
  return 86.010 * Math.log10(waistCm - neckCm) - 70.041 * Math.log10(heightCm) + 36.76;
}

export function estimateBodyFatFemale(waistCm: number, hipCm: number, neckCm: number, heightCm: number): number {
  return 163.205 * Math.log10(waistCm + hipCm - neckCm) - 97.684 * Math.log10(heightCm) - 78.387;
}

// ─── Stride & Steps ──────────────────────────────────────────────
export function stepsToKm(steps: number, gender: 'male' | 'female' | 'other'): number {
  const strideM = gender === 'female' ? 0.67 : 0.75;
  return Math.round((steps * strideM / 1000) * 100) / 100;
}

// ─── Pace formatting ────────────────────────────────────────────
export function secPerKmToPaceString(secPerKm: number): string {
  const min = Math.floor(secPerKm / 60);
  const sec = Math.round(secPerKm % 60);
  return `${min}:${sec.toString().padStart(2, '0')}`;
}

export function kmhToPace(kmh: number): string {
  if (kmh === 0) return '--';
  const secPerKm = 3600 / kmh;
  return secPerKmToPaceString(secPerKm);
}

// ─── Daily Health Score ──────────────────────────────────────────
export function calculateHealthScore(opts: {
  caloriesConsumed: number;
  calorieGoal: number;
  proteinConsumed: number;
  proteinGoal: number;
  waterConsumed: number;
  waterGoal: number;
  stepsToday: number;
  stepGoal: number;
  mealCount: number;
  workoutCompleted: boolean;
}): number {
  const { caloriesConsumed, calorieGoal, proteinConsumed, proteinGoal, waterConsumed, waterGoal, stepsToday, stepGoal, mealCount, workoutCompleted } = opts;

  // Nutrition score (40%)
  const calRatio = Math.min(caloriesConsumed / calorieGoal, 1.2);
  const calScore = calRatio <= 1.0 ? calRatio : Math.max(0, 1.2 - (calRatio - 1.0) * 2);
  const proteinScore = Math.min(proteinConsumed / proteinGoal, 1.0);
  const nutritionScore = (calScore * 0.5 + proteinScore * 0.5) * 40;

  // Activity score (25%)
  const stepScore = Math.min(stepsToday / stepGoal, 1.0);
  const workoutScore = workoutCompleted ? 1.0 : 0.0;
  const activityScore = (stepScore * 0.6 + workoutScore * 0.4) * 25;

  // Hydration score (15%)
  const waterScore = Math.min(waterConsumed / waterGoal, 1.0) * 15;

  // Consistency score (20%)
  const mealScore = Math.min(mealCount / 3, 1.0);
  const consistencyScore = (mealScore * 0.5 + workoutScore * 0.5) * 20;

  return Math.round(nutritionScore + activityScore + waterScore + consistencyScore);
}
