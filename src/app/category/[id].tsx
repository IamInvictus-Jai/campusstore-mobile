import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert(product.name, 'Cart coming soon');
  };

  if (!category) {
    return (
      <View style={styles.notFound}>
        <Stack.Screen options={{ title: 'Category' }} />
        <Text style={styles.title}>Category not found</Text>
        <Text style={styles.message}>Go back to Home and pick a category.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: category.name }} />
      <Text style={styles.heading}>{category.name}</Text>
      <View style={styles.grid}>
        {categoryProducts.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={handleAdd} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F7F5EF',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
    gap: 16,
  },
  heading: {
    color: '#16211D',
    fontSize: 24,
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  notFound: {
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
