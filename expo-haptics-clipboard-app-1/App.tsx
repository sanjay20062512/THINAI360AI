import React from 'react';
import { SafeAreaView, StyleSheet, View, Text } from 'react-native';

// Minimal local IndexScreen while './tabs/index' is missing
const IndexScreen = () => (
  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
    <Text>Index Screen</Text>
  </View>
);

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <IndexScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
});