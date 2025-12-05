import { create } from 'zustand';

export type Product = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  fats: number;
  carbs: number;
};

type ProductsState = {
  products: Product[];
  setProducts: (products: Product[]) => void;
  getById: (id: string) => Product | undefined;
};

const initialProducts: Product[] = [
  { id: 'prd-1', name: 'Rolled Oats', calories: 380, protein: 13, fats: 7, carbs: 67 },
  { id: 'prd-2', name: 'Chicken Breast', calories: 165, protein: 31, fats: 3, carbs: 0 },
  { id: 'prd-3', name: 'Whey Protein Shake', calories: 120, protein: 24, fats: 2, carbs: 3 },
  { id: 'prd-4', name: 'Greek Yogurt', calories: 150, protein: 15, fats: 4, carbs: 12 },
];

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: initialProducts,
  setProducts: (products) => set({ products }),
  getById: (id) => get().products.find((product) => product.id === id),
}));
