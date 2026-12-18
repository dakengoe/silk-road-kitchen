import { View, Text, Pressable, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Silk Road Kitchen</Text>

        <View style={styles.heroBox}>
          <Text style={styles.heroText}>Tashkent Family Dining</Text>
          <Text style={styles.heroSub}>Traditional Uzbek Cuisine</Text>
        </View>

        <Text style={styles.hours}>Open daily 11:00–23:00</Text>
        <Text style={styles.desc}>
          Reserve your table ahead and pre-order Plov or Salad so your meal starts right on time.
        </Text>

        <Pressable style={styles.primaryBtn} onPress={() => router.push('/book')}>
          <Text style={styles.primaryBtnText}>Book a table</Text>
        </Pressable>

        <Pressable style={styles.secondaryBtn} onPress={() => router.push('/(tabs)/menu')}>
          <Text style={styles.secondaryBtnText}>View menu</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF6F0' },
  content: { flex: 1, padding: 24, justifyContent: 'center', gap: 16 },
  title: { fontSize: 30, fontWeight: '700', color: '#2B1D14', textAlign: 'center' },
  heroBox: {
    height: 180,
    borderRadius: 16,
    backgroundColor: '#E6D5C3',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBB49B',
  },
  heroText: { fontSize: 22, fontWeight: '700', color: '#5C2C16' },
  heroSub: { fontSize: 16, color: '#6E4C36', marginTop: 6 },
  hours: { fontSize: 18, fontWeight: '600', color: '#2B1D14', textAlign: 'center' },
  desc: { fontSize: 18, color: '#4A3B32', textAlign: 'center', lineHeight: 24, marginBottom: 8 },
  primaryBtn: {
    minHeight: 58,
    borderRadius: 29,
    backgroundColor: '#8B3A2B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryBtnText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  secondaryBtn: {
    minHeight: 58,
    borderRadius: 29,
    borderWidth: 2,
    borderColor: '#8B3A2B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryBtnText: { fontSize: 18, fontWeight: '700', color: '#8B3A2B' },
});
