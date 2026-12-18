import { usePathname } from 'expo-router';
import { Tabs, TabSlot, TabList, TabTrigger } from 'expo-router/ui';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, Pressable } from 'react-native';

import { Image } from '@/components/ui';

const tabs = [
  [
    'Players',
    '/players',
    require('@/assets/icons/shirt.svg'),
    require('@/assets/icons/shirt-active.svg'),
  ],
  ['Games', '/games', require('@/assets/icons/pitch.svg'), null],
  ['Home', '/home', require('@/assets/icons/home.svg'), require('@/assets/icons/home-active.svg')],
  [
    'Leaderboard',
    '/leaderboard',
    require('@/assets/icons/leaderboard.svg'),
    require('@/assets/icons/leaderboard-active.svg'),
  ],
  [
    'Account',
    '/account',
    require('@/assets/icons/account.svg'),
    require('@/assets/icons/account-active.svg'),
  ],
] as const;

export default function TabLayout() {
  const path = usePathname();
  const { bottom } = useSafeAreaInsets();
  return (
    <Tabs options={{ backBehavior: 'history' }}>
      <StatusBar style="dark" />
      <TabSlot style={{ flex: 1 }} />
      <TabList asChild>
        <View
          className="absolute bottom-0 z-10 w-full flex-row rounded-t-panel bg-white"
          style={{ paddingBottom: Math.max(bottom, 42) }}
        >
          {tabs.map(([name, href, icon, active]) => (
            <TabTrigger
              name={name}
              key={name}
              href={href}
              accessibilityLabel={name}
              accessibilityRole="tab"
              accessibilityState={{ selected: path === href }}
              asChild
            >
              <Pressable className="h-14 flex-1 items-center justify-center">
                <View className="flex-1 items-center">
                  <Image className="size-6" source={path === href && active ? active : icon} />
                  {!active && path === href && (
                    <View className="absolute -bottom-2 h-1 w-4 rounded-full bg-primary" />
                  )}
                </View>
              </Pressable>
            </TabTrigger>
          ))}
        </View>
      </TabList>
    </Tabs>
  );
}
