import { router } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';

import { Dashboard } from '@/components/dashboard';
import { Fixture, openMatch } from '@/components/fixture';
import { Image, Button, Sheet } from '@/components/ui';
import { competitions, fixtures, friends } from '@/data/football';
import { useSession } from '@/data/session';

function Entry({ price }: { price: number }) {
  return (
    <View className="flex-row items-center">
      <Image source={require('@/assets/icons/entry-fee.svg')} className="size-[22px]" />
      <Text className="text-sm font-semibold text-white">{price}</Text>
    </View>
  );
}

function FixturesCard({ index, join }: { index: number; join: () => void }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <View className="overflow-hidden rounded-panel bg-surface pt-5">
      <View className="mb-1.5 flex-row items-center justify-between px-5">
        <View className="flex-1 gap-2">
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            className="text-xl font-medium leading-[30px] text-ink"
          >
            {competitions[index]}
          </Text>
          <Text className="text-base leading-5 text-muted">
            {index === 0 ? '07 August' : 'August 2023 - W1'}
          </Text>
        </View>
        <Button onPress={join} size="medium" className="w-28">
          <Text className="text-base font-semibold text-white">Join</Text>
          <Entry price={index === 0 ? 1 : 3} />
        </Button>
      </View>
      {fixtures.slice(0, expanded ? fixtures.length : 3).map(({ home }, i) => (
        <Pressable
          key={home}
          onPress={() => openMatch(i)}
          className="h-[88px] justify-center active:bg-black/5"
        >
          <Fixture index={i} wide />
          <Image
            source={require('@/assets/icons/separator.svg')}
            className="absolute bottom-0 h-px w-full"
            contentFit="fill"
          />
        </Pressable>
      ))}
      <Pressable
        accessibilityRole="button"
        onPress={() => setExpanded(!expanded)}
        className="h-12 items-center pt-1.5"
      >
        <Text className="text-base font-medium text-ink">
          {expanded ? 'Show Less' : 'Show More'}
        </Text>
      </Pressable>
    </View>
  );
}

function Reward({ collect }: { collect: () => void }) {
  return (
    <Modal transparent animationType="fade" onRequestClose={collect}>
      <View className="flex-1 justify-center bg-muted/80 px-gutter">
        <View className="h-[285px] w-full max-w-[480px] items-center self-center rounded-card bg-white shadow-lg">
          <View className="-mt-[41px] size-[88px] rounded-full bg-white">
            <Image source={require('@/assets/icons/reward.svg')} className="size-[88px]" />
          </View>
          <Text className="mt-5 text-[32px] font-medium leading-[38px] text-ink">You won $3</Text>
          <Text className="mt-4 text-base text-ink/70">You earned 15 energies!</Text>
          <Button className="mt-5 w-[158px]" onPress={collect}>
            Collect
          </Button>
        </View>
        <View pointerEvents="none" className="absolute inset-0 overflow-hidden">
          <Image
            source={require('@/assets/icons/confetti.png')}
            className="absolute -left-[147.95%] top-[0.78%] h-full w-[395.9%]"
            contentFit="fill"
          />
        </View>
      </View>
    </Modal>
  );
}

export default function Home() {
  const { session, update } = useSession();
  const [joining, setJoining] = useState(false);
  const friend = friends.find((item) => item.name === session.invite);
  const daily = session.competition === 0;
  function draft() {
    setJoining(false);
    update({ invite: '' });
    router.push('/draft');
  }
  return (
    <Dashboard
      overlay={
        friend && (
          <View className="gap-4 rounded-card bg-white px-5 py-5 shadow-lg">
            <View className="flex-row items-center gap-4">
              <Image source={friend.photo} className="size-[50px] rounded-card" />
              <View>
                <Text className="text-lg font-semibold text-ink">{friend.name}</Text>
                <Text className="text-base leading-5 text-ink">Challenges to a match</Text>
              </View>
            </View>
            <View className="flex-row gap-2">
              <Button tone="light" className="flex-1" onPress={() => update({ invite: '' })}>
                Reject
              </Button>
              <Button tone="green" className="flex-1" onPress={draft}>
                <Text className="text-base font-semibold text-white">Accept</Text>
                <Entry price={daily ? 1 : 3} />
              </Button>
            </View>
          </View>
        )
      }
    >
      <View className="gap-[22px]">
        {competitions.map((item, i) => (
          <FixturesCard
            key={item}
            index={i}
            join={() => {
              update({ competition: i });
              setJoining(true);
            }}
          />
        ))}
      </View>
      {joining && (
        <Sheet onClose={() => setJoining(false)}>
          <View className="items-center px-6 pt-8">
            <Image source={require('@/assets/icons/football.svg')} className="size-10" />
            <Text className="mt-8 text-[32px] font-medium leading-[38px] text-ink">
              {competitions[session.competition]}
            </Text>
            <Text className="mt-2 text-base leading-[18px] text-ink/70">
              {daily ? '07 August' : 'August 2023 - W1'}
            </Text>
            <View className="mt-6 w-full flex-row gap-4">
              <Button className="flex-1" tone="light" onPress={draft}>
                Public game
              </Button>
              <Button
                className="flex-1"
                tone="light"
                onPress={() => {
                  setJoining(false);
                  router.push('/friends');
                }}
              >
                Friend
              </Button>
            </View>
          </View>
        </Sheet>
      )}
      {session.reward && (
        <Reward collect={() => update({ reward: false, balance: session.balance + 3 })} />
      )}
    </Dashboard>
  );
}
