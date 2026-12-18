import { View, Text, Pressable, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { MENU_ITEMS, formatUZS } from '../../src/data/menu';
import { useApp } from '../../src/context/AppContext';

export default function MenuScreen() {
  const router = useRouter();
  const { addToCart, cartCount } = useApp();

  const categories: ('Main' | 'Salads')[] = ['Main', 'Salads'];

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Menu</Text>

      <ScrollView contentContainerStyle={styles.scroll}>
        {categories.map((cat) => (
          <View key={cat} style={styles.section}>
            <Text style={styles.category}>{cat}</Text>
            {MENU_ITEMS.filter((item) => item.category === cat).map((item) => (
              <View key={item.id} style={styles.card}>
                <Pressable
                  style={styles.imageBox}
                  onPress={() => router.push(`/dish/${item.id}`)}
                >
                  <Text style={styles.imageLabel}>{item.name} photo</Text>
                </Pressable>

                <View style={styles.row}>
                  <Pressable onPress={() => router.push(`/dish/${item.id}`)} style={{ flex: 1 }}>
                    <Text style={styles.dishName}>{item.name}</Text>
                    <Text style={styles.price}>{formatUZS(item.price)}</Text>
                  </Pressable>

                  <Pressable style={styles.addBtn} onPress={() => addToCart(item, 1)}>
                    <Text style={styles.addBtnText}>+ Add</Text>
                  </Pressable>
                </View>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>

      {cartCount > 0 && (
        <Pressable style={styles.floatingBtn} onPress={() => router.push('/pre-order')}>
          <Text style={styles.floatingBtnText}>View ({cartCount})</Text>
        </Pressable>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF6F0' },
  header: { fontSize: 28, fontWeight: '700', color: '#2B1D14', textAlign: 'center', paddingVertical: 14 },
  scroll: { padding: 16, paddingBottom: 100, gap: 20 },
  section: { gap: 12 },
  category: { fontSize: 20, fontWeight: '700', color: '#8B3A2B' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E0D4C3',
    gap: 10,
  },
  imageBox: {
    height: 140,
    borderRadius: 10,
    backgroundColor: '#E6D5C3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageLabel: { fontSize: 16, color: '#6E4C36' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  dishName: { fontSize: 20, fontWeight: '700', color: '#2B1D14' },
  price: { fontSize: 18, color: '#4A3B32', marginTop: 2 },
  addBtn: {
    minHeight: 56,
    paddingHorizontal: 20,
    borderRadius: 28,
    backgroundColor: '#8B3A2B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addBtnText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  floatingBtn: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    minHeight: 56,
    paddingHorizontal: 24,
    borderRadius: 28,
    backgroundColor: '#2B1D14',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  floatingBtnText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
});
