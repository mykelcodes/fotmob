import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { crests, fixtures } from '@/data/football';
import { Image } from './ui';

export function openMatch(index = 2) {
  router.push({ pathname: '/match', params: { index } });
}

export function Fixture({ index = 2, wide = false }: { index?: number; wide?: boolean }) {
  const { home, away, score } = fixtures[index];
  function club(name: string) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View ${name}`}
        onPress={() => router.push({ pathname: '/team', params: { name } })}
        className="w-[90px] items-center gap-1 active:opacity-60"
      >
        <Image source={crests[name]} contentFit="contain" className="size-10" />
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          className="text-base font-medium leading-5 text-ink"
        >
          {name}
        </Text>
      </Pressable>
    );
  }
  return (
    <View
      className={`w-full flex-row items-center justify-between self-center ${wide ? 'px-6' : 'max-w-[252px]'}`}
    >
      {club(home)}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${home} versus ${away}, ${score}`}
        className="flex-1 items-center gap-2"
        onPress={() => openMatch(index)}
      >
        <Text numberOfLines={1} adjustsFontSizeToFit className="text-base font-semibold text-ink">
          {score}
        </Text>
        <Text className="text-sm font-medium text-muted">7 August</Text>
      </Pressable>
      {club(away)}
    </View>
  );
}

export function MatchSummary({ index = 2 }: { index?: number }) {
  return (
    <View className="h-[142px] justify-center gap-4 rounded-panel bg-white">
      <Fixture index={index} />
      <Text className="text-center text-xs text-muted">January 15, 2023, 10:30 AM</Text>
    </View>
  );
}
