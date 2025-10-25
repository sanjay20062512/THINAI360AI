
import { Collapsible } from '@/components/Collapsible';
import { ExternalLink } from '@/components/ExternalLink';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

const successStories = [
  {
    name: "Subhash Palekar",
    story: "Pioneered Zero Budget Natural Farming (ZBNF), empowering millions of farmers to cultivate without fertilizers and pesticides, relying on natural inputs and soil biology.",
    image: "https://i.imgur.com/s4aZfMh.jpg"
  },
  {
    name: "Dr. G. Nammalvar",
    story: "A renowned agricultural scientist who dedicated his life to promoting organic farming and ecological conservation in Tamil Nadu. He inspired a generation of farmers to return to traditional, sustainable practices.",
    image: "https://i.imgur.com/s4aZfMh.jpg"
  },
  {
    name: "Ashalata and Pravin More",
    story: "This couple from Maharashtra transformed a barren 2.5-acre land into a lush food forest with over 200 species of plants, demonstrating the power of permaculture and integrated farming systems.",
    image: "https://i.imgur.com/s4aZfMh.jpg"
  }
];

export default function OrganicScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0F0C0', dark: '#355E3B' }}
      headerImage={
        <Image source={{ uri: 'https://i.imgur.com/c4aQ4H.jpg' }} style={styles.headerImage} />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">🌿 Organic Farming</ThemedText>
      </ThemedView>

      <ThemedView style={[styles.sectionCard, styles.certificationCard]}>
        <Collapsible 
          title="🎓 Certification Guide"
          subtitle="NPOP & PGS pathways to get your farm certified"
        >
          {/* ... content of certification guide ... */}
        </Collapsible>
      </ThemedView>

      <ThemedView style={[styles.sectionCard, styles.wasteCard]}>
        <Collapsible 
          title="♻️ Waste-to-Wealth"
          subtitle="Turn farm waste into 'black gold' for your soil"
        >
          {/* ... content of waste to wealth ... */}
        </Collapsible>
      </ThemedView>

      <ThemedView style={[styles.sectionCard, styles.resourcesCard]}>
        <Collapsible 
          title="📚 Learning Resources"
          subtitle="DIY Recipes, Videos, and Expert Guides"
        >
          {/* ... content of learning resources ... */}
        </Collapsible>
      </ThemedView>

      <ThemedView style={[styles.sectionCard, styles.successStoriesCard]}>
        <Collapsible 
          title="🌟 Success Stories"
          subtitle="Inspiring journeys of organic farmers"
        >
          {successStories.map((story, index) => (
            <View key={index} style={styles.storyCard}>
              <Image source={{ uri: story.image }} style={styles.storyImage} />
              <View style={styles.storyContent}>
                <ThemedText style={styles.storyName}>{story.name}</ThemedText>
                <ThemedText style={styles.storyText}>{story.story}</ThemedText>
              </View>
            </View>
          ))}
        </Collapsible>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    width: '150%',
    height: '100%',
    opacity: 0.8,
  },
  titleContainer: {
    padding: 16,
    gap: 8,
  },
  sectionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginVertical: 8,
    marginHorizontal: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  certificationCard: {
    backgroundColor: '#f0f9ff',
    borderColor: '#bae6fd',
  },
  wasteCard: {
    backgroundColor: '#fefce8',
    borderColor: '#fde68a',
  },
  resourcesCard: {
    backgroundColor: '#faf5ff',
    borderColor: '#e9d5ff',
  },
  successStoriesCard: {
    backgroundColor: '#f0fff4',
    borderColor: '#9ae6b4',
  },
  sectionDescription: {
    fontSize: 15,
    color: '#475569',
    marginBottom: 16,
    lineHeight: 22,
  },
  step: {
    marginBottom: 16,
  },
  stepIndented: {
    marginLeft: 8,
    paddingLeft: 8,
    borderLeftWidth: 2,
    borderLeftColor: '#e8f5e9',
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1b5e20',
    marginBottom: 4,
  },
  stepText: {
    fontSize: 15,
    color: '#334155',
    lineHeight: 22,
  },
  considerationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 12,
  },
  considerationText: {
    flex: 1,
    lineHeight: 22,
  },
  subTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1b5e20',
    marginTop: 16,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e8f5e9',
    paddingBottom: 6,
  },
  reasonBlock: {
    fontSize: 15,
    lineHeight: 22,
    color: '#1e40af',
    backgroundColor: '#eef2ff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  listItem: {
    fontSize: 15,
    lineHeight: 24,
    color: '#334155',
  },
  articleItem: {
    marginVertical: 8,
  },
  articleSection: {
    marginTop: 8,
    marginBottom: 8,
  },
  articleDescription: {
    fontSize: 14,
    color: '#475569',
  },
  priceTable: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    overflow: 'hidden',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  priceHeader: {
    fontWeight: 'bold',
    color: '#1f2937',
  },
  priceCell: {
    color: '#374151',
  },
  decisionCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    padding: 16,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  decisionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 6,
    marginTop: 8,
  },
  videoSection: {
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  videoSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
  },
  videoLink: {
    marginTop: 8,
  },
  storyCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    gap: 12,
  },
  storyImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  storyContent: {
    flex: 1,
  },
  storyName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1b5e20',
  },
  storyText: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
    marginTop: 4,
  },
});
