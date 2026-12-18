import { router } from 'expo-router';
import { type ReactNode } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useSession } from '@/data/session';
import { Noise } from './brand';
import { Image } from './ui';

export function Ranking() {
  return (
    <View className="flex-row items-center gap-3">
      <View className="flex-row items-center">
        <Image source={require('@/assets/icons/points.svg')} className="-mr-1 size-8" />
        <Text className="text-base font-medium text-ink">40.5</Text>
      </View>
      <View className="flex-row items-center">
        <Image source={require('@/assets/icons/cup.svg')} className="-mr-1 size-8" />
        <Text className="text-base font-medium text-ink">122</Text>
      </View>
    </View>
  );
}

export function Dashboard({
  children,
  overlay,
  gray = false,
}: {
  children: ReactNode;
  overlay?: ReactNode;
  gray?: boolean;
}) {
  const { session } = useSession();
  const { top, bottom } = useSafeAreaInsets();
  return (
    <View className={gray ? 'flex-1 bg-surface' : 'flex-1 bg-white'}>
      <Noise />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="px-gutter"
        contentContainerStyle={{
          paddingTop: Math.max(top + 17, 64),
          paddingBottom: Math.max(bottom, 42) + (overlay ? 254 : 80),
        }}
      >
        <View className="mb-[22px] flex-row items-center justify-between">
          <View className="flex-1 gap-2">
            <Text className="text-[28px] font-medium leading-8 text-ink" numberOfLines={1}>
              {session.name}
            </Text>
            <View className="flex-row items-center gap-3">
              <Pressable
                onPress={() => router.navigate('/leaderboard')}
                className="flex-row items-center"
              >
                <Image source={require('@/assets/icons/trophy.svg')} className="-mr-1 size-8" />
                <Text className="text-base font-medium text-ink">122</Text>
              </Pressable>
              <View className="flex-row items-center">
                <Image source={require('@/assets/icons/coin.svg')} className="size-8" />
                <Text className="text-base font-medium text-primary">
                  {session.balance.toLocaleString('en-US')}
                </Text>
              </View>
            </View>
          </View>
          <Pressable
            onPress={() => router.navigate('/account')}
            accessibilityRole="button"
            accessibilityLabel="My account"
          >
            <Image
              className="size-[70px] rounded-card"
              source={require('@/assets/people/jerome.jpg')}
            />
          </Pressable>
        </View>
        {children}
      </ScrollView>
      {overlay && (
        <View className="absolute inset-x-gutter" style={{ bottom: Math.max(bottom, 42) + 72 }}>
          {overlay}
        </View>
      )}
    </View>
  );
}
