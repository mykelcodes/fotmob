import { Text, View } from 'react-native';

import { Image } from './ui';

const events = [
  [27, 'Ilija Spasojevic', 3, require('@/assets/icons/goal.svg'), true],
  [30, 'Junior Ngong Sam', 3, require('@/assets/icons/goal.svg'), false],
  [53, 'Mohammed Rashid', 3, require('@/assets/icons/away-goal.svg'), true],
  [76, 'Junior Ngong Sam', -2, require('@/assets/icons/red-card.svg'), false],
  [69, 'Muhammad Rahmat', 3, require('@/assets/icons/goal.svg'), true],
  [72, 'Ilija Spasojevic', 3, require('@/assets/icons/goal.svg'), true],
  [76, 'Mohammed Rashid', -1, require('@/assets/icons/yellow-card.svg'), false],
  [88, 'Abraham Placito', 3, require('@/assets/icons/goal.svg'), false],
] as const;

export function Events() {
  return (
    <View className="gap-[33px] rounded-[20px] bg-surface py-[17px] pl-6 pr-4">
      {events.map(([minute, player, points, icon, away]) => (
        <View
          key={player + minute}
          className={`items-center gap-2.5 ${away ? 'flex-row-reverse' : 'flex-row'}`}
        >
          <Text className="text-xs font-semibold text-ink">{minute}’</Text>
          <Image className="size-6" source={icon} />
          <Text className="text-sm font-semibold text-ink">
            {player}{' '}
            <Text className={points > 0 ? 'text-[#00d88a]' : 'text-[#ff0000]'}>
              {points > 0 ? '+' : ''}
              {points}
            </Text>
          </Text>
        </View>
      ))}
    </View>
  );
}
