import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Dashboard } from '@/components/dashboard';
import { ClubPicker, Roster, SelectedPlayers, ViewMode } from '@/components/players';
import { Image, Options } from '@/components/ui';
import { competitions, crests } from '@/data/football';
import { useSession } from '@/data/session';

export default function Players() {
  const { session, update } = useSession();
  const [club, setClub] = useState('Real Madrid');
  const [picking, setPicking] = useState(false);
  const [favorites, setFavorites] = useState(false);
  const [grid, setGrid] = useState(true);
  return (
    <Dashboard
      overlay={
        session.selected.length > 0 && <SelectedPlayers onPress={() => router.push('/draft')} />
      }
    >
      <Options
        items={competitions}
        index={session.competition}
        onSelect={(competition) => update({ competition })}
      />
      <View className="mt-6 gap-4">
        <View className={favorites ? 'flex-row gap-4' : 'flex-row gap-2'}>
          <Pressable
            accessibilityRole="button"
            onPress={() => setPicking(true)}
            className="h-12 min-w-0 flex-1 flex-row items-center gap-1 phone:gap-3 rounded-card bg-surface px-2 phone:px-4"
          >
            <Image
              className="size-[30px]"
              source={
                club === 'Real Madrid' ? require('@/assets/clubs/madrid-large.png') : crests[club]
              }
              contentFit="contain"
            />
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              className="flex-1 text-xs phone:text-sm font-semibold text-ink"
            >
              {club}
            </Text>
            <Image className="h-1.5 w-2" source={require('@/assets/icons/caret.svg')} />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="My Favorites"
            accessibilityState={{ selected: favorites }}
            onPress={() => {
              setFavorites(!favorites);
              setGrid(true);
            }}
            className={
              favorites
                ? 'size-12 items-center justify-center rounded-card bg-primary'
                : 'h-12 min-w-0 flex-1 flex-row items-center justify-center gap-1 phone:gap-3 px-2 phone:px-4 rounded-card bg-surface'
            }
          >
            <Image
              className={favorites ? 'size-4' : 'size-6'}
              source={
                favorites
                  ? require('@/assets/icons/favorite-active.svg')
                  : require('@/assets/icons/favorites.svg')
              }
            />
            {!favorites && <Text className="text-sm font-semibold text-ink">My Favorites</Text>}
          </Pressable>
        </View>
        {favorites && <ViewMode grid={grid} change={setGrid} />}
        <Roster grid={grid} club={club} favorites={favorites} />
      </View>
      {picking && <ClubPicker close={() => setPicking(false)} pick={setClub} />}
    </Dashboard>
  );
}
