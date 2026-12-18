import '../global.css';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { SafeAreaListener } from 'react-native-safe-area-context';
import { Uniwind } from 'uniwind';

import { SessionProvider } from '@/data/session';

export default function RootLayout() {
  return (
    <SafeAreaListener onChange={({ insets }) => Uniwind.updateInsets(insets)}>
      <SessionProvider>
        <StatusBar style="dark" />
        <View className="flex-1 web:w-full web:max-w-[640px] web:self-center">
          <Stack screenOptions={{ headerShown: false }} />
        </View>
      </SessionProvider>
    </SafeAreaListener>
  );
}
