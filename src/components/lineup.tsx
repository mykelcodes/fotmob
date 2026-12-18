import { Pressable, Text, View } from 'react-native';

import { Image } from './ui';

const formation = [
  [
    'Bayındır',
    130,
    423,
    require('@/assets/players/keeper.png'),
    require('@/assets/icons/net-circle.svg'),
  ],
  [
    'González',
    236,
    373,
    require('@/assets/players/gonzalez.png'),
    require('@/assets/icons/lineup-yellow.svg'),
  ],
  [
    'Courtois',
    24,
    364,
    require('@/assets/players/lineup.png'),
    require('@/assets/icons/lineup-goal.svg'),
  ],
  ['Alaba', 70, 260, require('@/assets/players/lineup.png')],
  [
    'Piñeiro',
    180,
    275,
    require('@/assets/players/lineup.png'),
    require('@/assets/icons/lineup-red.svg'),
  ],
  [
    'Rudiger',
    189,
    172,
    require('@/assets/players/rudiger.png'),
    require('@/assets/icons/lineup-goal.svg'),
  ],
  ['Militão', 81, 141, require('@/assets/players/lineup.png'), require('@/assets/icons/red.svg')],
  ['Mendy', 130, 10, require('@/assets/players/lineup.png')],
  ['Carvajal', 24, 50, require('@/assets/players/lineup.png')],
  ['Fernández', 235, 55, require('@/assets/players/lineup.png')],
] as const;

export function Lineup({ onPlayer }: { onPlayer: (name: string) => void }) {
  return (
    <View className="aspect-[360/534] w-full overflow-hidden rounded-[20px] bg-surface">
      <Image
        source={require('@/assets/icons/field.svg')}
        className="absolute bottom-0 h-[71%] w-full"
        contentFit="fill"
      />
      <Image
        source={require('@/assets/icons/field.svg')}
        className="absolute top-0 h-[71%] w-full -scale-y-100"
        contentFit="fill"
      />
      {formation.map(([name, x, y, photo, event]) => (
        <Pressable
          key={name}
          onPress={() => onPlayer(name)}
          className="absolute aspect-square w-[27.78%] items-center justify-center gap-1 rounded-full bg-white active:opacity-70"
          style={{ left: `${(x / 360) * 100}%`, top: `${(y / 534) * 100}%` }}
        >
          <Image source={photo} className="aspect-square w-[42%]" />
          <View className="w-[90%]">
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              className="text-center text-sm font-medium leading-5 text-ink"
            >
              {name}
            </Text>
            <Text className="text-center text-xs text-ink/70">24 pts</Text>
          </View>
          {event && (
            <View
              className={`absolute top-0 size-6 items-center justify-center ${name === 'Courtois' || name === 'Rudiger' || name === 'Bayındır' ? 'left-0' : 'right-0'}`}
            >
              <Image source={event} className="absolute size-6" />
              {name === 'Bayındır' && (
                <Image source={require('@/assets/icons/net.svg')} className="size-3.5" />
              )}
            </View>
          )}
        </Pressable>
      ))}
    </View>
  );
}
