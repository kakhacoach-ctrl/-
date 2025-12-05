import { create } from 'zustand';

export type DailyGoals = {
  calories: number;
  protein: number;
  fats: number;
  carbs: number;
};

type UserState = {
  userName: string;
  dailyGoals: DailyGoals;
  setUserName: (name: string) => void;
  setGoals: (goals: DailyGoals) => void;
};

export const useUserStore = create<UserState>((set) => ({
  userName: 'Alex',
  dailyGoals: {
    calories: 2200,
    protein: 140,
    fats: 70,
    carbs: 250,
  },
  setUserName: (name) => set({ userName: name }),
  setGoals: (goals) => set({ dailyGoals: goals }),
}));
