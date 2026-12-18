import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { Roster, ViewMode } from '@/components/players';
import { Button, PageHeader } from '@/components/ui';
import { useSession } from '@/data/session';

export default function Draft() {
  const [grid, setGrid] = useState(false);
  const { session, update } = useSession();
  function submit() {
    update({ reward: true, selected: [] });
    router.dismissTo('/home');
  }
  return (
    <View className="flex-1 bg-ink">
      <PageHeader title="Real Madrid" dark />
      <View className="mt-14.5 flex-1 gap-2 rounded-t-panel bg-white px-gutter pb-safe-offset-3 pt-3">
        <ViewMode grid={grid} change={setGrid} />
        <ScrollView contentContainerClassName="pb-4">
          <Roster grid={grid} draft />
        </ScrollView>
        {session.selected.length > 0 && (
          <Button tone="green" onPress={submit}>
            Play a match
          </Button>
        )}
      </View>
    </View>
  );
}
