import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { Challenge } from '@/components/challenge';
import { shareMessage } from '@/components/share';
import { Button, Image, PageHeader } from '@/components/ui';
import { friends } from '@/data/football';
import { useSession } from '@/data/session';

export default function Friends() {
  const [friend, setFriend] = useState('');
  const { session } = useSession();
  function invite() {
    shareMessage(`Join ${session.name} on FotMob for a friendly match!`);
  }
  return (
    <View className="flex-1 bg-surface">
      <PageHeader
        title="My Friends"
        action={
          <Button tone="green" size="small" onPress={invite}>
            Invite New
          </Button>
        }
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="mt-6 gap-2 px-gutter pb-safe-offset-8"
      >
        {friends
          .filter((item) => !session.removed.includes(item.name))
          .map(({ name, photo }) => (
            <View
              key={name}
              className="flex-row items-center gap-1 rounded-4xl bg-white px-gutter py-4"
            >
              <Pressable
                className="flex-1 flex-row items-center gap-2 phone:gap-5"
                onPress={() =>
                  router.push({ pathname: '/team', params: { name: 'Ajax', friend: name } })
                }
              >
                <Image source={photo} className="size-12 phone:size-15 rounded-card" />
                <View className="flex-1 gap-1">
                  <Text
                    className="text-base phone:text-lg tracking-[-0.45px] font-medium leading-5.5 text-ink"
                    numberOfLines={1}
                    adjustsFontSizeToFit
                  >
                    {name}
                  </Text>
                  <View className="flex-row items-center opacity-60">
                    <Image source={require('@/assets/icons/trophy.svg')} className="-mr-1 size-8" />
                    <Text className="text-base font-medium text-ink">122</Text>
                  </View>
                </View>
              </Pressable>
              <Button size="small" className="w-18 phone:w-22.25" onPress={() => setFriend(name)}>
                Match
              </Button>
            </View>
          ))}
      </ScrollView>
      {!!friend && <Challenge friend={friend} close={() => setFriend('')} />}
    </View>
  );
}
