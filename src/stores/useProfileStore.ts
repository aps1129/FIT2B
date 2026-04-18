import { create } from 'zustand';
import { UserProfile } from '../types';

interface ProfileStore {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
}

const DEFAULT_PROFILE: UserProfile = {
  name: 'Arjun',
  age: 26,
  gender: 'male',
  heightCm: 175,
  currentWeightKg: 72,
  goalWeightKg: 78,
  activityLevel: 'moderate',
  dietType: 'vegetarian',
  calorieGoal: 2400,
  proteinGoal: 150,
  carbGoal: 290,
  fatGoal: 72,
  fiberGoal: 30,
  waterGoalMl: 3000,
  stepGoal: 8000,
  theme: 'dark',
  units: 'metric',
  waterGlassMl: 250,
};

export const useProfileStore = create<ProfileStore>((set) => ({
  profile: DEFAULT_PROFILE,
  updateProfile: (updates) =>
    set(state => ({ profile: { ...state.profile, ...updates } })),
}));
