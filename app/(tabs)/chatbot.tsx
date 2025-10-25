import React from 'react';
import { SafeAreaView } from 'react-native';
import ChatBot from '../../components/chatbot';

export default function ChatBotScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <ChatBot />
    </SafeAreaView>
  );
}