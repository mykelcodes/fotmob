import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { Events } from '@/components/events';
import { MatchSummary } from '@/components/fixture';
import { Lineup } from '@/components/lineup';
import { PlayerProfile, Scores } from '@/components/scores';
import { Statistics } from '@/components/statistics';
import { Button, Options, PageHeader } from '@/components/ui';
import { fixtures } from '@/data/football';

export default function Match() {
  const { index } = useLocalSearchParams<{ index?: string }>();
  const [tab, setTab] = useState(0);
  const [player, setPlayer] = useState('');
  return (
    <ScrollView
      className="flex-1 bg-ink"
      contentContainerClassName="grow"
      showsVerticalScrollIndicator={false}
    >
      <PageHeader title="League Name" dark wideGap />
      <View className="mb-[19px] mt-[33px] px-gutter">
        <MatchSummary index={fixtures[Number(index)] ? Number(index) : 2} />
      </View>
      <View className="flex-1 gap-[23px] rounded-t-panel bg-white px-gutter pb-safe-offset-6 pt-6">
        <Options
          plain
          items={['Top stats', 'Events', 'Lineup', 'Score']}
          index={tab}
          onSelect={setTab}
        />
        {tab === 0 && (
          <View className="rounded-[20px] bg-surface p-6 pb-8">
            <Statistics />
          </View>
        )}
        {tab === 1 && <Events />}
        {tab === 2 && <Lineup onPlayer={setPlayer} />}
        {tab === 3 && <Scores onPlayer={setPlayer} />}
        <Button tone="green" onPress={() => router.navigate('/leaderboard')}>
          View the leaderboard
        </Button>
      </View>
      {!!player && <PlayerProfile name={player} close={() => setPlayer('')} />}
    </ScrollView>
  );
}
