import React, { useMemo, useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { useProductsStore } from '@app/store/useProductsStore';
import { AddEntryPayload, MealType } from '@app/store/useDiaryStore';

const mealTypes: { label: string; value: MealType }[] = [
  { label: 'Breakfast', value: 'breakfast' },
  { label: 'Lunch', value: 'lunch' },
  { label: 'Dinner', value: 'dinner' },
  { label: 'Snack', value: 'snack' },
];

type EntryFormProps = {
  onSubmit: (payload: AddEntryPayload) => void;
};

export const EntryForm = ({ onSubmit }: EntryFormProps) => {
  const products = useProductsStore((state) => state.products);

  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id);
  const [mealType, setMealType] = useState<MealType>('breakfast');
  const [amountGrams, setAmountGrams] = useState('100');

  const selectedProduct = useMemo(
    () => products.find((product) => product.id === selectedProductId),
    [products, selectedProductId],
  );

  const todaysDate = useMemo(() => new Date().toISOString().split('T')[0], []);

  const computedMacros = useMemo(() => {
    if (!selectedProduct) {
      return { calories: 0, protein: 0, fats: 0, carbs: 0 };
    }

    const factor = Number(amountGrams) / 100;

    return {
      calories: Math.round(selectedProduct.calories * factor),
      protein: Math.round(selectedProduct.protein * factor),
      fats: Math.round(selectedProduct.fats * factor),
      carbs: Math.round(selectedProduct.carbs * factor),
    };
  }, [selectedProduct, amountGrams]);

  const handleSubmit = () => {
    if (!selectedProduct) {
      return;
    }

    onSubmit({
      date: todaysDate,
      productId: selectedProduct.id,
      title: selectedProduct.name,
      mealType,
      amountGrams: Number(amountGrams) || 0,
      ...computedMacros,
    });
  };

  return (
    <View className="space-y-6">
      <View>
        <Text className="text-sm text-slate-500">Meal type</Text>
        <View className="mt-3 flex-row flex-wrap gap-3">
          {mealTypes.map((meal) => (
            <Text
              key={meal.value}
              onPress={() => setMealType(meal.value)}
              className={`rounded-2xl px-4 py-2 text-sm font-medium ${
                mealType === meal.value
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {meal.label}
            </Text>
          ))}
        </View>
      </View>

      <View>
        <Text className="text-sm text-slate-500">Product</Text>
        <View className="mt-3 space-y-3">
          {products.map((product) => (
            <Text
              key={product.id}
              onPress={() => setSelectedProductId(product.id)}
              className={`rounded-2xl px-4 py-3 text-base font-medium ${
                selectedProductId === product.id
                  ? 'border border-emerald-500 bg-emerald-50 text-emerald-700'
                  : 'border border-slate-200 bg-white text-slate-700'
              }`}
            >
              {product.name}
            </Text>
          ))}
        </View>
      </View>

      <View>
        <Text className="text-sm text-slate-500">Amount (grams)</Text>
        <TextInput
          keyboardType="numeric"
          value={amountGrams}
          onChangeText={setAmountGrams}
          className="mt-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
        />
      </View>

      <View className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
        <Text className="text-sm font-semibold text-slate-900">Estimated macros</Text>
        <View className="mt-3 space-y-2">
          <Text className="text-sm text-slate-600">
            Calories: <Text className="font-semibold">{computedMacros.calories}</Text> kcal
          </Text>
          <Text className="text-sm text-slate-600">
            Protein: <Text className="font-semibold">{computedMacros.protein}</Text> g
          </Text>
          <Text className="text-sm text-slate-600">
            Carbs: <Text className="font-semibold">{computedMacros.carbs}</Text> g
          </Text>
          <Text className="text-sm text-slate-600">
            Fats: <Text className="font-semibold">{computedMacros.fats}</Text> g
          </Text>
        </View>
      </View>

      <Text
        onPress={handleSubmit}
        className="rounded-3xl bg-emerald-500 px-4 py-4 text-center text-base font-semibold text-white"
      >
        Save to diary
      </Text>
    </View>
  );
};
}