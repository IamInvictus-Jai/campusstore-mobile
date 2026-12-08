import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { BottomTabInset } from '@/constants/theme';
import type { Category } from '@/types/category';
import { supabase } from '../../../utils/supabase';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(supabase !== null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    // set to false on cleanup so a late response is ignored
    let active = true;

    const loadCategories = async () => {
      if (!supabase) return;

      const { data, error } = await supabase.from('category').select('id, name, image').order('id');
      if (!active) return;

      if (error) {
        setErrorMessage(error.message);
      } else {
        // database ids are numbers; route params are strings
        setCategories(data.map((row) => ({ id: String(row.id), name: row.name, image: row.image })));
      }
      setLoading(false);
    };

    loadCategories();

    return () => {
      active = false;
    };
  }, []);

  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  const renderCategories = () => {
    if (!supabase) {
      return (
        <View style={styles.stateBox}>
          <Text style={styles.stateTitle}>CampusStore is not connected</Text>
          <Text style={styles.stateText}>
            Copy .env.example to .env, add your project URL and publishable key, then restart Expo.
          </Text>
        </View>
      );
    }

    if (loading) {
      return (
        <View style={styles.stateBox}>
          <ActivityIndicator size="large" color="#14342B" />
          <Text style={styles.stateText}>Loading categories…</Text>
        </View>
      );
    }

    if (errorMessage !== null) {
      return (
        <View style={styles.stateBox}>
          <Text style={styles.stateTitle}>Could not load categories</Text>
          <Text style={styles.stateText}>{errorMessage}</Text>
        </View>
      );
    }

    if (categories.length === 0) {
      return (
        <View style={styles.stateBox}>
          <Text style={styles.stateTitle}>No categories yet</Text>
          <Text style={styles.stateText}>Check back soon.</Text>
        </View>
      );
    }

    return (
      <View style={styles.grid}>
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={styles.appName}>CampusStore</Text>
          <Text style={styles.location}>📍 North Campus</Text>
        </View>
        <Text style={styles.tagline}>Ready for your next class</Text>
      </View>

      <View style={styles.searchArea}>
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search notebooks, chargers, snacks…"
            placeholderTextColor="#5F6B7A"
            accessibilityLabel="Search campus essentials"
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search">
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>
        {searchQuery.trim().length > 0 && (
          <Text style={styles.preview}>Searching for: {searchQuery.trim()}</Text>
        )}
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.intro}>
          Everything a day on campus asks for, from lecture notes to late-night study sessions.
        </Text>
        <Text style={styles.intro}>Pick a category to see what is in it.</Text>
        {renderCategories()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F5EF',
    // the web tab bar floats over the top of the screen
    paddingTop: Platform.OS === 'web' ? 80 : 0,
  },
  header: {
    backgroundColor: '#14342B',
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 6,
  },
  headerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  appName: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
  },
  location: {
    color: '#FFD166',
    fontSize: 14,
    fontWeight: '600',
  },
  tagline: {
    color: '#D8E6DF',
    fontSize: 15,
  },
  searchArea: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C9D3CD',
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    // lets the input shrink on web so the clear button stays inside the box
    minWidth: 0,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#16211D',
  },
  clearButton: {
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  clearText: {
    color: '#47554F',
    fontSize: 16,
    fontWeight: '700',
  },
  preview: {
    color: '#47554F',
    fontSize: 14,
    paddingTop: 8,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: BottomTabInset + 24,
    gap: 10,
  },
  sectionTitle: {
    color: '#16211D',
    fontSize: 22,
    fontWeight: '700',
  },
  intro: {
    color: '#47554F',
    fontSize: 15,
    lineHeight: 22,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
    paddingTop: 6,
  },
  stateBox: {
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
  stateTitle: {
    color: '#16211D',
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center',
  },
  stateText: {
    color: '#5F6B7A',
    fontSize: 15,
    textAlign: 'center',
  },
});
