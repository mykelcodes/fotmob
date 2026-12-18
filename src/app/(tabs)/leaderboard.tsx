import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { CompetitionFilters } from '@/components/competition';
import { Dashboard } from '@/components/dashboard';
import { Image, Sheet } from '@/components/ui';
import { crests } from '@/data/football';
import { useSession } from '@/data/session';

function Standings() {
  const { session } = useSession();
  const [week, setWeek] = useState(3);
  const [picking, setPicking] = useState(false);
  return (
    <View className="gap-4">
      <View className="flex-row items-center justify-between pr-3">
        <Pressable
          accessibilityRole="button"
          onPress={() => setPicking(true)}
          className="h-10 flex-row items-center gap-1 rounded-lg bg-ink/10 px-2.5"
        >
          <Text className="text-base font-medium text-ink">Week {week}</Text>
          <Image source={require('@/assets/icons/dropdown.svg')} className="size-6" />
        </Pressable>
        <Text className="text-base font-medium text-ink">Points</Text>
      </View>
      <View className="gap-2">
        {[52, 50, 48, 47, 45].map((points, i) => (
          <Pressable
            key={points}
            onPress={() => router.push(i === 0 ? '/account' : '/team?name=Bayern')}
            className="h-14 flex-row items-center gap-2 rounded-card bg-surface px-gutter active:opacity-70"
          >
            <Text className="w-[18px] text-xs font-semibold text-ink">{i + 1}</Text>
            <Image source={crests.Bayern} className="size-10" />
            <View className="flex-1">
              <Text className="text-base font-medium leading-5 text-ink" numberOfLines={1}>
                {i === 0 ? session.team : 'NetNinjas'}
              </Text>
              <Text className="text-xs font-medium text-muted">{i === 0 ? 'You' : 'Crisrock'}</Text>
            </View>
            <Text className="w-11 text-center text-xs font-semibold text-ink">{points}</Text>
          </Pressable>
        ))}
      </View>
      {picking && (
        <Sheet handle onClose={() => setPicking(false)}>
          {[1, 2, 3].map((i) => (
            <Pressable
              key={i}
              onPress={() => {
                setWeek(i);
                setPicking(false);
              }}
              className="px-6 py-4"
            >
              <Text
                className={
                  i === week ? 'text-base font-semibold text-primary' : 'text-base text-ink'
                }
              >
                Week {i}
              </Text>
            </Pressable>
          ))}
        </Sheet>
      )}
    </View>
  );
}

export default function Leaderboard() {
  return (
    <Dashboard>
      <CompetitionFilters />
      <View className="gap-4">
        <Standings />
        <Standings />
      </View>
    </Dashboard>
  );
}
