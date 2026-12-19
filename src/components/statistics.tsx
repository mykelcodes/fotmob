import { Text, View } from 'react-native';

const statistics = [
  ['Total shots', '17', '14', 'home'],
  ['Big chances', '3', '5', 'away'],
  ['Big chances missed', '2', '1', 'away'],
  ['Accurate passes', '138 (60%)', '273 (74%)', 'away'],
  ['Fouls committed', '10', '13', 'home'],
  ['Offsides', '2', '6', 'home'],
];

export function Statistics() {
  return (
    <View className="gap-4">
      <View className="mb-2 flex-row gap-1 overflow-hidden rounded-full">
        <View className="h-9 w-[62%] justify-center bg-primary px-4">
          <Text className="text-xs font-semibold text-white">60%</Text>
        </View>
        <View className="flex-1 items-end justify-center bg-loss px-4">
          <Text className="text-xs font-semibold text-white">40%</Text>
        </View>
      </View>
      {statistics.map(([name, home, away, winner]) => (
        <View key={name} className="min-h-7 flex-row items-center justify-between">
          <View className="w-[28%] items-start">
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              className={`rounded-full px-1 phone:px-2.5 py-1 text-[11px] phone:text-xs font-semibold ${winner === 'home' ? 'bg-primary text-white' : 'text-ink'}`}
            >
              {home}
            </Text>
          </View>
          <Text className="flex-1 text-center text-[13px] phone:text-sm font-medium text-ink">
            {name}
          </Text>
          <View className="w-[28%] items-end">
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              className={`rounded-full px-1 phone:px-2.5 py-1 text-[11px] phone:text-xs font-semibold ${winner === 'away' ? 'bg-loss text-white' : 'text-ink'}`}
            >
              {away}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}
