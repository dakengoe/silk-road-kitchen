import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, SafeAreaView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MENU_ITEMS, formatUZS } from '../../src/data/menu';
import { useApp } from '../../src/context/AppContext';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useApp();
  const [qty, setQty] = useState(1);

  const dish = MENU_ITEMS.find((i) => i.id === id) || MENU_ITEMS[0];

  const handleAdd = () => {
    addToCart(dish, qty);
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>{'< Back'}</Text>
      </Pressable>

      <View style={styles.content}>
        <Text style={styles.title}>{dish.name}</Text>

        <View style={styles.imageBox}>
          <Text style={styles.imageLabel}>{dish.name} photo</Text>
        </View>

        <Text style={styles.meta}>
          {formatUZS(dish.price)}  •  Prep: {dish.prepTime} min
        </Text>

        <Text style={styles.desc}>{dish.description}</Text>

        <View style={styles.stepper}>
          <Pressable
            style={styles.stepBtn}
            onPress={() => setQty((q) => Math.max(1, q - 1))}
          >
            <Text style={styles.stepText}>−</Text>
          </Pressable>
          <Text style={styles.qty}>{qty}</Text>
          <Pressable style={styles.stepBtn} onPress={() => setQty((q) => q + 1)}>
            <Text style={styles.stepText}>+</Text>
          </Pressable>
        </View>

        <Pressable style={styles.primaryBtn} onPress={handleAdd}>
          <Text style={styles.primaryBtnText}>Add to Pre-order</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF6F0', padding: 20 },
  backBtn: { minHeight: 48, justifyContent: 'center', alignSelf: 'flex-start' },
  backText: { fontSize: 18, fontWeight: '600', color: '#8B3A2B' },
  content: { flex: 1, gap: 18, marginTop: 8 },
  title: { fontSize: 30, fontWeight: '700', color: '#2B1D14', textAlign: 'center' },
  imageBox: {
    height: 210,
    borderRadius: 16,
    backgroundColor: '#E6D5C3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageLabel: { fontSize: 18, color: '#6E4C36' },
  meta: { fontSize: 20, fontWeight: '700', color: '#2B1D14', textAlign: 'center' },
  desc: { fontSize: 18, color: '#4A3B32', lineHeight: 26, textAlign: 'center' },
  stepper: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 28, marginVertical: 8 },
  stepBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#8B3A2B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepText: { fontSize: 26, fontWeight: '700', color: '#8B3A2B' },
  qty: { fontSize: 24, fontWeight: '700', color: '#2B1D14', minWidth: 32, textAlign: 'center' },
  primaryBtn: {
    minHeight: 58,
    borderRadius: 29,
    backgroundColor: '#8B3A2B',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  primaryBtnText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
});
