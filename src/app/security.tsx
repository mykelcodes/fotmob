import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Setting } from '@/components/settings';
import { FormPage, Image } from '@/components/ui';
import { useSession } from '@/data/session';

const settings = [
  ['Face ID', 'Manage & track your accounts on the go.', require('@/assets/icons/face-id.svg')],
  [
    'Data storage',
    'The application saves field data for convenient repeat payment',
    require('@/assets/icons/storage.svg'),
  ],
  [
    'Collect statistics',
    'To improve the application, we collect anonymous statistics',
    require('@/assets/icons/statistics.svg'),
  ],
  [
    'Incognito',
    'Turn on incognito mode so that other players cannot see you',
    require('@/assets/icons/security.svg'),
  ],
] as const;

export default function Security() {
  const { session, update } = useSession();
  const [preferences, setPreferences] = useState(session.security);
  return (
    <FormPage
      title="Security"
      save={() => {
        update({ security: preferences });
        router.back();
      }}
    >
      <View className="gap-6 rounded-panel bg-white px-gutter pb-6 pt-8">
        {settings.map(([title, description, icon], i) => (
          <Setting
            key={title}
            title={title}
            description={description}
            icon={<Image source={icon} className="size-14" />}
            value={preferences[i]}
            onPress={() =>
              setPreferences(preferences.map((value, j) => (i === j ? !value : value)))
            }
          />
        ))}
      </View>
      <View className="mt-2 rounded-panel bg-white px-gutter pb-6 pt-8">
        <Setting
          title="Change password"
          description="Turn on incognito mode so that other players cannot see you"
          icon={<Image source={require('@/assets/icons/security.svg')} className="size-14" />}
          onPress={() => router.push('/change-password')}
        />
      </View>
    </FormPage>
  );
}
