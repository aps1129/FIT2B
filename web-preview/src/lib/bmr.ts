// Mifflin-St Jeor BMR + TDEE + personalised macro targets.

export type Sex      = 'male' | 'female'
export type Activity = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'
export type Goal     = 'lose' | 'maintain' | 'gain'

export interface UserProfile {
  name:     string
  age:      number
  sex:      Sex
  heightCm: number
  weightKg: number
  activity: Activity
  goal:     Goal
}

export interface Goals {
  cal: number; protein: number; carbs: number; fat: number; fiber: number; water: number
}

const ACT_MULT: Record<Activity, number> = {
  sedentary:   1.20,
  light:       1.375,
  moderate:    1.55,
  active:      1.725,
  very_active: 1.90,
}

const GOAL_KCAL: Record<Goal, number> = {
  lose:     -500,  // ~0.5 kg/week deficit
  maintain:    0,
  gain:      300,  // lean bulk
}

// Per-kg protein target by goal
const PROTEIN_PER_KG: Record<Goal, number> = {
  lose:     2.0,
  maintain: 1.6,
  gain:     1.8,
}

export function bmr(p: UserProfile): number {
  const base = 10 * p.weightKg + 6.25 * p.heightCm - 5 * p.age
  return Math.round(p.sex === 'male' ? base + 5 : base - 161)
}

export function tdee(p: UserProfile): number {
  return Math.round(bmr(p) * ACT_MULT[p.activity])
}

export function calorieGoal(p: UserProfile): number {
  return Math.max(1200, tdee(p) + GOAL_KCAL[p.goal])
}

export function macroGoals(p: UserProfile): Goals {
  const cal     = calorieGoal(p)
  const protein = Math.round(p.weightKg * PROTEIN_PER_KG[p.goal])
  const fat     = Math.round((cal * 0.25) / 9)    // 25 % fat
  const carbs   = Math.max(0, Math.round((cal - protein * 4 - fat * 9) / 4))
  const fiber   = 30
  const water   = Math.round(p.weightKg * 35)     // 35 ml / kg

  return { cal, protein, carbs, fat, fiber, water }
}

export const DEFAULT_PROFILE: UserProfile = {
  name: 'You', age: 28, sex: 'male',
  heightCm: 175, weightKg: 72,
  activity: 'moderate', goal: 'maintain',
}

export const ACTIVITY_LABEL: Record<Activity, {label: string; hint: string}> = {
  sedentary:   { label: 'Sedentary',   hint: 'Little or no exercise' },
  light:       { label: 'Light',       hint: '1–3 days / week' },
  moderate:    { label: 'Moderate',    hint: '3–5 days / week' },
  active:      { label: 'Active',      hint: '6–7 days / week' },
  very_active: { label: 'Very active', hint: 'Twice daily / physical job' },
}

export const GOAL_LABEL: Record<Goal, {label: string; hint: string}> = {
  lose:     { label: 'Lose fat',  hint: '0.5 kg / week deficit' },
  maintain: { label: 'Maintain',  hint: 'Hold current weight' },
  gain:     { label: 'Build muscle', hint: 'Lean surplus' },
}
