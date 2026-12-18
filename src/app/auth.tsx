import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';

import { Brand } from '@/components/brand';
import { Button, Field, Image, Options } from '@/components/ui';
import { useSession } from '@/data/session';

const providers = [
  ['Facebook', require('@/assets/icons/facebook.svg')],
  ['Google', require('@/assets/icons/google.svg')],
  ['Apple', require('@/assets/icons/apple.svg')],
] as const;

export default function Auth() {
  const { session, update } = useSession();
  const [tab, setTab] = useState(0);
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('mikemini45@gmail.com');
  const [name, setName] = useState(session.name);
  const [password, setPassword] = useState('');
  const title = tab === 0 ? 'Sign In' : 'Sign Up';

  function enter() {
    update({ name: (tab === 0 ? firstName : name).trim() || session.name });
    router.replace('/home');
  }
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-white"
    >
      <StatusBar style="dark" />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerClassName="grow px-gutter pb-12 pt-[130px]"
      >
        <Brand />
        <View className="mt-[66px] gap-8">
          <Options items={['Sign In', 'Sign Up']} index={tab} onSelect={setTab} />
          <View className="gap-3">
            {tab === 0 ? (
              <Field label="First name" value={firstName} onChangeText={setFirstName} />
            ) : (
              <Field
                label="Email"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
                icon={require('@/assets/icons/email.svg')}
              />
            )}
            <Field label="Password" secureTextEntry value={password} onChangeText={setPassword} />
            {tab === 1 && (
              <Field
                label="Full Name"
                value={name}
                onChangeText={setName}
                icon={require('@/assets/icons/user.svg')}
              />
            )}
          </View>
        </View>
        <Button className={tab === 0 ? 'mt-6' : 'mt-8'} onPress={enter}>
          {title}
        </Button>
        <View className="grow justify-end gap-6 pt-10">
          <View className="flex-row items-center justify-center gap-3">
            <Image source={require('@/assets/icons/divider-left.svg')} className="h-px w-[90px]" />
            <Text className="text-sm text-muted">or connect with</Text>
            <Image source={require('@/assets/icons/divider-right.svg')} className="h-px w-[90px]" />
          </View>
          <View className="flex-row justify-center gap-[35px]">
            {providers.map(([label, image]) => (
              <Pressable
                accessibilityLabel={`Continue with ${label}`}
                accessibilityRole="button"
                onPress={enter}
                key={label}
                className="active:opacity-60"
              >
                <Image source={image} className="size-12" />
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
