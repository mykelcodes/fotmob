import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { ClubPicker } from '@/components/players';
import { FormCard } from '@/components/settings';
import { Button, Field, FormPage, Image } from '@/components/ui';
import { crests } from '@/data/football';
import { useSession } from '@/data/session';

export default function ProfileEdit() {
  const { session, update } = useSession();
  const [badge, setBadge] = useState(session.badge);
  const [team, setTeam] = useState(session.team);
  const [phone, setPhone] = useState(session.phone);
  const [choosing, setChoosing] = useState(false);
  function save() {
    if (!team.trim()) return;
    update({ team: team.trim(), phone, badge });
    router.back();
  }
  return (
    <FormPage title="Profile Edit" save={save} error={!team.trim() ? 'Enter a team name.' : ''}>
      <View className="flex-row items-center gap-1 phone:gap-4 rounded-panel bg-white px-gutter py-4">
        {badge && (
          <Image source={badge} className="size-12 phone:size-[70px]" contentFit="contain" />
        )}
        <Button size="medium" tone="light" onPress={() => setChoosing(true)}>
          Change Photo
        </Button>
        {badge && (
          <Pressable onPress={() => setBadge(null)} className="ml-auto py-3">
            <Text className="text-base font-medium text-[#ff0000]">Remove</Text>
          </Pressable>
        )}
      </View>
      <FormCard title="Team Info">
        <Field label="Team Name" value={team} onChangeText={setTeam} />
        <Text className="mt-2 text-lg font-medium leading-5 text-ink">Contacts</Text>
        <Field
          label="Phone Number"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
      </FormCard>
      {choosing && (
        <ClubPicker pick={(club) => setBadge(crests[club])} close={() => setChoosing(false)} />
      )}
    </FormPage>
  );
}
