import { Image as NativeImage, Text, View } from 'react-native';

import { Image } from './ui';

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <View className="items-center gap-2.5">
      <Image
        source={
          light ? require('@/assets/intro/logo-white.svg') : require('@/assets/icons/logo.svg')
        }
        className="h-8.25 w-49.5"
        contentFit="contain"
      />
      <Text
        className={`text-[10.5px] uppercase leading-6 tracking-[0.32px] ${light ? 'text-white' : 'text-ink'}`}
      >
        Changing how the world follows football
      </Text>
    </View>
  );
}

export function Noise({ strong = false }: { strong?: boolean }) {
  return (
    <NativeImage
      pointerEvents="none"
      source={require('@/assets/intro/noise.png')}
      resizeMode="repeat"
      className={`absolute inset-0 size-full ${strong ? 'opacity-10' : 'opacity-[0.03]'}`}
    />
  );
}
