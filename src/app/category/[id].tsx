import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { supabase } from '../../../utils/supabase';

// an empty cell that fills the last row when the count is odd; it is not a product
type Spacer = { id: 'spacer'; isSpacer: true };
type GridItem = Product | Spacer;

// database ids are positive whole numbers; anything else cannot match a category
const isValidId = (id: string) => /^[1-9]\d*$/.test(id);

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    // set to false on cleanup so a late response is ignored
    let active = true;

    const loadCategory = async () => {
      // clear the previous category's data before loading the new one
      setCategory(null);
      setProducts([]);
      setErrorMessage(null);
      setLoading(true);

      if (!supabase || !isValidId(id)) return;

      const [categoryResult, productsResult] = await Promise.all([
        supabase.from('category').select('id, name, image').eq('id', id).maybeSingle(),
        supabase
          .from('products')
          .select('id, name, image, quantity, price, category_id')
          .eq('category_id', id)
          .order('id'),
      ]);
      if (!active) return;

      const error = categoryResult.error ?? productsResult.error;
      if (error) {
        setErrorMessage(error.message);
      } else {
        const row = categoryResult.data;
        // maybeSingle gives null, not an error, when no category has this id
        setCategory(row ? { id: String(row.id), name: row.name, image: row.image } : null);
        setProducts(
          (productsResult.data ?? []).map((product) => ({
            id: String(product.id),
            name: product.name,
            image: product.image,
            category_id: String(product.category_id),
            quantity: product.quantity,
            price: Number(product.price),
          })),
        );
      }
      setLoading(false);
    };

    loadCategory();

    return () => {
      active = false;
    };
  }, [id]);

  const handleAdd = (product: Product) => {
    Alert.alert(product.name, 'Cart coming soon');
  };

  const renderState = (title: string, message: string) => (
    <View style={styles.state}>
      <Stack.Screen options={{ title: 'Category' }} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );

  const renderNotFound = () =>
    renderState('Category not found', 'Go back to Home and pick a category.');

  if (!isValidId(id)) return renderNotFound();

  if (!supabase) {
    return renderState(
      'CampusStore is not connected',
      'Copy .env.example to .env, add your project URL and publishable key, then restart Expo.',
    );
  }

  if (loading) {
    return (
      <View style={styles.state}>
        <Stack.Screen options={{ title: 'Category' }} />
        <ActivityIndicator size="large" color="#14342B" />
        <Text style={styles.message}>Loading products…</Text>
      </View>
    );
  }

  if (errorMessage !== null) return renderState('Could not load products', errorMessage);

  if (!category) return renderNotFound();

  const count = products.length;
  const gridData: GridItem[] =
    count % 2 === 1 ? [...products, { id: 'spacer', isSpacer: true }] : products;

  return (
    // the Stack header already covers the top edge
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        data={gridData}
        renderItem={({ item }) =>
          'isSpacer' in item ? (
            <View style={styles.spacer} />
          ) : (
            <ProductCard product={item} onAdd={handleAdd} />
          )
        }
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
  row: {
    gap: 14,
  },
  spacer: {
    flex: 1,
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
  state: {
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
