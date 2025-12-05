import { create } from 'zustand';

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export type DiaryEntry = {
  id: string;
  date: string; // ISO string for easier comparison
  productId: string;
  title: string;
  amountGrams: number;
  calories: number;
  protein: number;
  fats: number;
  carbs: number;
  mealType: MealType;
};

export type AddEntryPayload = Omit<DiaryEntry, 'id'>;

const todayISO = () => new Date().toISOString().split('T')[0];

const sampleEntries: DiaryEntry[] = [
  {
    id: 'entry-1',
    date: todayISO(),
    productId: 'prd-1',
    title: 'Oatmeal with Berries',
    amountGrams: 150,
    calories: 230,
    protein: 8,
    fats: 5,
    carbs: 42,
    mealType: 'breakfast',
  },
  {
    id: 'entry-2',
    date: todayISO(),
    productId: 'prd-2',
    title: 'Grilled Chicken Salad',
    amountGrams: 300,
    calories: 400,
    protein: 38,
    fats: 12,
    carbs: 30,
    mealType: 'lunch',
  },
  {
    id: 'entry-3',
    date: todayISO(),
    productId: 'prd-3',
    title: 'Protein Shake',
    amountGrams: 350,
    calories: 320,
    protein: 45,
    fats: 6,
    carbs: 18,
    mealType: 'snack',
  },
];

type DiarySummary = {
  calories: number;
  protein: number;
  fats: number;
  carbs: number;
};

type DiaryState = {
  entries: DiaryEntry[];
  addEntry: (entry: AddEntryPayload) => void;
  removeEntry: (id: string) => void;
  getTodaySummary: () => DiarySummary;
};

const isSameDay = (dateA: string, dateB: string) => dateA === dateB;

const generateEntryId = () => `entry-${Date.now()}-${Math.round(Math.random() * 1e6)}`;

export const useDiaryStore = create<DiaryState>((set, get) => ({
  entries: sampleEntries,
  addEntry: (entry) =>
    set((state) => ({
      entries: [{ id: generateEntryId(), ...entry }, ...state.entries],
    })),
  removeEntry: (id) =>
    set((state) => ({ entries: state.entries.filter((entry) => entry.id !== id) })),
  getTodaySummary: () => {
    const currentDate = todayISO();
    const todaysEntries = get().entries.filter((entry) =>
      isSameDay(entry.date, currentDate),
    );

    return todaysEntries.reduce<DiarySummary>(
      (acc, entry) => ({
        calories: acc.calories + entry.calories,
        protein: acc.protein + entry.protein,
        fats: acc.fats + entry.fats,
        carbs: acc.carbs + entry.carbs,
      }),
      { calories: 0, protein: 0, fats: 0, carbs: 0 },
    );
  },
}));

export const filterTodayEntries = (entries: DiaryEntry[]) =>
  entries.filter((entry) => isSameDay(entry.date, todayISO()));
