import React, { useMemo } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useDiaryStore, filterTodayEntries } from '@app/store/useDiaryStore';
import { useUserStore } from '@app/store/useUserStore';
import { RootStackScreenProps } from '@app/navigation/AppNavigator';

type DashboardScreenNavigation = RootStackScreenProps<'Dashboard'>['navigation'];

const stats = [
  { key: 'calories', label: 'Calories', suffix: 'kcal' },
  { key: 'protein', label: 'Protein', suffix: 'g' },
  { key: 'carbs', label: 'Carbs', suffix: 'g' },
  { key: 'fats', label: 'Fats', suffix: 'g' },
] as const;

const recommendedMeals = [
  { key: 'breakfast', label: 'Breakfast' },
  { key: 'lunch', label: 'Lunch' },
  { key: 'dinner', label: 'Dinner' },
  { key: 'snack', label: 'Snack' },
];

type StatKey = (typeof stats)[number]['key'];

const ProgressBar = ({ value, goal }: { value: number; goal: number }) => {
  const progress = Math.min(1, goal ? value / goal : 0);

  return (
    <View className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
      <View
        className="h-full rounded-full bg-emerald-500"
        style={{ width: `${progress * 100}%` }}
      />
    </View>
  );
};

export const DashboardScreen = () => {
  const navigation = useNavigation<DashboardScreenNavigation>();
  const entries = useDiaryStore((state) => state.entries);
  const goals = useUserStore((state) => state.dailyGoals);
  const userName = useUserStore((state) => state.userName);

  const todaySummary = useMemo(() => {
    const todaysEntries = filterTodayEntries(entries);
    return todaysEntries.reduce(
      (
        acc,
        entry,
      ): Record<StatKey, number> => ({
        calories: acc.calories + entry.calories,
        protein: acc.protein + entry.protein,
        carbs: acc.carbs + entry.carbs,
        fats: acc.fats + entry.fats,
      }),
      { calories: 0, protein: 0, carbs: 0, fats: 0 },
    );
  }, [entries]);

  const todaysEntries = useMemo(() => filterTodayEntries(entries), [entries]);

  const handleAddEntry = () => {
    navigation.navigate('AddEntry');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 py-5">
        <Text className="text-sm text-slate-500">Welcome back</Text>
        <Text className="text-3xl font-semibold text-emerald-600">{userName}</Text>
      </View>

      <View className="px-6">
        <Text className="text-lg font-semibold text-slate-900">Today&apos;s Overview</Text>
        <View className="mt-4 gap-4">
          {stats.map((stat) => (
            <View
              key={stat.key}
              className="rounded-3xl border border-slate-100 bg-slate-50 p-4 shadow-sm"
            >
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-slate-500">{stat.label}</Text>
                <Text className="text-xs font-medium text-emerald-600">
                  Goal {goals[stat.key]} {stat.suffix}
                </Text>
              </View>
              <Text className="mt-1 text-2xl font-bold text-slate-900">
                {todaySummary[stat.key]}{' '}
                <Text className="text-base font-medium text-slate-500">
                  / {goals[stat.key]} {stat.suffix}
                </Text>
              </Text>
              <ProgressBar value={todaySummary[stat.key]} goal={goals[stat.key]} />
            </View>
          ))}
        </View>
      </View>

      <View className="mt-8 px-6">
        <View className="flex-row items-center justify-between">
          <Text className="text-lg font-semibold text-slate-900">
            Today&apos;s Meals
          </Text>
          <Pressable onPress={handleAddEntry}>
            <Text className="text-sm font-medium text-emerald-600">Add meal</Text>
          </Pressable>
        </View>
        <View className="mt-4 space-y-3">
          {recommendedMeals.map((meal) => {
            const entry = todaysEntries.find((item) => item.mealType === meal.key);

            return (
              <Pressable
                key={meal.key}
                onPress={handleAddEntry}
                className="flex-row items-center justify-between rounded-2xl border border-slate-100 bg-white p-4"
              >
                <View>
                  <Text className="text-xs uppercase tracking-wider text-slate-400">
                    {meal.label}
                  </Text>
                  <Text className="text-base font-semibold text-slate-900">
                    {entry ? entry.title : 'Add meal'}
                  </Text>
                  <Text className="text-xs text-slate-500">
                    {entry
                      ? `${entry.calories} kcal · P${entry.protein} C${entry.carbs} F${entry.fats}`
                      : 'No entry yet'}
                  </Text>
                </View>
                <View className="h-10 w-10 items-center justify-center rounded-full bg-emerald-50">
                  <Text className="text-lg text-emerald-600">+</Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
};
