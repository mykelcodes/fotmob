import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Pressable } from 'react-native';

import { Brand, Noise } from '@/components/brand';
import { Image } from '@/components/ui';

export default function Preloader() {
  useEffect(() => {
    const timeout = setTimeout(() => router.replace('/intro'), 1500);
    return () => clearTimeout(timeout);
  }, []);
  return (
    <Pressable
      accessibilityLabel="Continue to onboarding"
      accessibilityRole="button"
      onPress={() => router.replace('/intro')}
      className="flex-1 overflow-hidden bg-ink pt-[37.7%]"
    >
      <StatusBar style="light" />
      <Image
        source={require('@/assets/intro/office.png')}
        className="absolute left-[-196%] top-0 h-full w-[385%]"
        contentFit="cover"
      />
      <Noise strong />
      <Brand light />
    </Pressable>
  );
}
