"use client";
import React, { useRef, useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import {
    cropInfo,
    marketPrices, pestControl, schemes,
    todayRecommendations,
    weatherData,
} from "./chatbotData";

const welcomeMessage = `🤖 Hello! I am your AI Farming Helper.

Here's how you can ask me questions:
• **Crop Info:** \"rice\" or \"tomato\"
• **Market Prices:** \"market price in Salem\"
• **Weather:** \"weather in Coimbatore\"
• **Govt. Schemes:** \"pm-kisan\" or \"pmfby\"
• **Pest Control:** \"fruit borer\" or \"powdery mildew\"`;

const ChatBot: React.FC = () => {
  const [messages, setMessages] = useState<{ text: string; from: 'bot' | 'user' }[]>([
    { text: welcomeMessage, from: 'bot' },
  ]);
  const [input, setInput] = useState("");
  const scrollViewRef = useRef<ScrollView>(null);

  const addMessage = (text: string, from: 'bot' | 'user') => {
    setMessages((prev) => [...prev, { text, from }]);
    setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const handleSend = () => {
    if (!input) return;

    const trimmedInput = input.trim();
    addMessage(trimmedInput, 'user');

    let botResponse = "🤖 Sorry, I don't understand. Try asking about crops, weather, prices, government schemes, or pest control.";

    const lowerCaseInput = trimmedInput.toLowerCase();
    const titleCaseInput = trimmedInput.charAt(0).toUpperCase() + trimmedInput.slice(1).toLowerCase();

    if (cropInfo[lowerCaseInput as keyof typeof cropInfo]) {
      const crop = cropInfo[lowerCaseInput as keyof typeof cropInfo]!;
      botResponse = `🌱 Crop: ${titleCaseInput}\nSeason: ${crop.season}\nDiseases: ${crop.diseases.join(
        ", "
      )}\nFertilizers: ${crop.fertilizers.join(", ")}\nOrganic Methods: ${crop.organicMethods.join(
        ", "
      )}`;
    }
    else if (lowerCaseInput.startsWith("market price in ")) {
      const districtName = trimmedInput.substring("market price in ".length).trim();
      const district = districtName.charAt(0).toUpperCase() + districtName.slice(1).toLowerCase();
      if (marketPrices[district]) {
        botResponse = `📊 Market Prices in ${district}:\n` +
          marketPrices[district]!.map((item) => `${item.crop}: ${item.price}`).join("\n");
      }
    }
    else if (lowerCaseInput.startsWith("weather in ")) {
      const districtName = trimmedInput.substring("weather in ".length).trim();
      const district = districtName.charAt(0).toUpperCase() + districtName.slice(1).toLowerCase();
      if (weatherData[district]) {
        const weather = weatherData[district]!;
        botResponse = `🌦 Weather in ${district}:\nTemperature: ${weather.temperature}\nCondition: ${weather.condition}\nHumidity: ${weather.humidity}`;
      }
    }
    else if (todayRecommendations[titleCaseInput]) {
      botResponse = `📌 Today's Recommendation for ${titleCaseInput}: ${todayRecommendations[titleCaseInput]!}`;
    }
    else if (schemes[lowerCaseInput as keyof typeof schemes]) {
      const scheme = schemes[lowerCaseInput as keyof typeof schemes]!;
      botResponse = `📜 Scheme: ${scheme.name}\n\nDescription: ${scheme.description}\n\nEligibility: ${scheme.eligibility}`;
    }
    else if (pestControl[lowerCaseInput as keyof typeof pestControl]) {
      const pest = pestControl[lowerCaseInput as keyof typeof pestControl]!;
      botResponse = `🐞 Pest/Disease: ${titleCaseInput}\n\nSymptoms: ${pest.symptoms}\n\nOrganic Control:\n• ${pest.organic.join("\n• ")}\n\nChemical Control:\n• ${pest.chemical.join("\n• ")}`;
    }

    setTimeout(() => {
      addMessage(botResponse, 'bot');
    }, 500);

    setInput("");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={100}
    >
      <Text style={styles.header}>🌾 AI Farming Helper</Text>
      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={{ paddingBottom: 10 }}
      >
        {messages.map((msg, index) => (
          <View
            key={index}
            style={[ 
              styles.messageBubble,
              msg.from === 'user' ? styles.userBubble : styles.botBubble,
            ]}
          >
            <Text style={msg.from === 'user' ? styles.userText : styles.botText}>
              {msg.text}
            </Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Ask about crops, weather, market..."
          placeholderTextColor="#9ca3af"
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f7f0' },
  header: { fontSize: 22, fontWeight: 'bold', color: '#1b5e20', textAlign: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#e5e7eb', backgroundColor: '#fff' },
  messagesContainer: { flex: 1, paddingHorizontal: 10, paddingTop: 10 },
  messageBubble: { maxWidth: '80%', padding: 12, borderRadius: 18, marginBottom: 10 },
  userBubble: { backgroundColor: '#1b5e20', alignSelf: 'flex-end', borderBottomRightRadius: 4 },
  botBubble: { backgroundColor: '#ffffff', alignSelf: 'flex-start', borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#e5e7eb' },
  userText: { color: '#ffffff', fontSize: 15 },
  botText: { color: '#1f2937', fontSize: 15, lineHeight: 22 },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    backgroundColor: '#ffffff',
  },
  input: {
    flex: 1,
    height: 44,
    backgroundColor: '#f3f4f6',
    borderRadius: 22,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  sendButton: {
    marginLeft: 10,
    backgroundColor: '#16a34a',
    borderRadius: 22,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default ChatBot;