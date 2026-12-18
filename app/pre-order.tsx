import { View, Text, Pressable, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../src/context/AppContext';
import { computeKitchenStartTime, formatUZS } from '../src/data/menu';

export default function PreOrderScreen() {
  const router = useRouter();
  const { cart, updateQty, cartTotal, draft, bookings, confirmBooking } = useApp();

  const kitchenStart = computeKitchenStartTime(draft.time, cart);
  const isSlotTaken = bookings.some(
    (b) => b.date === draft.date && b.time === draft.time && b.status === 'confirmed'
  );

  const openEditSlot = () => {
    router.push({ pathname: '/book', params: { from: 'preorder' } });
  };

  const handleConfirm = () => {
    if (isSlotTaken) {
      openEditSlot();
      return;
    }
    const created = confirmBooking();
    router.replace({
      pathname: '/confirmed',
      params: { id: String(created.id) },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>{'< Back'}</Text>
      </Pressable>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Pre-order</Text>

        <View style={styles.slotCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.slot}>{draft.date}, {draft.time}</Text>
            <Text style={styles.sub}>{draft.guests} guests</Text>
          </View>
          <Pressable style={styles.editBtn} onPress={openEditSlot}>
            <Text style={styles.editText}>Edit</Text>
          </Pressable>
        </View>

        {isSlotTaken && (
          <Text style={styles.warn}>
            {draft.time} on {draft.date} is already booked — tap Edit to pick another time.
          </Text>
        )}

        {cart.length === 0 ? (
          <Text style={styles.empty}>No dishes added yet.</Text>
        ) : (
          cart.map(({ menuItem, quantity }) => (
            <View key={menuItem.id} style={styles.rowCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.dishName}>{menuItem.name}</Text>
                <Text style={styles.sub}>{formatUZS(menuItem.price * quantity)}</Text>
              </View>

              <View style={styles.stepper}>
                <Pressable style={styles.stepBtn} onPress={() => updateQty(menuItem.id, -1)}>
                  <Text style={styles.stepText}>−</Text>
                </Pressable>
                <Text style={styles.qty}>{quantity}</Text>
                <Pressable style={styles.stepBtn} onPress={() => updateQty(menuItem.id, 1)}>
                  <Text style={styles.stepText}>+</Text>
                </Pressable>
              </View>
            </View>
          ))
        )}

        <Pressable style={styles.addMoreBtn} onPress={() => router.push('/(tabs)/menu')}>
          <Text style={styles.addMoreText}>+ Add more dishes</Text>
        </Pressable>

        <View style={styles.summaryBox}>
          <Text style={styles.total}>Total: {formatUZS(cartTotal)}</Text>
          <Text style={styles.kitchen}>Kitchen starts: {kitchenStart}</Text>
          <Text style={styles.note}>
            Chef Malika&apos;s rule: Pre-order at least 2 hours before arrival.
          </Text>
        </View>

        <Pressable style={styles.primaryBtn} onPress={handleConfirm}>
          <Text style={styles.primaryBtnText}>
            {isSlotTaken ? 'Pick another time' : 'Confirm Booking'}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF6F0', paddingHorizontal: 20, paddingTop: 12 },
  backBtn: { minHeight: 48, justifyContent: 'center', alignSelf: 'flex-start' },
  backText: { fontSize: 18, fontWeight: '600', color: '#8B3A2B' },
  scroll: { gap: 14, paddingBottom: 32 },
  title: { fontSize: 28, fontWeight: '700', color: '#2B1D14', textAlign: 'center' },
  slotCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#CBB49B',
    gap: 12,
  },
  slot: { fontSize: 20, fontWeight: '700', color: '#2B1D14' },
  editBtn: {
    minHeight: 56,
    paddingHorizontal: 20,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#8B3A2B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editText: { fontSize: 18, fontWeight: '700', color: '#8B3A2B' },
  warn: { fontSize: 16, fontWeight: '600', color: '#8B3A2B', textAlign: 'center' },
  empty: { fontSize: 18, color: '#6E4C36', textAlign: 'center', marginVertical: 12 },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E0D4C3',
    gap: 12,
  },
  dishName: { fontSize: 20, fontWeight: '700', color: '#2B1D14' },
  sub: { fontSize: 18, color: '#4A3B32', marginTop: 2 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stepBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#8B3A2B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepText: { fontSize: 24, fontWeight: '700', color: '#8B3A2B' },
  qty: { fontSize: 20, fontWeight: '700', color: '#2B1D14', minWidth: 24, textAlign: 'center' },
  addMoreBtn: {
    minHeight: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#8B3A2B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addMoreText: { fontSize: 18, fontWeight: '700', color: '#8B3A2B' },
  summaryBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E0D4C3',
    gap: 6,
  },
  total: { fontSize: 22, fontWeight: '700', color: '#2B1D14' },
  kitchen: { fontSize: 18, fontWeight: '600', color: '#8B3A2B' },
  note: { fontSize: 16, color: '#4A3B32' },
  primaryBtn: {
    minHeight: 58,
    borderRadius: 29,
    backgroundColor: '#8B3A2B',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
  },
  primaryBtnText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
});
