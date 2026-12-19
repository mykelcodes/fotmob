import { Alert, Platform, Share } from 'react-native';

export async function shareMessage(message: string) {
  try {
    await Share.share({ message });
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') return;
    if (Platform.OS === 'web') window.prompt('Copy this message to share it', message);
    else Alert.alert('Unable to share', message);
  }
}
