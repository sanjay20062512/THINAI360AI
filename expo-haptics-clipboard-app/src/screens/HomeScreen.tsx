import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import HapticButton from '../components/HapticButton';
import ClipboardDemo from '../components/ClipboardDemo';

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to the Haptics and Clipboard App</Text>
      <HapticButton />
      <ClipboardDemo />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
});

export default HomeScreen;