import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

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

  const count = categoryProducts.length;

  return (
    // the Stack header already covers the top edge
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        data={categoryProducts}
        renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.heading}>{category.name}</Text>
            <Text style={styles.count}>
              {count} {count === 1 ? 'item' : 'items'}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No products in this category yet</Text>
            <Text style={styles.message}>New stock is on the way. Check back soon.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F7F5EF',
  },
  content: {
    padding: 20,
    gap: 14,
  },
  // space-between keeps a lone last card on the left at its normal width
  row: {
    justifyContent: 'space-between',
  },
  header: {
    gap: 4,
  },
  heading: {
    color: '#16211D',
    fontSize: 24,
    fontWeight: '700',
  },
  count: {
    color: '#5F6B7A',
    fontSize: 14,
  },
  empty: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#C9D3CD',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 32,
    gap: 8,
  },
  emptyTitle: {
    color: '#16211D',
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center',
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
