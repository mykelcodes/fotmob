import { useState } from 'react';
import { View } from 'react-native';

import { competitions } from '@/data/football';
import { Options } from './ui';

export function CompetitionFilters() {
  const [group, setGroup] = useState(0);
  const [period, setPeriod] = useState(1);
  return (
    <View className="mb-6 gap-[19px]">
      <Options
        plain
        index={group}
        onSelect={setGroup}
        items={['Public Matches', 'Friends Matches']}
      />
      <Options index={period} onSelect={setPeriod} items={competitions} />
    </View>
  );
}
