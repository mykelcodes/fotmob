import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { FormCard } from '@/components/settings';
import { FormPage, Image, Sheet } from '@/components/ui';
import { useSession } from '@/data/session';

const fields = ['City', 'State', 'Country'];
const locations = [
  ['London', 'England', 'United Kingdom'],
  ['Manchester', 'England', 'United Kingdom'],
  ['Madrid', 'Community of Madrid', 'Spain'],
  ['Barcelona', 'Catalonia', 'Spain'],
  ['Munich', 'Bavaria', 'Germany'],
  ['Amsterdam', 'North Holland', 'Netherlands'],
  ['New York', 'New York', 'United States'],
];

export default function Location() {
  const { session, update } = useSession();
  const [address, setAddress] = useState(session.address);
  const [active, setActive] = useState<number | null>(null);
  function choose(field: number, value: string) {
    const match = locations.find((location) => location[field] === value)!;
    setAddress(
      address.map((part, i) =>
        i >= field
          ? match[i]
          : locations.some((location) => location[i] === part && location[field] === value)
            ? part
            : '',
      ),
    );
    setActive(null);
  }
  return (
    <FormPage
      title="Location"
      save={() => {
        update({ address });
        router.back();
      }}
    >
      <FormCard title="Address Information">
        {fields.map((name, i) => (
          <Pressable
            key={name}
            onPress={() => setActive(i)}
            className="h-[60px] flex-row items-center justify-between rounded-card bg-surface px-4"
          >
            <View>
              <Text className="text-sm text-ink/45">{name}</Text>
              <Text className="text-base leading-5 text-ink">
                {address[i] || 'Select ' + name.toLowerCase()}
              </Text>
            </View>
            <Image source={require('@/assets/icons/select.svg')} className="size-6" />
          </Pressable>
        ))}
      </FormCard>
      {active !== null && (
        <Sheet handle onClose={() => setActive(null)}>
          {Array.from(new Set(locations.map((item) => item[active]))).map((value) => (
            <Pressable key={value} className="px-6 py-3" onPress={() => choose(active, value)}>
              <Text className="text-base text-ink">{value}</Text>
            </Pressable>
          ))}
        </Sheet>
      )}
    </FormPage>
  );
}
