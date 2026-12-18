import { Image as ExpoImage } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { type ReactNode, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tv, type VariantProps } from 'tailwind-variants/lite';
import { withUniwind } from 'uniwind';

export const Image = withUniwind(ExpoImage);

const button = tv({
  base: 'flex-row items-center justify-center gap-2 rounded-full px-2 phone:px-4 active:opacity-70',
  variants: {
    tone: { dark: 'bg-ink', light: 'bg-surface', green: 'bg-primary' },
    size: { small: 'h-10', medium: 'h-11', large: 'h-14' },
  },
  defaultVariants: { tone: 'dark', size: 'large' },
});

export function Button({
  children,
  onPress,
  tone,
  size,
  className,
}: VariantProps<typeof button> & {
  children: ReactNode;
  onPress: () => void;
  className?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className={button({ tone, size, className })}
    >
      {typeof children === 'string' ? (
        <Text
          className={
            tone === 'light'
              ? 'text-base font-semibold text-ink'
              : 'text-base font-semibold text-white'
          }
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

export function Options({
  items,
  index,
  onSelect,
  plain = false,
}: {
  items: string[];
  index: number;
  onSelect: (index: number) => void;
  plain?: boolean;
}) {
  return (
    <View
      className={
        plain
          ? 'flex-row items-center justify-around'
          : 'h-16 flex-row rounded-card bg-surface p-[9px]'
      }
    >
      {items.map((label, i) => (
        <Pressable
          key={label}
          accessibilityRole="tab"
          accessibilityState={{ selected: i === index }}
          onPress={() => onSelect(i)}
          hitSlop={plain ? 6 : 0}
          className={
            plain
              ? 'min-h-8 justify-center active:opacity-60'
              : i === index
                ? 'flex-1 items-center justify-center rounded-lg bg-white shadow-sm'
                : 'flex-1 items-center justify-center'
          }
        >
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            className={
              plain
                ? i === index
                  ? 'text-[17px] phone:text-xl font-medium text-ink'
                  : 'text-[16px] phone:text-[18px] font-medium text-muted'
                : i === index
                  ? 'text-base font-semibold text-ink'
                  : 'text-base font-semibold text-ink/60'
            }
          >
            {label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

export function Field({
  label,
  icon,
  secureTextEntry,
  ...props
}: TextInputProps & { label: string; icon?: number }) {
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState(false);
  const raised = focused || !!props.value || secureTextEntry;
  return (
    <View className="h-[60px] flex-row items-center gap-2 rounded-card bg-surface px-4">
      <View className="flex-1">
        {raised && <Text className="text-sm leading-[18px] text-ink/45">{label}</Text>}
        <TextInput
          autoComplete="off"
          {...props}
          accessibilityLabel={label}
          secureTextEntry={secureTextEntry && !visible}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={
            secureTextEntry && !focused && !visible ? '••••••••••••••••' : raised ? '' : label
          }
          placeholderTextColor={secureTextEntry ? '#12060d' : '#12060d73'}
          className="p-0 text-base leading-[22px] text-ink web:outline-none"
        />
      </View>
      {secureTextEntry ? (
        <Pressable
          accessibilityLabel={visible ? 'Hide password' : 'Show password'}
          accessibilityRole="button"
          hitSlop={10}
          onPress={() => setVisible(!visible)}
        >
          <Image
            source={require('@/assets/icons/eye-off.svg')}
            className={visible ? 'size-6 opacity-40' : 'size-6'}
          />
        </Pressable>
      ) : (
        icon && <Image source={icon} className="size-6" />
      )}
    </View>
  );
}

export function PageHeader({
  title,
  dark = false,
  action,
  center = false,
  roundBack = false,
  wideGap = false,
}: {
  title: string;
  dark?: boolean;
  action?: ReactNode;
  center?: boolean;
  roundBack?: boolean;
  wideGap?: boolean;
}) {
  const { top } = useSafeAreaInsets();
  return (
    <View
      className="flex-row items-center gap-2 px-gutter phone:gap-4"
      style={{ paddingTop: Math.max(top + 9, 56) }}
    >
      <StatusBar style={dark ? 'light' : 'dark'} />
      <Pressable
        accessibilityLabel="Back"
        accessibilityRole="button"
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/home'))}
        className="size-12 items-center justify-center rounded-full active:opacity-60"
      >
        {roundBack && (
          <Image source={require('@/assets/icons/back-circle.svg')} className="absolute size-12" />
        )}
        <Image
          source={
            dark ? require('@/assets/icons/back-white.svg') : require('@/assets/icons/back.svg')
          }
          className="size-6"
        />
      </Pressable>
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        className={`flex-1 text-[23px] phone:text-[28px] font-medium leading-8 ${center ? 'text-center' : wideGap ? 'ml-5' : ''} ${dark ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </Text>
      {action}
    </View>
  );
}

export function Sheet({
  children,
  onClose,
  handle = false,
}: {
  children: ReactNode;
  onClose: () => void;
  handle?: boolean;
}) {
  const { bottom } = useSafeAreaInsets();
  return (
    <Modal transparent visible onRequestClose={onClose} animationType="fade" statusBarTranslucent>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1 justify-end"
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          onPress={onClose}
          className="absolute inset-0 bg-muted/80"
        />
        <View
          className="max-h-[90%] w-full max-w-[640px] self-center rounded-t-panel bg-white"
          style={{ paddingBottom: Math.max(bottom, 32) }}
        >
          {handle && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Dismiss"
              onPress={onClose}
              className="h-[33px] items-center justify-center"
            >
              <View className="h-1.5 w-[38px] rounded-full bg-black/10" />
            </Pressable>
          )}
          {children}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export function FormPage({
  title,
  children,
  save,
  error,
}: {
  title: string;
  children: ReactNode;
  save: () => void;
  error?: string;
}) {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-surface"
    >
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="pb-safe-offset-6">
        <PageHeader title={title} />
        <View className="mt-6 gap-2 px-gutter">
          {children}
          {!!error && (
            <Text accessibilityRole="alert" className="text-sm text-loss">
              {error}
            </Text>
          )}
          <Button className="mt-3" onPress={save}>
            Save
          </Button>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
