import { type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Image } from './ui';

export function Setting({
  icon,
  title,
  description,
  value,
  onPress,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  value?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole={value === undefined ? 'button' : 'switch'}
      accessibilityLabel={title}
      accessibilityState={value === undefined ? undefined : { checked: value }}
      onPress={onPress}
      className="flex-row items-center gap-4 active:opacity-75"
    >
      {icon}
      <View className="flex-1 gap-1">
        <Text className="text-lg font-medium leading-[22px] text-ink">{title}</Text>
        <Text className="text-sm tracking-[-0.42px] leading-5 text-muted">{description}</Text>
      </View>
      {value === undefined ? (
        <Image source={require('@/assets/icons/next.svg')} className="size-6" />
      ) : (
        <Image
          source={
            value
              ? require('@/assets/icons/toggle-on.svg')
              : title === 'Notifications'
                ? require('@/assets/icons/notifications-off.svg')
                : require('@/assets/icons/toggle-off.svg')
          }
          className="h-[30px] w-12"
        />
      )}
    </Pressable>
  );
}

export function FormCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View className="gap-4 rounded-panel bg-white px-gutter py-6">
      <Text className="text-lg font-medium leading-5 text-ink">{title}</Text>
      {children}
    </View>
  );
}
