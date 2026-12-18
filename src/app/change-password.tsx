import { router } from 'expo-router';
import { useState } from 'react';

import { FormCard } from '@/components/settings';
import { FormPage, Field } from '@/components/ui';

export default function ChangePassword() {
  const [current, setCurrent] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');
  function save() {
    if (!current || !password) return setError('Enter your old and new passwords.');
    if (password !== confirmation) return setError('The new passwords do not match.');
    router.back();
  }
  return (
    <FormPage title="Change password" save={save} error={error}>
      <FormCard title="Security Information">
        <Field label="Old Password" secureTextEntry value={current} onChangeText={setCurrent} />
        <Field label="New Password" secureTextEntry value={password} onChangeText={setPassword} />
        <Field
          label="Confirm New password"
          secureTextEntry
          value={confirmation}
          onChangeText={setConfirmation}
        />
      </FormCard>
    </FormPage>
  );
}
