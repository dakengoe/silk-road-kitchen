import { View, Text, Pressable, StyleSheet, SafeAreaView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useApp } from '../src/context/AppContext';
import { formatUZS } from '../src/data/menu';

export default function ConfirmedScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const { bookings } = useApp();

  const booking = bookings.find((b) => String(b.id) === id) || bookings[0];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.badge}>
          <Text style={styles.check}>✓</Text>
        </View>
        <Text style={styles.title}>Booking confirmed</Text>

        {booking && (
          <View style={styles.card}>
            <Text style={styles.line}>Confirmation #{booking.id}</Text>
            <Text style={styles.line}>Date: {booking.date}</Text>
            <Text style={styles.line}>Time: {booking.time}</Text>
            <Text style={styles.line}>Guests: {booking.guests}</Text>
            <Text style={styles.line}>Table: {booking.tableNumber}</Text>
            <Text style={styles.line}>Status: {booking.status}</Text>
            <Text style={styles.line}>Kitchen starts: {booking.kitchenStartTime}</Text>
            {booking.preOrder.items.length > 0 && (
              <Text style={styles.line}>
                Dishes:{' '}
                {booking.preOrder.items
                  .map((i) => `${i.quantity} ${i.menuItem.name}`)
                  .join(', ')}
              </Text>
            )}
            <Text style={styles.total}>Total: {formatUZS(booking.total)}</Text>
          </View>
        )}

        <Pressable
          style={styles.primaryBtn}
          onPress={() => router.replace('/(tabs)/bookings')}
        >
          <Text style={styles.primaryBtnText}>My bookings</Text>
        </Pressable>

        <Pressable
          style={styles.secondaryBtn}
          onPress={() => router.replace('/(tabs)')}
        >
          <Text style={styles.secondaryBtnText}>Back to Home</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF6F0', padding: 24 },
  content: { flex: 1, justifyContent: 'center', gap: 14 },
  badge: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#2E6F40',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  check: { fontSize: 36, color: '#FFFFFF', fontWeight: '700' },
  title: { fontSize: 28, fontWeight: '700', color: '#2B1D14', textAlign: 'center' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E0D4C3',
    gap: 6,
  },
  line: { fontSize: 18, color: '#2B1D14' },
  total: { fontSize: 20, fontWeight: '700', color: '#8B3A2B', marginTop: 4 },
  primaryBtn: {
    minHeight: 58,
    borderRadius: 29,
    backgroundColor: '#8B3A2B',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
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
