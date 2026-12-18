import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { competitions } from '@/data/football';
import { Image, Options, Sheet } from './ui';

const scores = [
  ['González', 'Goalkeeper', '6.5', 41, 'bg-[#3ef0e5]'],
  ['Garofani', 'Defender', '—', 29, 'bg-[#3eb0f0]'],
  ['Júnior', 'Midfielder', '6.5', 29, 'bg-[#3ef065]'],
  ['Goes', 'Striker', '6.5', 41, 'bg-[#f0933e]'],
  ['Luis', 'Captain', '6.5', 29, 'bg-[#ff7272]'],
] as const;

function Rating() {
  return (
    <View className="flex-row items-center gap-1 rounded-full bg-ink px-1.5 py-[5px]">
      <Text className="text-xs font-medium text-white">8.8</Text>
      <Image source={require('@/assets/icons/rating.svg')} className="size-3" />
    </View>
  );
}

export function PlayerProfile({
  name,
  close,
  photo,
}: {
  name: string;
  close: () => void;
  photo?: number;
}) {
  return (
    <Sheet handle onClose={close}>
      <ScrollView contentContainerClassName="gap-5 px-gutter">
        <View className="h-56 items-center gap-3 rounded-[20px] bg-surface pt-6">
          <View>
            <Image
              source={photo ?? require('@/assets/players/alvarez.png')}
              className="size-16 rounded-full"
            />
            <Image
              source={require('@/assets/icons/argentina.png')}
              className="absolute bottom-0 right-0 size-[15px] rounded-full"
            />
          </View>
          <Text className="text-base font-medium text-ink">{name}</Text>
          <View className="w-full flex-row">
            {[
              ['Position', 'CF'],
              ['Team', 'Manchester City'],
              ['Age', '23'],
            ].map(([label, value]) => (
              <View
                key={label}
                className={
                  label === 'Team' ? 'w-[42%] items-center gap-2' : 'flex-1 items-center gap-2'
                }
              >
                <Text className="text-xs font-medium text-muted">{label}</Text>
                <Text
                  className="text-base font-semibold text-ink"
                  numberOfLines={1}
                  adjustsFontSizeToFit
                >
                  {value}
                </Text>
              </View>
            ))}
          </View>
        </View>
        <View className="gap-3 px-6">
          <Text className="text-xl font-medium text-ink">Top stats</Text>
          {[
            ['FBS Average', ''],
            ['Score Average', '74'],
            ['Cost', '20'],
            ['Goals', '2'],
            ['Assists', '0'],
          ].map(([label, value]) => (
            <View key={label} className="flex-row items-center justify-between">
              <Text className="text-sm text-ink">{label}</Text>
              {value ? (
                <Text className="text-base font-semibold text-ink">{value}</Text>
              ) : (
                <Rating />
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </Sheet>
  );
}

export function Scores({ onPlayer }: { onPlayer: (name: string) => void }) {
  const [period, setPeriod] = useState(0);
  return (
    <View className="gap-6">
      <Pressable
        onPress={() => onPlayer('Julián Álvarez')}
        className="h-[84px] flex-row items-center gap-7 rounded-[20px] bg-surface pl-6 pr-4"
      >
        <Image source={require('@/assets/players/alvarez.png')} className="size-10 rounded-full" />
        <View className="flex-1 gap-1">
          <Text className="text-base font-medium text-ink">Julián Álvarez</Text>
          <Text className="text-sm font-medium text-muted">Top Player</Text>
        </View>
        <Rating />
      </Pressable>
      <Options items={competitions} index={period} onSelect={setPeriod} />
      <View className="gap-2">
        <View className="mb-2 flex-row items-center px-gutter">
          <Text className="flex-1 text-sm font-semibold text-ink">Player</Text>
          {['Score', 'Team', 'Cost'].map((label) => (
            <Text key={label} className="w-[16%] text-center text-sm font-semibold text-ink">
              {label}
            </Text>
          ))}
          <View className="w-[30px]" />
        </View>
        {scores.map(([name, role, score, cost, color]) => (
          <Pressable
            key={name}
            onPress={() => onPlayer(name)}
            className="h-14 flex-row items-center rounded-card bg-surface px-gutter"
          >
            <Image source={require('@/assets/players/scorer.png')} className="mr-2 size-9" />
            <View className="flex-1">
              <Text className="text-base font-medium leading-5 text-ink">{name}</Text>
              <Text className="text-xs font-medium text-muted">{role}</Text>
            </View>
            {[score, 'JUV', cost].map((value) => (
              <Text key={value} className="w-[16%] text-center text-xs font-semibold text-ink">
                {value}
              </Text>
            ))}
            <Text
              className={`size-[30px] rounded-full text-center text-xs font-semibold leading-[30px] text-ink ${color}`}
            >
              {role[0]}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
