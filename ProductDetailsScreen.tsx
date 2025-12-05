import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootStackScreenProps } from '@app/navigation/AppNavigator';
import { useProductsStore } from '@app/store/useProductsStore';

const MacroCard = ({
  label,
  value,
  unit,
}: {
  label: string;
  value: number;
  unit?: string;
}) => (
  <View className="rounded-2xl border border-slate-100 bg-white p-4">
    <Text className="text-xs uppercase tracking-widest text-slate-400">{label}</Text>
    <Text className="text-2xl font-semibold text-slate-900">
      {value}
      {unit}
    </Text>
  </View>
);

const NutrientRow = ({ label, value }: { label: string; value: string }) => (
  <View className="flex-row items-center justify-between border-b border-slate-100 py-3">
    <Text className="text-sm text-slate-500">{label}</Text>
    <Text className="text-base font-medium text-slate-900">{value}</Text>
  </View>
);

export const ProductDetailsScreen = ({
  route,
}: RootStackScreenProps<'ProductDetails'>) => {
  const { productId } = route.params;
  const product = useProductsStore((state) => state.getById(productId));

  if (!product) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white px-6">
        <Text className="text-base text-slate-500">Product not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 py-5">
        <Text className="text-xs uppercase tracking-widest text-emerald-500">
          Product details
        </Text>
        <Text className="mt-1 text-3xl font-semibold text-slate-900">{product.name}</Text>
        <Text className="mt-2 text-sm text-slate-500">Per 100 g serving</Text>
      </View>
      <View className="px-6">
        <View className="rounded-3xl bg-emerald-50 p-6">
          <Text className="text-sm text-emerald-600">Calories</Text>
          <Text className="text-5xl font-extrabold text-emerald-700">
            {product.calories}
          </Text>
          <Text className="text-sm text-emerald-600">kcal</Text>
        </View>
      </View>

      <View className="mt-6 px-6">
        <Text className="text-base font-semibold text-slate-900">
          Macro breakdown
        </Text>
        <View className="mt-4 grid grid-cols-3 gap-3">
          <MacroCard label="Protein" value={product.protein} unit=" g" />
          <MacroCard label="Carbs" value={product.carbs} unit=" g" />
          <MacroCard label="Fats" value={product.fats} unit=" g" />
        </View>
      </View>

      <View className="mt-8 px-6">
        <Text className="text-base font-semibold text-slate-900">Nutrients</Text>
        <View className="mt-4 rounded-3xl border border-slate-100 bg-white p-4">
          <NutrientRow label="Fiber" value="4.5 g" />
          <NutrientRow label="Sugar" value="6.2 g" />
          <NutrientRow label="Sodium" value="240 mg" />
          <NutrientRow label="Potassium" value="300 mg" />
        </View>
      </View>
    </SafeAreaView>
  );
};
