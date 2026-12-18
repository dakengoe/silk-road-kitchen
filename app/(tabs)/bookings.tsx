import { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { TIME_SLOTS, useApp } from '../../src/context/AppContext';
import { formatUZS } from '../../src/data/menu';

export default function BookingsScreen() {
  const { bookings, cancelBooking, rescheduleBooking } = useApp();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ id: number; text: string } | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>My bookings</Text>

      <ScrollView contentContainerStyle={styles.scroll}>
        {bookings.length === 0 ? (
          <Text style={styles.empty}>No bookings yet. Tap Book a table on Home.</Text>
        ) : (
          bookings.map((b) => (
            <View key={b.id} style={styles.card}>
              <View style={styles.topRow}>
                <Text style={styles.cardTitle}>#{b.id}  {b.status}</Text>
                <Text style={styles.total}>{formatUZS(b.total)}</Text>
              </View>

              <Text style={styles.line}>Date: {b.date}</Text>
              <Text style={styles.line}>Time: {b.time} (Kitchen: {b.kitchenStartTime})</Text>
              <Text style={styles.line}>Table: {b.tableNumber} • Guests: {b.guests}</Text>
              {b.preOrder.items.length > 0 && (
                <Text style={styles.line}>
                  Dishes:{' '}
                  {b.preOrder.items
                    .map((i) => `${i.quantity} ${i.menuItem.name}`)
                    .join(', ')}
                </Text>
              )}

              {feedback?.id === b.id && feedback.text ? (
                <Text style={styles.feedback}>{feedback.text}</Text>
              ) : null}

              {editingId === b.id && b.status !== 'cancelled' && (
                <View style={styles.chipWrap}>
                  {TIME_SLOTS.map((slot) => {
                    const active = slot === b.time;
                    return (
                      <Pressable
                        key={slot}
                        style={[styles.chip, active && styles.chipActive]}
                        onPress={() => {
                          const res = rescheduleBooking(b.id, slot);
                          setFeedback({ id: b.id, text: res.message });
                          if (res.ok) setEditingId(null);
                        }}
                      >
                        <Text style={[styles.chipText, active && styles.chipTextActive]}>
                          {slot}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              )}

              {b.status !== 'cancelled' && (
                <View style={styles.btnRow}>
                  <Pressable
                    style={styles.changeBtn}
                    onPress={() => {
                      setEditingId(editingId === b.id ? null : b.id);
                      setFeedback(null);
                    }}
                  >
                    <Text style={styles.changeText}>
                      {editingId === b.id ? 'Close' : 'Change time'}
                    </Text>
                  </Pressable>

                  <Pressable style={styles.cancelBtn} onPress={() => cancelBooking(b.id)}>
                    <Text style={styles.cancelText}>Cancel</Text>
                  </Pressable>
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF6F0' },
  header: { fontSize: 28, fontWeight: '700', color: '#2B1D14', textAlign: 'center', paddingVertical: 14 },
  scroll: { padding: 16, gap: 14, paddingBottom: 32 },
  empty: { fontSize: 18, color: '#6E4C36', textAlign: 'center', marginTop: 32 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E0D4C3',
    gap: 6,
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 20, fontWeight: '700', color: '#2B1D14' },
  total: { fontSize: 18, fontWeight: '700', color: '#8B3A2B' },
  line: { fontSize: 18, color: '#2B1D14' },
  feedback: { fontSize: 16, fontWeight: '600', color: '#8B3A2B', marginTop: 4 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 },
  chip: {
    minHeight: 56,
    paddingHorizontal: 16,
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: '#CBB49B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipActive: { backgroundColor: '#8B3A2B', borderColor: '#8B3A2B' },
  chipText: { fontSize: 18, fontWeight: '600', color: '#2B1D14' },
  chipTextActive: { color: '#FFFFFF' },
  btnRow: { flexDirection: 'row', gap: 10, marginTop: 8 },
  changeBtn: {
    flex: 1,
    minHeight: 56,
    borderRadius: 28,
    backgroundColor: '#8B3A2B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  changeText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  cancelBtn: {
    flex: 1,
    minHeight: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#8B3A2B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelText: { fontSize: 18, fontWeight: '700', color: '#8B3A2B' },
});
