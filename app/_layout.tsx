import { Stack } from 'expo-router';
import { AppProvider } from '../src/context/AppContext';

export default function RootLayout() {
  return (
    <AppProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="dish/[id]" />
        <Stack.Screen name="book" />
        <Stack.Screen name="pre-order" />
        <Stack.Screen name="confirmed" />
      </Stack>
    </AppProvider>
  );
}
