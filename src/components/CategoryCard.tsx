import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`${category.name} category`}>
      {/* The initial stays visible while the image loads, or if it fails */}
      <View style={styles.imageBox}>
        <Text style={styles.initial}>{category.name.charAt(0)}</Text>
        {!imageFailed && (
          <Image
            source={{ uri: category.image }}
            style={styles.image}
            onError={() => setImageFailed(true)}
          />
        )}
      </View>
      <Text style={styles.name}>{category.name}</Text>
    </Pressable>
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
  pressed: {
    opacity: 0.7,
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
  name: {
    color: '#16211D',
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    paddingHorizontal: 8,
    paddingVertical: 10,
  },
});
