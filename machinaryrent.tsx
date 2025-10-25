import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Placeholder data for machinery rentals
const machineryList = [
  {
    id: 'tractor-1',
    name: "Tractor with Rotavator",
    owner: "Kumar Farms, Coimbatore",
    price: "₹800 / hour",
    contact: "9876543210",
    image: "https://i.imgur.com/O3s5E8A.jpg" // Using a generic tractor image
  },
  {
    id: 'harvester-1',
    name: "Combine Harvester",
    owner: "Ravi Agro Services, Erode",
    price: "₹2500 / acre",
    contact: "9123456789",
    image: "https://i.imgur.com/s4aZfMh.jpg" // Using a generic harvester image
  },
  {
    id: 'sprayer-1',
    name: "Power Sprayer",
    owner: "Selvam Rentals, Salem",
    price: "₹500 / day",
    contact: "9988776655",
    image: "https://i.imgur.com/c4aQ4H.jpg" // Using a generic sprayer image
  }
];

export default function MachineryScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#fff7e6', dark: '#3c2f0a' }}
      headerImage={
        <Image source={{ uri: 'https://i.imgur.com/O3s5E8A.jpg' }} style={styles.headerImage} />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">🚜 Machinery Rentals</ThemedText>
        <ThemedText>Find and rent agricultural machinery from local providers.</ThemedText>
      </ThemedView>

      {machineryList.map((item) => (
        <View key={item.id} style={styles.machineryCard}>
          <Image source={{ uri: item.image }} style={styles.machineryImage} />
          <View style={styles.machineryDetails}>
            <Text style={styles.machineryName}>{item.name}</Text>
            <Text style={styles.machineryOwner}>{item.owner}</Text>
            <View style={styles.priceContactRow}>
              <Text style={styles.machineryPrice}>{item.price}</Text>
              <TouchableOpacity style={styles.contactButton}>
                <IconSymbol name="phone.fill" size={14} color="#fff" />
                <Text style={styles.contactButtonText}>Contact</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ))}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: { width: '100%', height: '100%', opacity: 0.7 },
  titleContainer: { padding: 16, gap: 8 },
  machineryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    overflow: 'hidden',
  },
  machineryImage: { width: '100%', height: 150 },
  machineryDetails: { padding: 16 },
  machineryName: { fontSize: 18, fontWeight: 'bold', color: '#4d380c' },
  machineryOwner: { fontSize: 14, color: '#6b7280', marginVertical: 4 },
  priceContactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  machineryPrice: { fontSize: 16, fontWeight: '700', color: '#c27803' },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#16a34a',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    gap: 8,
  },
  contactButtonText: { color: '#fff', fontWeight: 'bold' },
});
