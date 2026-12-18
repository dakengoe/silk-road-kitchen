import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { DATE_OPTIONS, TIME_SLOTS, useApp } from '../src/context/AppContext';

export default function BookScreen() {
  const router = useRouter();
  const { from } = useLocalSearchParams<{ from?: string }>();
  const { draft, setDraft, checkAvailability } = useApp();
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [alternatives, setAlternatives] = useState<string[]>([]);
  const [checkedFree, setCheckedFree] = useState(false);

  const handleCheck = (timeOverride?: string, dateOverride?: string) => {
    const t = timeOverride ?? draft.time;
    const d = dateOverride ?? draft.date;
    const res = checkAvailability(t, draft.guests, d);

    if (res.free && res.tableNumber !== undefined) {
      setDraft((prev) => ({ ...prev, date: d, time: t, tableNumber: res.tableNumber ?? 6 }));
      setStatusMsg(`Table ${res.tableNumber} is free on ${d} at ${t}`);
      setAlternatives([]);
      setCheckedFree(true);
    } else {
      setCheckedFree(false);
      setAlternatives(res.alternatives ?? []);
      setStatusMsg(res.reason || `Full at ${t} — try another time`);
    }
  };

  const handleContinue = () => {
    const res = checkAvailability(draft.time, draft.guests, draft.date);
    if (!res.free || res.tableNumber === undefined) {
      setCheckedFree(false);
      setAlternatives(res.alternatives ?? []);
      setStatusMsg(res.reason || `Full at ${draft.time} — try another time`);
      return;
    }
    setDraft((prev) => ({ ...prev, tableNumber: res.tableNumber ?? 6 }));
    if (from === 'preorder') {
      router.replace('/pre-order');
    } else {
      router.push('/pre-order');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>{'< Back'}</Text>
        </Pressable>

        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Book a table</Text>

          <Text style={styles.label}>Date</Text>
          <View style={styles.chipWrap}>
            {DATE_OPTIONS.map((date) => {
              const selected = draft.date === date;
              return (
                <Pressable
                  key={date}
                  style={[styles.chip, selected && styles.chipActive]}
                  onPress={() => {
                    setDraft((d) => ({ ...d, date }));
                    setCheckedFree(false);
                    setStatusMsg(null);
                    setAlternatives([]);
                  }}
                >
                  <Text style={[styles.chipText, selected && styles.chipTextActive]}>{date}</Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.label}>Time</Text>
          <View style={styles.chipWrap}>
            {TIME_SLOTS.map((slot) => {
              const selected = draft.time === slot;
              return (
                <Pressable
                  key={slot}
                  style={[styles.chip, selected && styles.chipActive]}
                  onPress={() => {
                    setDraft((d) => ({ ...d, time: slot }));
                    setCheckedFree(false);
                    setStatusMsg(null);
                    setAlternatives([]);
                  }}
                >
                  <Text style={[styles.chipText, selected && styles.chipTextActive]}>{slot}</Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.label}>Guests (max 6 per table)</Text>
          <View style={styles.stepper}>
            <Pressable
              style={styles.stepBtn}
              onPress={() => {
                setDraft((d) => ({ ...d, guests: Math.max(1, d.guests - 1) }));
                setCheckedFree(false);
              }}
            >
              <Text style={styles.stepText}>−</Text>
            </Pressable>
            <Text style={styles.qty}>{draft.guests}</Text>
            <Pressable
              style={styles.stepBtn}
              onPress={() => {
                setDraft((d) => ({ ...d, guests: Math.min(6, d.guests + 1) }));
                setCheckedFree(false);
              }}
            >
              <Text style={styles.stepText}>+</Text>
            </Pressable>
          </View>

          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Your name"
            placeholderTextColor="#8A796D"
            value={draft.name}
            onChangeText={(name) => setDraft((d) => ({ ...d, name }))}
          />

          <Text style={styles.label}>Phone</Text>
          <TextInput
            style={styles.input}
            placeholder="+998 90 123 45 67"
            placeholderTextColor="#8A796D"
            keyboardType="phone-pad"
            value={draft.phone}
            onChangeText={(phone) => setDraft((d) => ({ ...d, phone }))}
          />

          <Pressable style={styles.secondaryBtn} onPress={() => handleCheck()}>
            <Text style={styles.secondaryBtnText}>Check</Text>
          </Pressable>

          {statusMsg && <Text style={styles.status}>{statusMsg}</Text>}

          {alternatives.length > 0 && (
            <View style={styles.chipWrap}>
              {alternatives.map((slot) => (
                <Pressable
                  key={slot}
                  style={styles.altChip}
                  onPress={() => handleCheck(slot)}
                >
                  <Text style={styles.altText}>Try {slot}</Text>
                </Pressable>
              ))}
            </View>
          )}

          <Pressable
            style={[styles.primaryBtn, !checkedFree && styles.dimBtn]}
            onPress={handleContinue}
          >
            <Text style={styles.primaryBtnText}>
              {from === 'preorder' ? 'Save & Return' : 'Continue..'}
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF6F0', paddingHorizontal: 20, paddingTop: 12 },
  backBtn: { minHeight: 48, justifyContent: 'center', alignSelf: 'flex-start' },
  backText: { fontSize: 18, fontWeight: '600', color: '#8B3A2B' },
  scroll: { gap: 12, paddingBottom: 40 },
  title: { fontSize: 28, fontWeight: '700', color: '#2B1D14', textAlign: 'center', marginBottom: 4 },
  label: { fontSize: 18, fontWeight: '600', color: '#2B1D14', marginTop: 4 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: {
    minHeight: 56,
    paddingHorizontal: 18,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#CBB49B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipActive: { backgroundColor: '#8B3A2B', borderColor: '#8B3A2B' },
  chipText: { fontSize: 18, fontWeight: '600', color: '#2B1D14' },
  chipTextActive: { color: '#FFFFFF' },
  input: {
    minHeight: 56,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBB49B',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 18,
    color: '#2B1D14',
  },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 24, marginVertical: 4 },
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
  qty: { fontSize: 22, fontWeight: '700', color: '#2B1D14', minWidth: 24, textAlign: 'center' },
  secondaryBtn: {
    minHeight: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#8B3A2B',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
  },
  secondaryBtnText: { fontSize: 18, fontWeight: '700', color: '#8B3A2B' },
  status: { fontSize: 18, fontWeight: '600', color: '#2B1D14', textAlign: 'center' },
  altChip: {
    minHeight: 56,
    paddingHorizontal: 22,
    borderRadius: 28,
    backgroundColor: '#E6D5C3',
    justifyContent: 'center',
  },
  altText: { fontSize: 18, fontWeight: '700', color: '#5C2C16' },
  primaryBtn: {
    minHeight: 58,
    borderRadius: 29,
    backgroundColor: '#8B3A2B',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  dimBtn: { opacity: 0.85 },
  primaryBtnText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
});
