import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Dashboard } from '@/components/dashboard';
import { Setting } from '@/components/settings';
import { Image } from '@/components/ui';
import { useSession } from '@/data/session';

function AccountIcon({ type }: { type: 'location' | 'lock' | 'bell' }) {
  return (
    <View className="size-14 items-center justify-center">
      <Image source={require('@/assets/icons/circle.svg')} className="absolute size-14" />
      {type === 'location' ? (
        <>
          <Image source={require('@/assets/icons/pin.svg')} className="h-[18px] w-3.5" />
          <Image
            source={require('@/assets/icons/pin-center.svg')}
            className="absolute top-[23px] size-1.5"
          />
        </>
      ) : type === 'lock' ? (
        <Image source={require('@/assets/icons/lock.svg')} className="size-6" />
      ) : (
        <>
          <Image
            source={require('@/assets/icons/bell.svg')}
            className="absolute top-[19.5px] h-3.5 w-[15px]"
          />
          <Image
            source={require('@/assets/icons/bell-bottom.svg')}
            className="absolute top-9 h-[1.5px] w-[4.5px]"
          />
        </>
      )}
    </View>
  );
}

export default function Account() {
  const { session, update, reset } = useSession();
  return (
    <Dashboard gray>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Edit profile"
        onPress={() => router.push('/profile-edit')}
        className="mb-4 mt-0.5 flex-row items-center gap-4 rounded-[32px] bg-white px-6 py-4"
      >
        {session.badge && (
          <Image source={session.badge} className="size-[70px]" contentFit="contain" />
        )}
        <View className="flex-1 gap-2">
          <Text className="text-2xl font-medium text-ink" numberOfLines={1}>
            {session.team}
          </Text>
          <Text className="text-sm text-ink/50">256 matches were played</Text>
        </View>
        <Image source={require('@/assets/icons/edit.svg')} className="size-6" />
      </Pressable>
      <View className="gap-6 rounded-[32px] bg-white p-6">
        <Setting
          icon={<Image source={require('@/assets/icons/friends.svg')} className="size-14" />}
          title="My Friends"
          description="Challenge your friends to a duel"
          onPress={() => router.push('/friends')}
        />
        <Setting
          icon={<AccountIcon type="location" />}
          title="Location"
          description="Setting up the address and location"
          onPress={() => router.push('/location')}
        />
        <Setting
          icon={<AccountIcon type="lock" />}
          title="Security"
          description="Privacy and security"
          onPress={() => router.push('/security')}
        />
        <Setting
          icon={<AccountIcon type="bell" />}
          title="Notifications"
          description="Display notifications"
          value={session.notifications}
          onPress={() => update({ notifications: !session.notifications })}
        />
      </View>
      <Pressable
        className="mt-5 items-center py-2"
        onPress={() => {
          reset();
          router.replace('/auth');
        }}
      >
        <Text className="text-base text-[#ff0000]">Logout</Text>
      </Pressable>
    </Dashboard>
  );
}
