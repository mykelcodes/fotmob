import { Pressable, Text, View } from 'react-native';

import { CompetitionFilters } from '@/components/competition';
import { Dashboard, Ranking } from '@/components/dashboard';
import { Fixture, openMatch } from '@/components/fixture';
import { Image } from '@/components/ui';

export default function Games() {
  return (
    <Dashboard>
      <CompetitionFilters />
      <View className="gap-6">
        {[0, 1].map((group) => (
          <View key={group} className="gap-2">
            <View className="flex-row items-center justify-between pb-1">
              <View className="gap-2">
                <Text className="text-xl font-medium leading-[30px] text-ink">W1 D3</Text>
                <Text className="text-base text-muted">07 August 2023</Text>
              </View>
              <Ranking />
            </View>
            <Image
              source={require('@/assets/icons/match-separator.svg')}
              contentFit="fill"
              className="h-px w-full"
            />
            {[0, 1].map((i) => (
              <Pressable
                key={i}
                onPress={() => openMatch()}
                className="h-[104px] justify-center rounded-card bg-surface active:opacity-70"
              >
                <Fixture />
              </Pressable>
            ))}
          </View>
        ))}
      </View>
    </Dashboard>
  );
}
