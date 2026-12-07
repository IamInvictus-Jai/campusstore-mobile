import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.message}>Products coming next</Text>
        </>
      ) : (
        <>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.message}>Go back to Home and pick a category.</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F7F5EF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    gap: 8,
  },
  title: {
    color: '#16211D',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  message: {
    color: '#5F6B7A',
    fontSize: 15,
    textAlign: 'center',
  },
});
