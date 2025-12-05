import React, { useMemo } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useDiaryStore, filterTodayEntries, MealType } from '@app/store/useDiaryStore';
import { RootStackScreenProps } from '@app/navigation/AppNavigator';

const mealSections: { key: MealType; title: string }[] = [
  { key: 'breakfast', title: 'Breakfast' },
  { key: 'lunch', title: 'Lunch' },
  { key: 'dinner', title: 'Dinner' },
  { key: 'snack', title: 'Snacks' },
];

type DiaryScreenNavigation = RootStackScreenProps<'Diary'>['navigation'];

export const DiaryScreen = () => {
  const navigation = useNavigation<DiaryScreenNavigation>();
  const entries = useDiaryStore((state) => state.entries);

  const todaysEntries = useMemo(() => filterTodayEntries(entries), [entries]);

  const groupedEntries = mealSections.map((section) => ({
    ...section,
    data: todaysEntries.filter((entry) => entry.mealType === section.key),
  }));

  const handleAddEntry = () => {
    navigation.navigate('AddEntry');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 py-4">
        <Text className="text-3xl font-semibold text-slate-900">Diary</Text>
        <Text className="mt-1 text-sm text-slate-500">
          Track everything you&apos;ve eaten today.
        </Text>
      </View>

      <View className="px-6">
        <Pressable className="rounded-3xl bg-emerald-500 px-5 py-4" onPress={handleAddEntry}>
          <Text className="text-center text-base font-semibold text-white">
            + Add new entry
          </Text>
        </Pressable>
      </View>

      <FlatList
        data={groupedEntries}
        keyExtractor={(item) => item.key}
        contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 24, gap: 24 }}
        renderItem={({ item }) => (
          <View className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
            <View className="flex-row items-center justify-between">
              <Text className="text-base font-semibold text-slate-900">{item.title}</Text>
              <Text className="text-xs font-medium text-slate-500">
                {item.data.length} meals
              </Text>
            </View>
            <View className="mt-4 space-y-3">
              {item.data.length === 0 ? (
                <Text className="text-sm text-slate-500">No meals yet.</Text>
              ) : (
                item.data.map((entry) => (
                  <View
                    key={entry.id}
                    className="rounded-2xl border border-white bg-white/80 p-4"
                  >
                    <Text className="text-base font-semibold text-slate-900">
                      {entry.title}
                    </Text>
                    <Text className="text-xs text-slate-400">
                      {entry.amountGrams} g
                    </Text>
                    <View className="mt-2 flex-row justify-between">
                      <Text className="text-sm font-semibold text-slate-900">
                        {entry.calories} kcal
                      </Text>
                      <Text className="text-xs text-slate-500">
                        P {entry.protein}g · C {entry.carbs}g · F {entry.fats}g
                      </Text>
                    </View>
                  </View>
                ))
              )}
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <View className="mt-10 items-center">
            <Text className="text-base text-slate-500">
              No entries yet. Add your first meal!
            </Text>
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};
