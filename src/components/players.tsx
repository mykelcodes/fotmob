import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { crests } from '@/data/football';
import { players, type Player } from '@/data/players';
import { useSession } from '@/data/session';
import { Image, Sheet } from './ui';

export function ClubPicker({ pick, close }: { pick: (club: string) => void; close: () => void }) {
  const [search, setSearch] = useState('');
  const clubs = Object.keys(crests).filter((club) =>
    club.toLowerCase().includes(search.trim().toLowerCase()),
  );
  return (
    <Sheet onClose={close} handle>
      <View className="mx-gutter mb-2 h-12 flex-row items-center gap-4 rounded-card border border-surface px-5">
        <Image source={require('@/assets/icons/search.svg')} className="size-6" />
        <TextInput
          accessibilityLabel="Search clubs"
          value={search}
          onChangeText={setSearch}
          placeholder="Enter the name of the football club"
          placeholderTextColor="#b0adaf"
          className="flex-1 text-base font-medium text-ink web:outline-none"
        />
      </View>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        className="max-h-[376px] mb-7"
        contentContainerClassName="gap-2 px-gutter"
      >
        {clubs.map((club) => (
          <Pressable
            key={club}
            onPress={() => {
              pick(club);
              close();
            }}
            className="h-14 flex-row items-center gap-4 rounded-card bg-surface px-5 active:opacity-60"
          >
            <Image source={crests[club]} contentFit="contain" className="size-[30px]" />
            <Text className="text-base font-medium text-ink">{club}</Text>
          </Pressable>
        ))}
        {!clubs.length && <Text className="p-5 text-center text-ink">No clubs found</Text>}
      </ScrollView>
    </Sheet>
  );
}

export function ViewMode({ grid, change }: { grid: boolean; change: (grid: boolean) => void }) {
  return (
    <View className="flex-row items-center gap-4">
      <Text className="flex-1 text-base font-medium text-ink">View Mode</Text>
      {[true, false].map((isGrid) => (
        <Pressable
          key={String(isGrid)}
          accessibilityRole="button"
          accessibilityState={{ selected: isGrid === grid }}
          accessibilityLabel={isGrid ? 'Grid view' : 'List view'}
          hitSlop={6}
          onPress={() => change(isGrid)}
          className={`size-8 items-center justify-center rounded-full ${isGrid === grid ? 'bg-ink' : 'bg-surface'}`}
        >
          <Image
            className="size-4"
            source={
              isGrid
                ? grid
                  ? require('@/assets/icons/grid-active.svg')
                  : require('@/assets/icons/grid.svg')
                : grid
                  ? require('@/assets/icons/list.svg')
                  : require('@/assets/icons/list-active.svg')
            }
          />
        </Pressable>
      ))}
    </View>
  );
}

function PlayerCard({ player, selected }: { player: Player; selected: boolean }) {
  const cutout = selected && player.selectedPhoto;
  return (
    <View className="aspect-square w-full items-center overflow-hidden rounded-panel bg-surface">
      <View className="h-[74.43%] w-[73.3%] overflow-hidden">
        <Image
          source={cutout || player.photo || player.avatar}
          contentFit={player.photo ? 'fill' : 'contain'}
          className={`absolute ${!cutout && player.crop ? player.crop : 'inset-0 size-full'}`}
        />
      </View>
      <Image
        className="absolute left-[5px] top-2 size-10"
        source={require('@/assets/clubs/madrid-large.png')}
      />
      <Text className="absolute left-2.5 top-[33%] size-[30px] rounded-full bg-white text-center text-xs font-semibold leading-[30px] text-ink">
        6.5
      </Text>
      <Text className="absolute right-2.5 top-[33%] size-[30px] rounded-full bg-ink text-center text-xs font-semibold leading-[30px] text-white">
        42
      </Text>
      {selected && (
        <Image
          source={require('@/assets/icons/check.svg')}
          className="absolute right-[13px] top-2.5 size-6"
        />
      )}
      <View className="absolute inset-x-[5px] bottom-[5px] h-[22.73%] items-center justify-center rounded-full bg-white">
        <Text numberOfLines={1} adjustsFontSizeToFit className="text-sm font-semibold text-ink">
          {player.name}
        </Text>
      </View>
    </View>
  );
}

export function Roster({
  grid,
  club = 'Real Madrid',
  favorites = false,
  draft = false,
}: {
  grid: boolean;
  club?: string;
  favorites?: boolean;
  draft?: boolean;
}) {
  const {
    session: { selected },
    update,
  } = useSession();
  function toggle(name: string) {
    update({
      selected: selected.includes(name)
        ? selected.filter((item) => item !== name)
        : [...selected, name],
    });
  }
  const cards = players.filter((player) => player.photo);
  const roster =
    !grid || draft ? players : selected.length || favorites ? cards : cards.slice(0, 3);
  if (club !== 'Real Madrid')
    return <Text className="p-5 text-center text-ink">No players available for {club}.</Text>;
  return (
    <View className={grid ? 'flex-row flex-wrap justify-between gap-y-2' : 'gap-2'}>
      {roster.map((player) => {
        const checked = selected.includes(player.name);
        return (
          <Pressable
            key={player.name}
            onPress={() => toggle(player.name)}
            accessibilityRole="checkbox"
            accessibilityLabel={player.name}
            accessibilityState={{ checked }}
            className={
              grid
                ? 'w-[48.89%] active:opacity-70'
                : 'h-14 flex-row items-center gap-2 rounded-card bg-surface px-gutter active:opacity-70'
            }
          >
            {grid ? (
              <PlayerCard player={player} selected={checked} />
            ) : (
              <>
                <Image
                  source={
                    !draft && player === players[0]
                      ? require('@/assets/players/ramos-list.png')
                      : player.avatar
                  }
                  className="size-9"
                />
                <Text
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  className="flex-1 text-base font-medium text-ink"
                >
                  {player.name}
                </Text>
                {['6.5', 'RM', '42'].map((value) => (
                  <Text key={value} className="w-[11%] text-center text-xs font-semibold text-ink">
                    {value}
                  </Text>
                ))}
                <Image
                  className="size-4"
                  source={
                    checked
                      ? require('@/assets/icons/check-small.svg')
                      : require('@/assets/icons/favorite.svg')
                  }
                />
              </>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

export function SelectedPlayers({ onPress }: { onPress: () => void }) {
  const {
    session: { selected },
  } = useSession();
  const picks = players.filter((player) => selected.includes(player.name));
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="h-[72px] flex-row items-center justify-between rounded-panel bg-primary px-6"
    >
      <View className="gap-1">
        <Text className="text-base font-semibold text-white">Selected players</Text>
        <Text className="text-sm font-medium text-white">for the team</Text>
      </View>
      <View className="flex-row">
        {picks.slice(-3).map((player) => (
          <Image
            key={player.name}
            className="-ml-4 size-12 rounded-full"
            source={player.preview || player.avatar}
          />
        ))}
      </View>
    </Pressable>
  );
}
