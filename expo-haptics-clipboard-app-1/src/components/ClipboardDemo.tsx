import React, { useState } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';

const ClipboardDemo = () => {
  const [text, setText] = useState('Hello, World!');

  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(text);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Alert.alert('Copied to Clipboard', text);
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ marginBottom: 10 }}>{text}</Text>
      <Button title="Copy to Clipboard" onPress={copyToClipboard} />
    </View>
  );
};

export default ClipboardDemo;