import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      {/* The initial stays visible while the image loads, or if it fails */}
      <View style={styles.imageBox}>
        <Text style={styles.initial}>{product.name.charAt(0)}</Text>
        {!imageFailed && (
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            onError={() => setImageFailed(true)}
          />
        )}
      </View>
      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
            onPress={() => onAdd(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}>
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C9D3CD',
    borderRadius: 12,
    overflow: 'hidden',
  },
  imageBox: {
    aspectRatio: 4 / 3,
    backgroundColor: '#D8E6DF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: {
    color: '#14342B',
    fontSize: 32,
    fontWeight: '800',
  },
  image: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  details: {
    flex: 1,
    padding: 10,
    gap: 4,
  },
  name: {
    color: '#16211D',
    fontSize: 15,
    fontWeight: '600',
  },
  quantity: {
    color: '#5F6B7A',
    fontSize: 13,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: 6,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  price: {
    color: '#16211D',
    fontSize: 16,
    fontWeight: '700',
  },
  addButton: {
    backgroundColor: '#14342B',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  pressed: {
    opacity: 0.7,
  },
  addText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
