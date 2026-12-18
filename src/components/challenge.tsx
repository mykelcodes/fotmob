import { router } from 'expo-router';
import { Text, View } from 'react-native';

import { competitions } from '@/data/football';
import { useSession } from '@/data/session';
import { Image, Button, Sheet } from './ui';

export function Challenge({ friend, close }: { friend: string; close: () => void }) {
  const { update } = useSession();
  function challenge(index: number) {
    update({ invite: friend, competition: index });
    close();
    router.dismissTo('/home');
  }
  return (
    <Sheet onClose={close}>
      <View className="items-center px-6 pt-8">
        <Image source={require('@/assets/icons/friendly.svg')} className="size-10" />
        <Text className="mt-8 text-center text-[32px] font-medium leading-[38px] text-ink">
          Friendly match
        </Text>
        <Text className="mt-2 text-center text-base web:text-[15.5px] leading-[18px] tracking-[-0.5px] text-ink/70">
          You challenge a player to a match, select the type of match, and wait for the player to
          respond
        </Text>
        <View className="mt-6 w-full flex-row gap-4">
          {competitions.map((name, i) => (
            <Button key={name} className="flex-1" tone="light" onPress={() => challenge(i)}>
              <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                className="text-[13px] tracking-[-0.4px] phone:text-base font-semibold text-ink"
              >
                {name}
              </Text>
              <Text className="absolute -bottom-2.5 rounded-full bg-primary px-3 text-sm font-semibold text-white">
                $ {i === 0 ? 1 : 3}
              </Text>
            </Button>
          ))}
        </View>
      </View>
    </Sheet>
  );
}
