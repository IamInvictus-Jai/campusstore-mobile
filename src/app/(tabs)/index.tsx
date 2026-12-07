import { Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset } from '@/constants/theme';

export default function HomeScreen() {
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
        <TextInput
          style={styles.searchInput}
          placeholder="Search notebooks, chargers, snacks…"
          placeholderTextColor="#5F6B7A"
          accessibilityLabel="Search campus essentials"
          returnKeyType="search"
        />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.intro}>
          Everything a day on campus asks for, from lecture notes to late-night study sessions.
        </Text>
        <Text style={styles.intro}>
          Browse stationery, electronics, dorm and living, snacks and beverages, campus merch, and
          health and care.
        </Text>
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
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C9D3CD',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#16211D',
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
});
