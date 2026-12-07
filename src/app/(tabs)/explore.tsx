import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset } from '@/constants/theme';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore CampusStore</Text>
        <Text style={styles.intro}>Good to know before you walk over.</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Store hours</Text>
          <Text style={styles.line}>Monday to Friday: 8:30 am – 8:00 pm</Text>
          <Text style={styles.line}>Saturday: 10:00 am – 5:00 pm</Text>
          <Text style={styles.line}>Sunday: closed</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Where to find us</Text>
          <Text style={styles.line}>Main store: Student Centre, ground floor</Text>
          <Text style={styles.line}>Snack counter: Library entrance</Text>
          <Text style={styles.line}>Merch desk: Sports Complex lobby</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>How browsing works</Text>
          <Text style={styles.line}>1. Pick a category on the Home tab.</Text>
          <Text style={styles.line}>2. Check pack sizes and prices.</Text>
          <Text style={styles.line}>3. Buy at the counter. An in-app cart is coming soon.</Text>
        </View>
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
  content: {
    padding: 20,
    paddingBottom: BottomTabInset + 24,
    gap: 14,
  },
  title: {
    color: '#16211D',
    fontSize: 24,
    fontWeight: '700',
  },
  intro: {
    color: '#47554F',
    fontSize: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C9D3CD',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  cardTitle: {
    color: '#14342B',
    fontSize: 18,
    fontWeight: '700',
  },
  line: {
    color: '#47554F',
    fontSize: 15,
    lineHeight: 22,
  },
});
