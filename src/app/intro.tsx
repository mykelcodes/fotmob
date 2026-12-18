import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Image } from '@/components/ui';

const slides = [
  {
    title: 'Manage Team',
    image: require('@/assets/intro/manage.png'),
    indicator: require('@/assets/intro/manage-indicator.svg'),
    description:
      "Synergistically fabricate high standards in action items after interdependent bandwidth. Distinctively leverage other's revolutionary vortals",
  },
  {
    title: 'Train Players',
    image: require('@/assets/intro/train.png'),
    indicator: require('@/assets/intro/train-indicator.svg'),
    description:
      'Objectively monetize customized value for timely human capital. Holisticly syndicate visionary action items rather than global methodologies.',
  },
  {
    title: 'Win Matches',
    image: require('@/assets/intro/win.png'),
    indicator: require('@/assets/intro/win-indicator.svg'),
    description:
      'Objectively cultivate enterprise-wide platforms through standardized potentialities. Phosfluorescently extend installed base paradigms',
  },
];

export default function Intro() {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(0);
  const { bottom } = useSafeAreaInsets();
  const pager = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const slide = slides[index];
  function next() {
    const page = (index + 1) % slides.length;
    setIndex(page);
    pager.current?.scrollTo({ x: page * width });
  }

  return (
    <View className="flex-1 bg-ink" onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
      <StatusBar style="light" />
      <ScrollView
        ref={pager}
        horizontal
        pagingEnabled
        contentContainerClassName="h-full"
        showsHorizontalScrollIndicator={false}
        className="flex-1"
        onMomentumScrollEnd={(event) =>
          setIndex(
            Math.max(
              0,
              Math.min(
                slides.length - 1,
                Math.round(event.nativeEvent.contentOffset.x / Math.max(1, width)),
              ),
            ),
          )
        }
      >
        {slides.map((item) => (
          <Pressable
            key={item.title}
            accessibilityLabel="Next slide"
            onPress={next}
            className="h-full"
            style={{ width }}
          >
            <Image
              source={item.image}
              contentFit="cover"
              className="absolute top-0 bottom-[-68px] w-full"
            />
          </Pressable>
        ))}
      </ScrollView>
      <View className="-mt-8 max-h-[80%] rounded-t-[32px] bg-white">
        <ScrollView
          contentContainerClassName="items-center px-6 pt-8"
          contentContainerStyle={{ paddingBottom: Math.max(77, bottom + 24) }}
        >
          <Pressable
            onPress={next}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel={`Slide ${index + 1} of 3, next`}
          >
            <Image source={slide.indicator} className="h-2 w-[58px]" />
          </Pressable>
          <Text className="mt-8 text-center text-[32px] font-medium leading-[38px] text-ink">
            {slide.title}
          </Text>
          <Text className="mt-4 min-h-[54px] w-full max-w-[480px] text-center text-base leading-[18px] tracking-[-0.52px] web:text-[15.5px] text-ink/70">
            {slide.description}
          </Text>
          <View className="mt-[53px] w-full flex-row gap-4">
            <Button tone="light" className="flex-1" onPress={next}>
              How to play
            </Button>
            <Button tone="green" className="flex-1" onPress={() => router.push('/auth')}>
              Let’s start!
            </Button>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}
