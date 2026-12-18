import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { shareMessage } from '@/components/share';
import { Challenge } from '@/components/challenge';
import { Ranking } from '@/components/dashboard';
import { Fixture, MatchSummary, openMatch } from '@/components/fixture';
import { Roster } from '@/components/players';
import { PlayerProfile } from '@/components/scores';
import { Statistics } from '@/components/statistics';
import { Button, Image, Options, PageHeader, Sheet } from '@/components/ui';
import { crests } from '@/data/football';
import { useSession } from '@/data/session';

const totals = [
  ['Total Wins', '10'],
  ['Wins This Week', '2'],
  ['Overall Score', '250'],
  ['Score This Week', '90'],
];
const leaders = [
  ['Most picked player', 'Rodri', require('@/assets/players/rodri.png'), '8.35'],
  ['Top scorers', 'Erling Haaland', require('@/assets/players/haaland.png'), '7'],
  ['Top assists', 'Phil Foden', require('@/assets/players/foden.png'), '3'],
] as const;

function Totals() {
  return (
    <View className="flex-row flex-wrap justify-between gap-y-2">
      {totals.map(([title, number]) => (
        <View
          key={title}
          className="h-[92px] w-[48.8%] items-center justify-center gap-2 rounded-card bg-surface"
        >
          <Text className="text-xs font-medium text-muted">{title}</Text>
          <Text className="text-[28px] font-semibold leading-8 text-ink">{number}</Text>
        </View>
      ))}
    </View>
  );
}

export default function Team() {
  const { name = 'Bayern', friend } = useLocalSearchParams<{ name?: string; friend?: string }>();
  const [tab, setTab] = useState(0);
  const [modal, setModal] = useState<'challenge' | 'friend' | 'remove'>();
  const [player, setPlayer] = useState('');
  const { session, update } = useSession();
  const close = () => setModal(undefined);
  const background = friend ? 'rounded-panel bg-white' : 'rounded-[20px] bg-surface';
  return (
    <ScrollView
      className={friend ? 'flex-1 bg-surface' : 'flex-1 bg-ink'}
      showsVerticalScrollIndicator={false}
      contentContainerClassName="grow"
    >
      <PageHeader
        title="Team"
        dark={!friend}
        center={!friend}
        roundBack={!!friend}
        action={
          <Pressable
            onPress={() => shareMessage(`${name} on FotMob • 122 trophies`)}
            className="py-3"
          >
            <Text className={`text-base font-medium ${friend ? 'text-ink' : 'text-white'}`}>
              Share
            </Text>
          </Pressable>
        }
      />
      <View
        className={`flex-1 px-gutter pb-safe-offset-4 ${friend ? 'mt-6' : 'mt-[33px] rounded-t-panel bg-white'}`}
      >
        <View className={`items-center rounded-panel bg-white ${friend ? 'pb-8 pt-8' : 'pt-6'}`}>
          {friend && (
            <>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Friend information"
                onPress={() => setModal('friend')}
                className="absolute left-6 top-6 size-12 items-center justify-center"
              >
                <Image
                  source={require('@/assets/icons/profile-circle.svg')}
                  className="absolute size-12"
                />
                <Image source={require('@/assets/icons/friend-info.svg')} className="size-6" />
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Remove friend"
                onPress={() => setModal('remove')}
                className="absolute right-6 top-6 size-12 items-center justify-center"
              >
                <Image
                  source={require('@/assets/icons/profile-circle.svg')}
                  className="absolute size-12"
                />
                <Image source={require('@/assets/icons/remove-friend.svg')} className="size-6" />
              </Pressable>
            </>
          )}
          <Image source={crests[name]} contentFit="contain" className="size-20" />
          <Text
            className={`mb-2 mt-4 font-medium leading-8 text-ink ${friend ? 'text-2xl' : 'text-[28px]'}`}
          >
            {name}
          </Text>
          <Ranking />
          <Button
            tone="green"
            size="medium"
            className="mt-2 w-[150px]"
            onPress={() => (friend ? setModal('challenge') : router.push('/draft'))}
          >
            Play a match
          </Button>
        </View>
        <View className="mb-4 mt-6">
          <Options
            plain
            items={['Overview', 'Table', 'Squad', 'History']}
            index={tab}
            onSelect={setTab}
          />
        </View>
        <View className="gap-2">
          {tab === 0 && (
            <>
              {friend ? (
                <View className="rounded-panel bg-white p-gutter">
                  <Totals />
                </View>
              ) : (
                <Totals />
              )}
              <Pressable
                onPress={() => openMatch()}
                className={`items-center gap-2 pb-2 pt-6 ${background}`}
              >
                <Text className="text-xl font-medium text-ink">Recent match</Text>
                {friend ? (
                  <MatchSummary />
                ) : (
                  <View className="w-full items-center gap-5 py-5">
                    <Fixture />
                    <Text className="text-xs text-muted">January 15, 2023, 10:30 AM</Text>
                  </View>
                )}
              </Pressable>
              <View className={`gap-4 px-6 py-5 ${background}`}>
                <Text className="text-center text-xl font-medium text-ink">Top Match</Text>
                <Fixture />
                <Text className="text-center text-xs text-muted">Ball possession</Text>
                <Statistics />
              </View>
              {leaders.map(([title, name, photo, score]) => (
                <View key={title} className={`gap-6 px-5 py-4 ${background}`}>
                  <View className="flex-row items-center justify-between">
                    <Text className="text-xl font-medium text-ink">{title}</Text>
                    <Pressable onPress={() => setTab(2)} hitSlop={10}>
                      <Text className="text-base font-medium text-ink">All Players</Text>
                    </Pressable>
                  </View>
                  <Pressable
                    onPress={() => setPlayer(name)}
                    className="flex-row items-center gap-3"
                  >
                    <Image source={photo} className="size-8 rounded-full" />
                    <Text className="flex-1 text-base font-medium text-ink">{name}</Text>
                    <Text className="rounded-full bg-ink px-2 py-1 text-sm font-medium text-white">
                      {score}
                    </Text>
                  </Pressable>
                </View>
              ))}
            </>
          )}
          {tab === 1 && <Statistics />}
          {tab === 2 && <Roster grid={false} />}
          {tab === 3 && <MatchSummary />}
        </View>
      </View>
      {!!player && (
        <PlayerProfile
          photo={leaders.find(([, name]) => name === player)?.[2]}
          name={player}
          close={() => setPlayer('')}
        />
      )}
      {friend && modal === 'challenge' && <Challenge friend={friend} close={close} />}
      {friend && (modal === 'friend' || modal === 'remove') && (
        <Sheet handle onClose={close}>
          <View className="gap-4 px-6">
            <Text className="text-center text-xl font-medium text-ink">{friend}</Text>
            {modal === 'remove' ? (
              <Button
                onPress={() => {
                  update({ removed: [...session.removed, friend] });
                  router.back();
                }}
              >
                Remove friend
              </Button>
            ) : (
              <Button onPress={close}>Close</Button>
            )}
          </View>
        </Sheet>
      )}
    </ScrollView>
  );
}
