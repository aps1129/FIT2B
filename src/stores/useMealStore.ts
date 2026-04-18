import { create } from 'zustand';
import { MealLogEntry, MealType, NutritionResult, DailyNutrition } from '../types';
import { getTodayString } from '../utils/formatters';
import { getFoodById } from '../data/mockFoods';

interface MealStore {
  meals: MealLogEntry[];
  todaysMeals: MealLogEntry[];
  addMeal: (meal: Omit<MealLogEntry, 'id' | 'date' | 'loggedAt'>) => void;
  removeMeal: (id: string) => void;
  getDailyNutrition: (date?: string) => DailyNutrition;
  getMealsByType: (date?: string) => Record<MealType, MealLogEntry[]>;
}

// Seed with some mock meals for demo
const TODAY = getTodayString();
const SEED_MEALS: MealLogEntry[] = [
  {
    id: 'seed-1',
    foodId: 50,
    food: getFoodById(50)!,
    mealType: 'Breakfast',
    quantity: 1,
    modifiers: { oilType: 'mustard', oilQty: 'light_1tsp', saltLevel: 'normal', cookingMethod: 'homemade', creamButter: 'none' },
    nutrition: { calories: 192, protein: 3.5, carbs: 35, fat: 5.6, fiber: 1.5, sodium: 510 },
    loggedAt: `${TODAY}T07:30:00`,
    date: TODAY,
  },
  {
    id: 'seed-2',
    foodId: 90,
    food: getFoodById(90)!,
    mealType: 'Breakfast',
    quantity: 1,
    modifiers: { oilType: 'none', oilQty: 'none', saltLevel: 'none', cookingMethod: 'homemade', creamButter: 'none' },
    nutrition: { calories: 50, protein: 1.5, carbs: 7, fat: 2, fiber: 0, sodium: 20 },
    loggedAt: `${TODAY}T07:35:00`,
    date: TODAY,
  },
  {
    id: 'seed-3',
    foodId: 1,
    food: getFoodById(1)!,
    mealType: 'Lunch',
    quantity: 2,
    modifiers: { oilType: 'ghee', oilQty: 'light_1tsp', saltLevel: 'normal', cookingMethod: 'homemade', creamButter: 'none' },
    nutrition: { calories: 177, protein: 5, carbs: 28, fat: 5.5, fiber: 2.4, sodium: 411 },
    loggedAt: `${TODAY}T13:00:00`,
    date: TODAY,
  },
  {
    id: 'seed-4',
    foodId: 10,
    food: getFoodById(10)!,
    mealType: 'Lunch',
    quantity: 1,
    modifiers: { oilType: 'mustard', oilQty: 'light_1tsp', saltLevel: 'normal', cookingMethod: 'homemade', creamButter: 'none' },
    nutrition: { calories: 221, protein: 11, carbs: 24, fat: 9, fiber: 5, sodium: 730 },
    loggedAt: `${TODAY}T13:05:00`,
    date: TODAY,
  },
  {
    id: 'seed-5',
    foodId: 104,
    food: getFoodById(104)!,
    mealType: 'Snack',
    quantity: 1,
    modifiers: { oilType: 'none', oilQty: 'none', saltLevel: 'low', cookingMethod: 'packaged', creamButter: 'none' },
    nutrition: { calories: 90, protein: 3.5, carbs: 16, fat: 2, fiber: 0.5, sodium: 200 },
    loggedAt: `${TODAY}T16:30:00`,
    date: TODAY,
  },
];

export const useMealStore = create<MealStore>((set, get) => ({
  meals: SEED_MEALS,
  todaysMeals: SEED_MEALS,

  addMeal: (meal) => {
    const id = `meal-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const date = getTodayString();
    const newMeal: MealLogEntry = {
      ...meal,
      id,
      date,
      loggedAt: new Date().toISOString(),
    };
    set(state => ({
      meals: [...state.meals, newMeal],
      todaysMeals: [...state.todaysMeals.filter(m => m.date === date), newMeal],
    }));
  },

  removeMeal: (id) => {
    set(state => ({
      meals: state.meals.filter(m => m.id !== id),
      todaysMeals: state.todaysMeals.filter(m => m.id !== id),
    }));
  },

  getDailyNutrition: (date = getTodayString()): DailyNutrition => {
    const meals = get().meals.filter(m => m.date === date);
    return meals.reduce<DailyNutrition>(
      (acc, m) => ({
        calories: acc.calories + m.nutrition.calories,
        protein:  acc.protein  + m.nutrition.protein,
        carbs:    acc.carbs    + m.nutrition.carbs,
        fat:      acc.fat      + m.nutrition.fat,
        fiber:    acc.fiber    + m.nutrition.fiber,
        sodium:   acc.sodium   + m.nutrition.sodium,
        water:    acc.water,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sodium: 0, water: 0 }
    );
  },

  getMealsByType: (date = getTodayString()): Record<MealType, MealLogEntry[]> => {
    const meals = get().meals.filter(m => m.date === date);
    const result: Record<MealType, MealLogEntry[]> = {
      Breakfast: [], Lunch: [], Snack: [], Dinner: [],
      'Pre-Workout': [], 'Post-Workout': [],
    };
    meals.forEach(m => result[m.mealType].push(m));
    return result;
  },
}));
