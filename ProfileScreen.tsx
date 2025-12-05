import React, { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUserStore, DailyGoals } from '@app/store/useUserStore';

const goalFields = (
  [
    { key: 'calories', label: 'Calories (kcal)' },
    { key: 'protein', label: 'Protein (g)' },
    { key: 'carbs', label: 'Carbs (g)' },
    { key: 'fats', label: 'Fats (g)' },
  ] as const
).map((goal) => goal);

export const ProfileScreen = () => {
  const userName = useUserStore((state) => state.userName);
  const dailyGoals = useUserStore((state) => state.dailyGoals);
  const setUserName = useUserStore((state) => state.setUserName);
  const setGoals = useUserStore((state) => state.setGoals);

  const [localGoals, setLocalGoals] = useState<DailyGoals>(dailyGoals);

  const handleGoalChange = (key: keyof DailyGoals, value: string) => {
    const numeric = Number(value) || 0;
    setLocalGoals((prev) => ({ ...prev, [key]: numeric }));
  };

  const handleGoalsBlur = () => {
    setGoals(localGoals);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 py-5">
        <Text className="text-xs uppercase tracking-widest text-emerald-500">
          Settings
        </Text>
        <Text className="text-3xl font-semibold text-slate-900">Profile</Text>
        <Text className="mt-1 text-sm text-slate-500">Update your daily targets</Text>
      </View>

      <View className="space-y-6 px-6">
        <View className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
          <Text className="text-sm text-slate-500">Name</Text>
          <TextInput
            value={userName}
            onChangeText={setUserName}
            className="mt-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
            placeholder="Your name"
          />
        </View>

        <View className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-semibold text-slate-900">Daily goals</Text>
            <Text className="text-xs font-medium text-slate-500">
              Saved automatically
            </Text>
          </View>
          <View className="mt-4 space-y-4">
            {goalFields.map((goal) => (
              <View key={goal.key}>
                <Text className="text-sm text-slate-500">{goal.label}</Text>
                <TextInput
                  keyboardType="numeric"
                  value={String(localGoals[goal.key])}
                  onChangeText={(value) => handleGoalChange(goal.key, value)}
                  onBlur={handleGoalsBlur}
                  className="mt-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
                />
              </View>
            ))}
          </View>
        </View>

        <View className="rounded-3xl border border-dashed border-emerald-200 bg-emerald-50/60 p-4">
          <Text className="text-sm text-emerald-600">
            We&apos;ll sync these preferences with your account once the backend is ready.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};
