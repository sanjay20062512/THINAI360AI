import { useCallback } from 'react';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';

const useClipboard = () => {
  const copyToClipboard = useCallback(async (text: string) => {
    await Clipboard.setStringAsync(text);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, []);

  const readFromClipboard = useCallback(async () => {
    const text = await Clipboard.getStringAsync();
    return text;
  }, []);

  return {
    copyToClipboard,
    readFromClipboard,
  };
};

export default useClipboard;