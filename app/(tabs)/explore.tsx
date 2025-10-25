import { Picker } from "@react-native-picker/picker";
import React, { useEffect, useMemo, useState } from "react";
import { Image, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

import { i18n } from '@/app/i18n';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Collapsible } from "../../components/Collapsible";
import { ExternalLink } from "../../components/ExternalLink";
import ParallaxScrollView from "../../components/ParallaxScrollView";
import { ThemedText } from "../../components/ThemedText";
import { ThemedView } from '../../components/ThemedView';
import { IconSymbol } from "../../components/ui/IconSymbol";

interface Scheme {
  id: string;
  title: string;
  description: string;
  eligibility: string[];
  benefits: string[];
  type: "Central" | "State-Supported";
  relevantCrops: string;
  eligibleStates?: string[];
  eligibleCrops?: string[];
  eligibleSoil?: string[];
  howToApply: string[];
  link: string;
  documentsRequired?: string[];
  calculator?: {
    type: 'subsidy';
    label: string;
    subsidyPercentage: number;
    maxSubsidy?: number;
  };
}

const SOIL_TYPES = ["Alluvial", "Black", "Red", "Laterite", "Sandy", "Loam", "Clay"];
const CROP_TYPES = ["Rice", "Wheat", "Maize", "Sugarcane", "Cotton", "Tomato", "Onion", "Banana", "Groundnut", "Turmeric", "Horticulture", "All"];

const STATE_DISTRICT_MAP: Record<string, string[]> = {
  "Tamil Nadu": ["Coimbatore", "Madurai", "Salem", "Tiruchirappalli", "Erode", "Dindigul", "Theni", "Tirupur", "Karur"],
  "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru", "Belagavi"],
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati"],
  "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar"],
  "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur"],
};

const ALL_STATES = Object.keys(STATE_DISTRICT_MAP);
const NATIONWIDE = ALL_STATES;

const GOVT_SCHEMES: Scheme[] = [
  // ... (all scheme data remains the same)
];

const SubsidyCalculator: React.FC<{ scheme: Scheme }> = ({ scheme }) => {
  const [cost, setCost] = useState('');
  const [calculatedSubsidy, setCalculatedSubsidy] = useState<number | null>(null);
  if (!scheme.calculator) return null;

  const handleCalculate = () => {
    const numericCost = parseFloat(cost);
    if (isNaN(numericCost) || !scheme.calculator) return;

    let subsidy = (numericCost * scheme.calculator.subsidyPercentage) / 100;
    if (scheme.calculator.maxSubsidy && subsidy > scheme.calculator.maxSubsidy) {
      subsidy = scheme.calculator.maxSubsidy;
    }
    setCalculatedSubsidy(subsidy);
  };

  return (
    <View style={styles.calculatorContainer}>
      <ThemedText type="defaultSemiBold" style={styles.sectionHeader}>🧾 {i18n.t('subsidyCalculator')}</ThemedText>
      <Text style={styles.calculatorLabel}>{scheme.calculator.label}</Text>
      <TextInput
        style={styles.calculatorInput}
        placeholder="e.g., 100000"
        keyboardType="numeric"
        value={cost}
        onChangeText={setCost}
      />
      <TouchableOpacity style={styles.calculateButton} onPress={handleCalculate}>
        <Text style={styles.calculateButtonText}>{i18n.t('calculateSubsidy')}</Text>
      </TouchableOpacity>
      {calculatedSubsidy !== null && (
        <View style={styles.subsidyResult}>
          <Text style={styles.subsidyResultText}>
            {i18n.t('estimatedSubsidy')}: <Text style={{ fontWeight: 'bold' }}>₹{calculatedSubsidy.toLocaleString()}</Text>
          </Text>
          <Text style={styles.subsidyNote}>
            {i18n.t('subsidyNote')}
          </Text>
        </View>
      )}
    </View>
  );
};

