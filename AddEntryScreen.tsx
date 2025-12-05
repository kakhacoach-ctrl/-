import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { EntryForm } from '@app/screens/components/EntryForm';
import { useDiaryStore } from '@app/store/useDiaryStore';
import { RootStackScreenProps } from '@app/navigation/AppNavigator';
import { Text } from 'react-native';

export type AddEntryScreenNavigation = RootStackScreenProps<'AddEntry'>['navigation'];

export const AddEntryScreen = () => {
  const navigation = useNavigation<AddEntryScreenNavigation>();
  const addEntry = useDiaryStore((state) => state.addEntry);

  const handleSubmit = (payload: Parameters<typeof addEntry>[0]) => {
    addEntry(payload);
    navigation.goBack();
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView contentContainerStyle={{ padding: 24 }}>
        <View className="mb-6">
          <Text className="text-3xl font-semibold text-slate-900">Add Entry</Text>
          <Text className="mt-1 text-sm text-slate-500">
            Select a product, portion size, and meal to log it to your diary.
          </Text>
        </View>
        <EntryForm onSubmit={handleSubmit} />
      </ScrollView>
    </SafeAreaView>
  );
};