export default function TabTwoScreen() {
  const [state, setState] = useState<string>("");
  const [district, setDistrict] = useState<string>("");
  const [soil, setSoil] = useState<string>("");
  const [crop, setCrop] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");
  const [savedSchemes, setSavedSchemes] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<Scheme[]>([]);

  const filteredSchemes = useMemo(() => {
    let schemes = GOVT_SCHEMES;

    if (searchQuery) {
      schemes = schemes.filter(scheme => scheme.title.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    const allSchemesWithMatch = schemes.map((scheme) => {
      let score = 0;
      let maxPossibleScore = 0;

      const stateMatches = !state || !scheme.eligibleStates || scheme.eligibleStates.includes(state);
      if (state) maxPossibleScore += 1;
      if (stateMatches && state) score += 1;

      const soilMatches = !soil || !scheme.eligibleSoil || scheme.eligibleSoil.includes(soil);
      if (soil) maxPossibleScore += 1;
      if (soilMatches && soil) score += 1;

      const cropMatches = !crop || !scheme.eligibleCrops || scheme.eligibleCrops.includes(crop) || scheme.eligibleCrops.includes("All");
      if (crop) maxPossibleScore += 1;
      if (cropMatches && crop) score += 1;

      const matchPercentage = maxPossibleScore > 0 ? Math.round((score / maxPossibleScore) * 100) : 100;

      return {
        ...scheme,
        matchPercentage,
        _stateMatches: stateMatches,
        _soilMatches: soilMatches,
        _cropMatches: cropMatches,
      };
    });

    const filtered = allSchemesWithMatch.filter(scheme =>
      scheme._stateMatches && scheme._soilMatches && scheme._cropMatches
    );

    return filtered.sort((a, b) => b.matchPercentage - a.matchPercentage);
  }, [state, soil, crop, searchQuery]);

  const handleReset = () => {
    setState("");
    setDistrict("");
    setSoil("");
    setCrop("");
    setSearchQuery("");
  };

  useEffect(() => {
    const loadSavedSchemes = async () => {
      try {
        const storedSchemes = await AsyncStorage.getItem('@savedSchemes');
        if (storedSchemes !== null) {
          setSavedSchemes(JSON.parse(storedSchemes));
        }
      } catch (e) {
        console.error("Failed to load saved schemes.", e);
      }
    };
    loadSavedSchemes();
  }, []);

  const toggleSaveScheme = async (schemeId: string) => {
    const isSaved = savedSchemes.includes(schemeId);
    const newSavedSchemes = isSaved
      ? savedSchemes.filter((id) => id !== schemeId)
      : [...savedSchemes, schemeId];

    setSavedSchemes(newSavedSchemes);
    try {
      await AsyncStorage.setItem('@savedSchemes', JSON.stringify(newSavedSchemes));
    } catch (e) {
      console.error("Failed to save scheme.", e);
    }
  };

  const toggleCompare = (scheme: Scheme) => {
    setCompareList(prev => {
      if (prev.find(s => s.id === scheme.id)) {
        return prev.filter(s => s.id !== scheme.id);
      } else {
        if (prev.length < 3) {
          return [...prev, scheme];
        } else {
          alert("You can only compare up to 3 schemes at a time.");
          return prev;
        }
      }
    });
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A5D6A7", dark: "#1B5E20" }}
      headerImage={
        <Image 
          source={{ uri: 'https://www.transparentpng.com/thumb/agriculture/agriculture-png-images-1.png' }}
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">{i18n.t('govSchemes')}</ThemedText>
      </ThemedView>

      <View style={styles.finderContainer}>
        <Text style={styles.finderTitle}>🎯 {i18n.t('schemeFinder')}</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search for a scheme..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <View style={styles.filterRow}>
          <View style={styles.labelContainer}>
            <IconSymbol name="map.fill" size={16} color="#4a5568" />
            <Text style={styles.label}>{i18n.t('state')}</Text>
          </View>
          <View style={styles.pickerWrap}>
            <Picker selectedValue={state} onValueChange={(v) => { setState(v); setDistrict(""); }}>
              <Picker.Item label={i18n.t('selectState')} value="" />
              {ALL_STATES.map((st) => <Picker.Item key={st} label={st} value={st} />)}
            </Picker>
          </View>
        </View>

        <View style={styles.filterRow}>
          <View style={styles.labelContainer}>
            <IconSymbol name="mappin.and.ellipse" size={16} color="#4a5568" />
            <Text style={styles.label}>{i18n.t('district')}</Text>
          </View>
          <View style={styles.pickerWrap}>
            <Picker selectedValue={district} onValueChange={(v) => setDistrict(v)} enabled={!!state}>
              <Picker.Item label={i18n.t('selectDistrict')} value="" />
              {!!state && STATE_DISTRICT_MAP[state]?.map((d) => <Picker.Item key={d} label={d} value={d} />)}
            </Picker>
          </View>
        </View>

        <View style={styles.filterRow}>
          <View style={styles.labelContainer}>
            <IconSymbol name="globe.americas.fill" size={16} color="#4a5568" />
            <Text style={styles.label}>{i18n.t('soilType')}</Text>
          </View>
          <View style={styles.pickerWrap}>
            <Picker selectedValue={soil} onValueChange={(v) => setSoil(v)}>
              <Picker.Item label={i18n.t('selectSoilType')} value="" />
              {SOIL_TYPES.map((s) => <Picker.Item key={s} label={s} value={s} />)}
            </Picker>
          </View>
        </View>

        <View style={styles.filterRow}>
          <View style={styles.labelContainer}>
            <IconSymbol name="leaf.fill" size={16} color="#4a5568" />
            <Text style={styles.label}>{i18n.t('primaryCrop')}</Text>
          </View>
          <View style={styles.pickerWrap}>
            <Picker selectedValue={crop} onValueChange={(v) => setCrop(v)}>
              <Picker.Item label={i18n.t('selectCrop')} value="" />
              {CROP_TYPES.map((c) => <Picker.Item key={c} label={c} value={c} />)}
            </Picker>
          </View>
        </View>
        <TouchableOpacity onPress={handleReset} style={styles.resetButton}>
          <ThemedText type="link">{i18n.t('resetFilters')}</ThemedText>
        </TouchableOpacity>
      </View>

      {compareList.length > 0 && (
        <View style={styles.compareContainer}>
          <Text style={styles.compareTitle}>Comparison</Text>
          <View style={styles.compareTable}>
            <View style={styles.compareHeaderRow}>
              <Text style={styles.compareHeaderCell}>Feature</Text>
              {compareList.map(s => <Text key={s.id} style={styles.compareHeaderCell}>{s.title}</Text>)}
            </View>
            <View style={styles.compareRow}>
              <Text style={styles.compareLabelCell}>Type</Text>
              {compareList.map(s => <Text key={s.id} style={styles.compareCell}>{s.type}</Text>)}
            </View>
            <View style={styles.compareRow}>
              <Text style={styles.compareLabelCell}>Benefits</Text>
              {compareList.map(s => <Text key={s.id} style={styles.compareCell}>{s.benefits.join(', ')}</Text>)}
            </View>
          </View>
          <TouchableOpacity style={styles.clearCompareBtn} onPress={() => setCompareList([])}>
            <Text style={styles.clearCompareBtnText}>Clear Comparison</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.resultsContainer}>
        <ThemedText type="subtitle">
          {filteredSchemes.length > 0
            ? i18n.t('showingResults', { count: filteredSchemes.length })
            : i18n.t('noResultsFound')}
        </ThemedText>
      </View>

      {filteredSchemes.map((scheme) => {
        const isSaved = savedSchemes.includes(scheme.id);
        const isComparing = compareList.some(s => s.id === scheme.id);
        return (
          <SchemeCard key={scheme.id} scheme={scheme} isSaved={isSaved} isComparing={isComparing} onSave={toggleSaveScheme} onCompare={toggleCompare} />
        );
      })}
    </ParallaxScrollView>
  );
}

const SchemeCard = ({ scheme, isSaved, isComparing, onSave, onCompare }) => (
  <View style={[styles.schemeCard, isComparing && styles.comparingCard]}>
    <View style={styles.schemeHeaderContent}>
      <View style={styles.schemeTitleRow}>
        <ThemedText type="defaultSemiBold" style={styles.schemeTitleText}>{scheme.title}</ThemedText>
        <View style={styles.matchAndSaveContainer}>
          {scheme.matchPercentage !== undefined && (
            <View style={styles.matchBadge}>
              <Text style={styles.matchText}>{scheme.matchPercentage}% Match</Text>
            </View>
          )}
          <TouchableOpacity
            style={[styles.saveButton, isSaved && styles.savedButton]}
            onPress={() => onSave(scheme.id)}
          >
            <IconSymbol name={isSaved ? "bookmark.fill" : "bookmark"} size={14} color={isSaved ? '#fff' : '#1b5e20'} />
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.schemeShortDescription}>{scheme.description.substring(0, 120)}{scheme.description.length > 120 ? '...' : ''}</Text>
      <View style={styles.schemeTagsContainer}>
        <View style={[styles.tag, scheme.type === 'Central' ? styles.centralTag : styles.stateTag]}>
          <ThemedText style={[styles.tagText, scheme.type === 'Central' ? styles.centralTagText : styles.stateTagText]}>
          {scheme.type === 'Central' ? i18n.t('centralScheme') : i18n.t('stateScheme')}
        </ThemedText>
        </View>
        <Text style={styles.schemeRelevantCrops}>Crops: {scheme.relevantCrops.split(',')[0]}</Text>
      </View>
    </View>
    <Collapsible title={i18n.t('viewDetails')}>
      <ThemedText style={styles.schemeDescription}>{scheme.description}</ThemedText>

      <View style={styles.detailSection}>
        <View style={styles.sectionHeaderContainer}>
          <IconSymbol name="leaf.arrow.triangle.circlepath" size={20} color="#1b5e20" />
          <ThemedText type="defaultSemiBold" style={styles.sectionHeader}>{i18n.t('relevantCrops')}</ThemedText>
        </View>
        <ThemedText style={styles.listItem}>{scheme.relevantCrops}</ThemedText>
      </View>

      <View style={styles.detailSection}>
        <View style={styles.sectionHeaderContainer}>
          <IconSymbol name="person.crop.circle.badge.checkmark" size={20} color="#1b5e20" />
          <ThemedText type="defaultSemiBold" style={styles.sectionHeader}>{i18n.t('eligibility')}</ThemedText>
        </View>
        {scheme.eligibility.map((item, index) => (
          <ThemedText key={`eligibility-${scheme.id}-${index}`} style={styles.listItem}>• {item}</ThemedText>
        ))}
      </View>

      <View style={styles.detailSection}>
        <View style={styles.sectionHeaderContainer}>
          <IconSymbol name="gift.fill" size={20} color="#1b5e20" />
          <ThemedText type="defaultSemiBold" style={styles.sectionHeader}>{i18n.t('benefits')}</ThemedText>
        </View>
        {scheme.benefits.map((item, index) => (
          <ThemedText key={`benefits-${scheme.id}-${index}`} style={styles.listItem}>• {item}</ThemedText>
        ))}
      </View>

      {scheme.documentsRequired && scheme.documentsRequired.length > 0 && (
        <View style={styles.detailSection}>
          <View style={styles.sectionHeaderContainer}>
            <IconSymbol name="list.bullet.clipboard.fill" size={20} color="#1b5e20" />
            <ThemedText type="defaultSemiBold" style={styles.sectionHeader}>{i18n.t('documentChecklist')}</ThemedText>
          </View>
          {scheme.documentsRequired.map((item, index) => (
            <ThemedText key={`docs-${scheme.id}-${index}`} style={styles.listItem}>• {item}</ThemedText>
          ))}
        </View>
      )}

      <View style={styles.detailSection}>
        <View style={styles.sectionHeaderContainer}>
          <IconSymbol name="doc.text.magnifyingglass" size={20} color="#1b5e20" />
          <ThemedText type="defaultSemiBold" style={styles.sectionHeader}>{i18n.t('howToApply')}</ThemedText>
        </View>
        {scheme.howToApply.map((item, index) => (
          <ThemedText key={`apply-${scheme.id}-${index}`} style={styles.listItem}>• {item}</ThemedText>
        ))}
      </View>

      {scheme.calculator && (
        <View style={styles.detailSection}>
          <SubsidyCalculator scheme={scheme} />
        </View>
      )}

      <ExternalLink href={scheme.link as any} style={styles.externalLink}>
        <ThemedText type="link">{i18n.t('learnMore')}</ThemedText>
      </ExternalLink>
      <TouchableOpacity style={[styles.button, styles.compareBtn, isComparing && styles.comparingButton]} onPress={() => onCompare(scheme)}>
        <IconSymbol name={isComparing ? "minus.circle" : "plus.circle"} size={16} color={isComparing ? '#fff' : '#1b5e20'} />
        <Text style={[styles.compareBtnText, isComparing && { color: '#fff' }]}>Compare</Text>
      </TouchableOpacity>
    </Collapsible>
  </View>
);

const styles = StyleSheet.create({
  schemeCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  comparingCard: {
    borderColor: '#3b82f6',
    borderWidth: 2,
    backgroundColor: '#eff6ff',
  },
  schemeHeaderContent: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    backgroundColor: '#fdfdfd',
  },
  schemeTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  schemeTitleText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1b5e20',
    flex: 1,
    paddingRight: 10,
  },
  matchAndSaveContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  matchBadge: {
    backgroundColor: '#e0f7fa',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#80deea',
  },
  matchText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#006064',
  },
  schemeShortDescription: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginBottom: 12,
  },
  schemeTagsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  schemeRelevantCrops: {
    fontSize: 13,
    color: '#6b7280',
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  headerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    opacity: 0.3,
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 12,
    margin: 16,
  },
  schemeDescription: {
    marginBottom: 16,
    lineHeight: 22,
    color: '#374151',
    fontSize: 15,
  },
  detailSection: {
    marginTop: 16,
  },
  sectionHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingBottom: 8,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1b5e20',
  },
  listItem: {
    marginLeft: 16,
    marginBottom: 4,
    lineHeight: 22,
    color: '#4b5563',
  },
  externalLink: {
    marginTop: 16,
  },
  tagsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderRadius: 12,
  },
  centralTag: {
    backgroundColor: '#e0e7ff',
  },
  stateTag: {
    backgroundColor: '#d1fae5',
    borderColor: '#6ee7b7',
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
  },
  centralTagText: {
    color: '#4338ca',
  },
  stateTagText: {
    color: '#065f46',
  },
  finderContainer: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 16,
    marginVertical: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  finderTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1b5e20',
    marginBottom: 16,
    textAlign: 'center',
  },
  filterRow: {
    marginBottom: 16,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  label: {
    fontWeight: "600",
    color: '#2d3748',
    fontSize: 16,
  },
  pickerWrap: {
    backgroundColor: "#f8fafc",
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#cbd5e0",
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        paddingVertical: 8,
      },
    }),
  },
  resultsContainer: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: '#e2e8f0',
    marginHorizontal: 16,
    marginBottom: 8,
  },
  resetButton: {
    marginTop: 16,
    alignSelf: 'center',
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#a5d6a7',
  },
  savedButton: {
    backgroundColor: '#2e7d32',
    borderColor: '#1b5e20',
  },
  saveButtonText: {
    color: '#1b5e20',
    fontWeight: '600',
    fontSize: 13,
  },
  savedButtonText: {
    color: '#fff',
  },
  calculatorContainer: {
    backgroundColor: '#f0fdf4',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#bbf7d0',
  },
  calculatorLabel: {
    fontSize: 15,
    color: '#495057',
    marginBottom: 8,
    marginTop: 8,
  },
  calculatorInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ced4da',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  calculateButton: {
    backgroundColor: '#28a745',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  calculateButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  subsidyResult: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#e9ecef',
    borderRadius: 8,
    alignItems: 'center',
  },
  subsidyResultText: {
    fontSize: 18,
    color: '#212529',
  },
  subsidyNote: {
    fontSize: 12,
    color: '#6c757d',
    textAlign: 'center',
    marginTop: 4,
  },
  searchInput: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    fontSize: 16,
    marginBottom: 16,
  },
  compareContainer: {
    marginTop: 24,
    backgroundColor: '#eff6ff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#93c5fd',
  },
  compareTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e40af',
    marginBottom: 16,
  },
  compareTable: {
    flexDirection: 'column',
  },
  compareHeaderRow: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderBottomColor: '#93c5fd',
    paddingBottom: 8,
  },
  compareRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#dbeafe',
    paddingVertical: 8,
  },
  compareHeaderCell: {
    flex: 1,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  compareLabelCell: {
    flex: 1,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  compareCell: {
    flex: 1,
  },
  clearCompareBtn: {
    marginTop: 16,
    alignSelf: 'center',
    backgroundColor: '#dbeafe',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#93c5fd',
  },
  clearCompareBtnText: {
    color: '#1e40af',
    fontWeight: '600',
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  compareBtn: {
    backgroundColor: '#e8f5e9',
    borderWidth: 1,
    borderColor: '#a5d6a7',
  },
  compareBtnText: {
    color: '#1b5e20',
    fontWeight: '600',
  },
  comparingButton: {
    backgroundColor: '#1b5e20',
  },
});