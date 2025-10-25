import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert, Image, Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

interface CropDetails {

  climateSoil: string;
  sowing: string;
  sowingTiming: string;
  dailySchedule: string[];
  irrigation: string[];
  fertilizer?: {
    organic: string;
    chemical: string;
  };

  pestDisease: ({ name: string; control: string; treatment?: undefined; } | { name: string; treatment: string; control?: undefined; })[];
  profitTips: string[];
  expectedYieldKgPerAcre?: number;
}


interface Crop {
  id: string;
  name: string;

  suitableSoil: string[];
  suitableSeason: string[];
  states: string[];
  profitPerAcre: number;
  durationDays: string;
  water: string;
  demand: string;
  reason: string;
  details: CropDetails;
  estimatedTotalProfit?: number;
  personalizedReason?: string;
  suitabilityScore?: number;
  estimatedTotalYieldKg?: number;
}
interface ScoredCrop extends Crop {
  soilMatch: boolean;
  seasonMatch: boolean;
}

/**
 * Full crop dataset (20 crops) with required fields.
 * - suitableSoil: array of soil types
 * - suitableSeason: array of seasons
 * - states: array of states where crop is suitable (used for filtering)
 * - profitPerAcre: numeric (₹)
 * - durationDays: string or number
 * - water: Low/Medium/High
 * - demand: High/Medium/Low
 * - reason: short reason why recommended
 * - details: contains the long info shown on Start Plant
 */
const CROP_DB: Crop[] = [
  {
    id: "rice",
    name: "Rice",
    suitableSoil: ["Clay", "Loam", "Alluvial", "Red"],
    suitableSeason: ["Kharif"],
    states: ["Tamil Nadu", "Kerala", "Andhra Pradesh"],
    profitPerAcre: 60000,
    durationDays: "120–150",
    water: "High",
    demand: "Very High",
    reason: "High yield in monsoon; suited to clay/loam soils with irrigation.",
    details: {
      climateSoil: "Requires a warm and humid climate with temperatures ranging from 20°C to 37°C. It grows best in heavy clay, loam, or alluvial soils with a pH between 5.5 and 6.8. These soils have good water retention capacity, which is crucial for paddy cultivation.",
      sowing: "Transplanting recommended: nursery 25–35 days, transplant at 25–30 cm spacing.",
      sowingTiming: "June–July (Kharif).",
      dailySchedule: [
        "Day 1–7: Ploughing, puddling and leveling",
        "Day 8–35: Nursery and seedling care",
        "Day 36: Transplant seedlings",
        "Day 37–90: Maintain standing water, weed control, fertilizer top-dressing",
        "Day 91–120+: Harvest when grains mature",
      ],
      irrigation: [
        "Keep field flooded 2–3 cm after transplanting",
        "Alternate wetting and drying could be used to save water",
      ],
      fertilizer: {
        organic:
          "Apply well-decomposed farmyard manure 5–10 t/acre at field preparation.",
        chemical:
          "Basal: DAP 50 kg/acre; Topdressing: Urea 40–60 kg/acre in splits at tillering and panicle initiation.",
      },
      pestDisease: [
        { name: "Blast", control: "Use resistant varieties; Tricyclazole as foliar spray" },
        { name: "Brown plant hopper", control: "Maintain proper water levels; insecticidal spray if outbreak" },
      ],
      profitTips: [
        "Use certified seeds and follow spacing for better yield",
        "Time harvest to market peak prices",
        "Use integrated pest management to reduce costs",
      ],
      expectedYieldKgPerAcre: 2200,
    },
  },

  {
    id: "wheat",
    name: "Wheat",
    suitableSoil: ["Loam", "Clay loam", "Black", "Alluvial"],
    suitableSeason: ["Rabi"],
    states: ["Karnataka", "Tamil Nadu"],
    profitPerAcre: 45000,
    durationDays: "120–140",
    water: "Medium",
    demand: "Very High",
    reason: "Best crop for cool Rabi season in loamy soils; stable market demand.",
    details: {
      climateSoil: "Thrives in a cool, dry climate, making it an ideal Rabi crop. It requires well-drained loamy, clay loam, or black soils with a neutral pH of 6.0 to 7.5. The soil should be fertile and have good moisture-holding capacity.",
      sowing: "Seed rate 80–100 kg/ha, drill sowing or broadcasting followed by light irrigation.",
      sowingTiming: "November–December (Rabi).",
      dailySchedule: [
        "Day 1–7: Land prep & sowing",
        "Day 8–40: Establishment, first irrigation",
        "Day 41–80: Fertilizer & weed control",
        "Day 81–120: Grain filling and pre-harvest checks",
      ],
      irrigation: ["Irrigate at crown root initiation and booting stage; avoid waterlogging."],
      fertilizer: {
        organic: "Apply FYM 5 t/acre during land prep.",
        chemical: "Basal DAP 50–80 kg/acre; Split Urea 60–80 kg/acre during tillering.",
      },
      pestDisease: [
        { name: "Rust", control: "Use tolerant varieties; fungicide spray (propiconazole)" },
        { name: "Aphids", control: "Neem based sprays; monitor and use threshold management" },
      ],
      profitTips: ["Rotate with legumes to improve soil N.", "Apply balanced NPK as per soil test."],
      expectedYieldKgPerAcre: 1800,
    },
  },

  {
    id: "maize",
    name: "Maize (Corn)",
    suitableSoil: ["Loam", "Sandy loam", "Red", "Black", "Alluvial"],
    suitableSeason: ["Kharif", "Rabi"],
    states: ["Tamil Nadu", "Karnataka", "Andhra Pradesh", "Telangana"],
    profitPerAcre: 50000,
    durationDays: "90–110",
    water: "Medium",
    demand: "High",
    reason: "Fast-growing cereal adaptable to many soils; good market and livestock feed demand.",
    details: {
      climateSoil: "A warm-season crop that grows well across various climates. It prefers well-drained, fertile loamy, sandy loam, or red soils with a pH of 5.8 to 7.2. Good drainage is essential to prevent waterlogging.",
      sowing: "Use quality seed, spacing 60x20 cm; sow in rows for mechanical weeding.",
      sowingTiming: "Kharif or Rabi sowing depending on region.",
      dailySchedule: [
        "Day 1–7: Land prep & sowing",
        "Day 8–30: Emergence and thinning",
        "Day 31–60: Fertilizer top-ups; pest scouting",
        "Day 61–90: Grain maturation and harvest",
      ],
      irrigation: ["Ensure moisture during tasseling and grain filling; avoid water stress."],
      fertilizer: {
        organic: "FY M or compost 3–5 t/acre at prep.",
        chemical: "NPK 120:60:40 kg/ha in splits (adjust per soil test).",
      },
      pestDisease: [
        { name: "Stem borer", control: "Use pheromone traps & biopesticides" },
        { name: "Fall armyworm", control: "Early scouting; spinetoram or chlorantraniliprole if needed" },
      ],
      profitTips: ["Intercrop with legumes to improve soil", "Harvest at correct moisture for storage."],
      expectedYieldKgPerAcre: 2500,
    },
  },

  {
    id: "groundnut",
    name: "Groundnut",
    suitableSoil: ["Sandy loam", "Red", "Black", "Loam"],
    suitableSeason: ["Kharif", "Summer"],
    states: ["Tamil Nadu", "Andhra Pradesh", "Karnataka", "Telangana"],
    profitPerAcre: 38000,
    durationDays: "100–120",
    water: "Low",
    demand: "Very High",
    reason: "Oilseed with good returns in well-drained sandy soils and moderate rainfall.",
    details: {
      climateSoil: "Grows best in a warm, sunny climate with moderate rainfall. It requires well-drained, light-textured sandy loam, red, or black soils with a pH of 6.0 to 6.5. Good drainage is critical for pod development and to prevent root diseases.",
      sowing: "Use pod-bearing varieties; sow 5–7 cm deep in lines.",
      sowingTiming: "Kharif / Summer",
      dailySchedule: [
        "Day 1–10: Land prep & sowing",
        "Day 11–40: Vegetative growth; weed control",
        "Day 41–80: Pegging and pod development",
        "Day 81–110: Maturity and harvest",
      ],
      irrigation: ["Light frequent irrigation during pegging; avoid waterlogging."],
      fertilizer: {
        organic: "Green manure/compost at land prep",
        chemical: "Apply gypsum and phosphorus as basal (Gypsum 250 kg/ha).",
      },
      pestDisease: [
        { name: "Tikka disease", control: "Fungicidal sprays like mancozeb; crop rotation" },
        { name: "Stem rot", control: "Avoid waterlogging; seed treatment" },
      ],
      profitTips: ["Timely harvesting prevents quality loss.", "Use market intelligence to time sales."],
      expectedYieldKgPerAcre: 1000,
    },
  },

  {
    id: "sugarcane",
    name: "Sugarcane",
    suitableSoil: ["Clay", "Alluvial", "Loam", "Red", "Black"],
    suitableSeason: ["Summer", "Annual"],
    states: ["Tamil Nadu", "Karnataka", "Andhra Pradesh"],
    profitPerAcre: 120000,
    durationDays: "10–12 months",
    water: "High",
    demand: "Very High",
    reason: "High-value cash crop where irrigation is available and long-duration cropping is possible.",

    details: {
      climateSoil: "A tropical crop that requires a warm, sunny, and humid climate. It thrives in deep, fertile, well-drained clay, alluvial, or loamy soils with a pH of 6.0 to 7.5. Heavy soils with good water-holding capacity are preferred.",
      sowing: "Plant setts in furrows; 10–12 month crop cycle.",
      sowingTiming: "Year-round in irrigated areas; main planting season varies regionally.",
      dailySchedule: [
        "Month 1: Land prep & sett treatment",
        "Month 2–6: Tillering, gap filling",
        "Month 7–10: Rapid growth & top-dressing",
        "Month 11–12: Maturity & harvest",
      ],
      irrigation: ["Frequent irrigation required especially early growth; maintain moisture."],
      fertilizer: {
        organic: "FYM at 10 t/acre at planting",
        chemical: "High NPK with split applications (e.g., 275:62.5:112.5 kg/ha) per local guides",
      },
      pestDisease: [
        { name: "Red rot", control: "Use disease-free setts; hot water treatment" },
        { name: "Top borer", control: "Field sanitation & biological controls" },
      ],
      profitTips: ["Negotiate contracts with mills for stable pricing", "Use ratooning to reduce costs."],
      expectedYieldKgPerAcre: 40000,
    },
  },

  {
    id: "cotton",
    name: "Cotton",
    suitableSoil: ["Black", "Red", "Alluvial", "Loam"],
    suitableSeason: ["Kharif"],
    states: ["Telangana", "Karnataka", "Andhra Pradesh", "Tamil Nadu"],
    profitPerAcre: 50000,
    durationDays: "150–180",
    water: "Medium",
    demand: "Very High",
    reason: "Commercial fiber crop suited to black soils in Kharif with good returns.",
    details: {
      climateSoil: "A warm-season crop that requires plenty of sunshine. It is well-suited to deep black soils but also grows in red and alluvial soils. A soil pH of 5.5 to 7.5 is ideal. It can tolerate some drought but yields better with timely irrigation.",
      sowing: "Use Bt varieties where recommended; sow at recommended row spacing.",
      sowingTiming: "Kharif (monsoon sowing).",
      dailySchedule: [
        "Day 1–20: Germination & early growth",
        "Day 21–60: Vegetative growth; first sprays if needed",
        "Day 61–120: Boll formation & pickings",
        "Day 121–180: Maturation & final harvest",
      ],
      irrigation: ["Irrigate at squaring and boll development stages."],
      fertilizer: {
        organic: "FY M 5 t/acre pre-plant",
        chemical: "Balanced NPK and micronutrients as per soil test",
      },
      pestDisease: [
        { name: "Bollworm", control: "Bt hybrids & pheromone traps" },
        { name: "Wilt", control: "Resistant varieties, soil health management" },
      ],
      profitTips: ["Staggered harvesting and grading improves market price."],
      expectedYieldKgPerAcre: 1000,
    },
  },

  {
    id: "tomato",
    name: "Tomato",
    suitableSoil: ["Sandy loam", "Loam", "Red", "Black", "Alluvial"],
    suitableSeason: ["Rabi", "Summer"],
    states: ["Tamil Nadu", "Andhra Pradesh", "Karnataka", "Telangana"],
    profitPerAcre: 90000,
    durationDays: "90–110",
    water: "Medium",
    demand: "Very High",
    reason: "High-return vegetable that demands careful pest management and post-harvest handling.",
    details: {
      climateSoil: "Prefers a warm climate with cool nights for best fruit set and quality. It can be grown in a wide range of soils, from sandy loam to black soils, as long as they are well-drained and fertile. An ideal pH range is 6.0 to 7.0.",
      sowing: "Nursery transplanting (4–6 weeks) then transplant to main field.",
      sowingTiming: "Rabi and Summer depending on region.",
      dailySchedule: [
        "Day 1–30: Nursery and hardening",
        "Day 31–60: Transplant & staking",
        "Day 61–90: Fruit set & harvest multiple pickings",
      ],
      irrigation: ["Drip irrigation recommended to reduce disease."],
      fertilizer: {
        organic: "Compost at 2–3 t/acre",
        chemical: "NPK with higher K during fruiting (e.g., 100:60:120 kg/ha adjusted per soil test)",
      },
      pestDisease: [
        { name: "Fruit borer", control: "Pheromone traps and Bacillus thuringiensis" },
        { name: "Late blight", control: "Copper fungicides & resistant varieties" },
      ],
      profitTips: ["Pack by size grade for better market price; cold chain for transport."],
      expectedYieldKgPerAcre: 12000,
    },
  },

  {
    id: "onion",
    name: "Onion",
    suitableSoil: ["Loam", "Alluvial", "Red", "Black"],
    suitableSeason: ["Rabi", "Summer"],
    states: ["Karnataka", "Tamil Nadu", "Andhra Pradesh", "Kerala"],
    profitPerAcre: 100000,
    durationDays: "100–130",
    water: "Medium",
    demand: "Very High",
    reason: "High value bulb crop; strong domestic & export demand if storage conditions met.",
    details: {
      climateSoil: "A cool-season crop that requires mild weather for bulb development. It grows best in well-drained, fertile loamy and alluvial soils with a pH of 6.0 to 7.0. The soil should be loose and friable to allow for good bulb expansion.",
      sowing: "Raised beds or lines; transplanting or direct seeding as per region.",
      sowingTiming: "Rabi commonly for many regions.",
      dailySchedule: [
        "Day 1–20: Seedbed prep & sowing",
        "Day 21–60: Bulb formation",
        "Day 61–100: Drying & curing for storage",
      ],
      irrigation: ["Frequent shallow irrigations; avoid over-wetting before harvest."],
      fertilizer: {
        organic: "Compost 5 t/acre prior to planting",
        chemical: "NPK with S (sulphur) for bulb quality",
      },
      pestDisease: [
        { name: "Thrips", control: "Sticky traps; neem oil" },
        { name: "Purple blotch", control: "Fungicides like mancozeb" },
      ],
      profitTips: ["Proper curing increases storage life and price."],
      expectedYieldKgPerAcre: 8000,
    },
  },

  {
    id: "potato",
    name: "Potato",
    suitableSoil: ["Sandy loam", "Loam", "Alluvial", "Red"],
    suitableSeason: ["Rabi"],
    states: ["Karnataka", "Tamil Nadu"],
    profitPerAcre: 110000,
    durationDays: "90–120",
    water: "Medium",
    demand: "Very High",
    reason: "High-return tuber crop with large market demand for processing & table potatoes.",
    details: {
      climateSoil: "A cool-season crop that thrives in regions with cool temperatures during the growing season. It requires loose, well-drained, and fertile sandy loam or loamy soils. A slightly acidic pH of 5.5 to 6.5 is optimal for tuber quality and disease prevention.",
      sowing: "Plant certified seed tubers in ridges.",
      sowingTiming: "Rabi season in many regions.",
      dailySchedule: [
        "Day 1–20: Sprout development & emergence",
        "Day 21–60: Earthing up & pest control",
        "Day 61–90: Bulb filling & harvest",
      ],
      irrigation: ["Even moisture during tuber bulking; avoid excessive water at harvest."],
      fertilizer: {
        organic: "Compost at major prep",
        chemical: "High NPK and split application based on soil test",
      },
      pestDisease: [
        { name: "Late blight", control: "Ridomil fungicide; certified seed" },
        { name: "Scab", control: "Crop rotation & seed treatment" },
      ],
      profitTips: ["Cold store access improves ability to sell at higher prices."],
      expectedYieldKgPerAcre: 10000,
    },
  },

  {
    id: "banana",
    name: "Banana",
    suitableSoil: ["Clay", "Loam", "Red", "Alluvial"],
    suitableSeason: ["Summer", "All-year"],
    states: ["Tamil Nadu", "Kerala", "Andhra Pradesh", "Karnataka"],
    profitPerAcre: 90000,
    durationDays: "9–12 months to harvest",
    water: "High",
    demand: "Very High",
    reason: "Perennial high-value fruit in tropical regions with irrigation.",
    details: {
      climateSoil: "A tropical plant that requires a warm and humid climate. It grows best in deep, fertile, well-drained soils like clay, loam, and red soils that are rich in organic matter. It cannot tolerate frost or waterlogged conditions.",
      sowing: "Tissue-cultured plants or suckers; planting in pits",
      sowingTiming: "Year-round with irrigation",
      dailySchedule: ["Planting -> Regular fertilization -> Bunch development -> Harvest when mature"],
      irrigation: ["Frequent irrigation, drip preferred"],
      fertilizer: {
        organic: "Compost 10 t/acre",
        chemical: "Split NPK applications according to growth stage",
      },
      pestDisease: [
        { name: "Panama wilt", control: "Use tolerant varieties; soil hygiene" },
        { name: "Sigatoka", control: "Fungicidal sprays" },
      ],
      profitTips: ["Value-add processing (chips/freeze-dried) increases margins."],
      expectedYieldKgPerAcre: 15000,
    },
  },

  {
    id: "millet",
    name: "Finger Millet (Ragi)",
    suitableSoil: ["Red", "Sandy loam", "Loam", "Laterite"],
    suitableSeason: ["Kharif", "Rabi"],
    states: ["Karnataka", "Tamil Nadu", "Andhra Pradesh", "Telangana"],
    profitPerAcre: 25000,
    durationDays: "90–120",
    water: "Low",
    demand: "High",
    reason: "Drought-resistant millet suitable for marginal soils; good nutrition profile.",
    details: {
      climateSoil: "A highly adaptable and drought-tolerant crop. It can be grown in a wide range of soils, including poor and marginal ones like red, sandy loam, and laterite soils. It performs well in a pH range of 5.5 to 7.5 and is often grown as a rainfed crop.",
      sowing: "Broadcast or line sowing depending on tradition.",
      sowingTiming: "Kharif/Rabi depending region",
      dailySchedule: ["Land prep -> sow -> thinning -> harvest"],
      irrigation: ["Minimal irrigation; rainfed preferred"],
      fertilizer: {
        organic: "Minimal compost",
        chemical: "Small NPK doses only",
      },
      pestDisease: [{ name: "Blast", control: "Resistant varieties, seed treatment" }],
      profitTips: ["Market as health grain for better price."],
      expectedYieldKgPerAcre: 1200,
    },
  },

  {
    id: "sorghum",
    name: "Sorghum (Jowar)",
    suitableSoil: ["Black", "Loam", "Red", "Clay loam"],
    suitableSeason: ["Kharif"],
    states: ["Karnataka", "Andhra Pradesh", "Tamil Nadu", "Telangana"],
    profitPerAcre: 30000,
    durationDays: "100–120",
    water: "Low",
    demand: "High",
    reason: "Resilient cereal for semi-arid zones, useful for fodder & grain.",
    details: {
      climateSoil: "A major food and fodder crop for semi-arid regions, known for its high tolerance to heat and drought. It grows well in a variety of soils, including black, loam, and red soils, with a pH of 6.0 to 7.5. Good drainage is beneficial.",
      sowing: "Line sowing, seed rate as per local guide",
      sowingTiming: "Kharif",
      dailySchedule: ["Land prep -> sow -> thinning -> harvest"],
      irrigation: ["Minimal, supply during grain fill if possible"],
      fertilizer: {
        organic: "Compost at prep",
        chemical: "Moderate NPK",
      },
      pestDisease: [{ name: "Stem borer", control: "Biocontrol & insecticides if threshold met" }],
      profitTips: ["Dual-purpose varieties for grain & fodder increase returns."],
      expectedYieldKgPerAcre: 1500,
    },
  },

  {
    id: "soybean",
    name: "Soybean",
    suitableSoil: ["Black", "Loam", "Clay loam"],
    suitableSeason: ["Kharif"],
    states: ["Karnataka", "Telangana"],
    profitPerAcre: 42000,
    durationDays: "90–110",
    water: "Medium",
    demand: "Very High",
    reason: "Legume that fixes nitrogen and has strong market demand.",
    details: {
      climateSoil: "A warm-season legume that requires a good amount of rainfall during its growth period. It thrives in well-drained, fertile black, loam, or clay loam soils. As a legume, it fixes atmospheric nitrogen, improving soil fertility.",
      sowing: "Row sowing at recommended spacing; inoculate seed with rhizobium.",
      sowingTiming: "Kharif",
      dailySchedule: ["Land prep -> sow -> monitor pests -> harvest"],
      irrigation: ["Supplemental during flowering if dry"],
      fertilizer: {
        organic: "Rhizobium inoculation, compost",
        chemical: "Moderate P and K, low N",
      },
      pestDisease: [{ name: "Rust", control: "Seed treatment and fungicides" }],
      profitTips: ["Intercrop or rotate with cereals to boost system profit."],
      expectedYieldKgPerAcre: 800,
    },
  },

  {
    id: "turmeric",
    name: "Turmeric",
    suitableSoil: ["Loam", "Red", "Alluvial", "Laterite"],
    suitableSeason: ["Kharif"],
    states: ["Tamil Nadu", "Kerala", "Andhra Pradesh", "Telangana", "Karnataka"],
    profitPerAcre: 70000,
    durationDays: "9–10 months",
    water: "Medium",
    demand: "Very High",
    reason: "Spice crop with good returns and medicinal demand.",
    details: {
      climateSoil: "A tropical plant that requires a warm, humid climate with good rainfall. It grows best in well-drained, fertile, and friable soils like loam, red, or alluvial soils. Partial shade is beneficial, making it suitable for intercropping.",
      sowing: "Plant rhizomes in pits with organic matter.",
      sowingTiming: "Kharif",
      dailySchedule: ["Planting -> weeding -> earthing up -> harvest"],
      irrigation: ["Regular irrigation during growth; avoid waterlogging"],
      fertilizer: {
        organic: "FYM/compost in pits",
        chemical: "Balanced NPK as per recommendations",
      },
      pestDisease: [{ name: "Rhizome rot", control: "Use healthy seed rhizomes and field sanitation" }],
      profitTips: ["Processing & drying increases market value."],
      expectedYieldKgPerAcre: 2000,
    },
  },

  {
    id: "sunflower",
    name: "Sunflower",
    suitableSoil: ["Loam", "Red", "Black", "Sandy loam"],
    suitableSeason: ["Rabi", "Zaid"],
    states: ["Karnataka", "Andhra Pradesh", "Telangana"],
    profitPerAcre: 35000,
    durationDays: "80–100",
    water: "Low to Medium",
    demand: "High",
    reason: "Oilseed with easy management and decent returns.",
    details: {
      climateSoil: "A photoperiod-sensitive crop that performs well in cool, dry weather. It can be grown on a wide range of soils, including light red soils and heavy black soils, provided they are well-drained. A neutral pH of 6.0 to 7.5 is ideal.",
      sowing: "Row sowing; maintain plant population",
      sowingTiming: "Rabi/Zaid",
      dailySchedule: ["Land prep -> sow -> nutrient management -> harvest"],
      irrigation: ["Minimal, give moisture during flowering"],
      fertilizer: {
        organic: "Compost at prep",
        chemical: "NPK moderate levels",
      },
      pestDisease: [{ name: "Bird damage", control: "Netting; scarecrows" }],
      profitTips: ["Contract farming with oil mills can secure prices."],
      expectedYieldKgPerAcre: 700,
    },
  },

  {
    id: "mustard",
    name: "Mustard",
    suitableSoil: ["Loam", "Clay loam", "Alluvial"],
    suitableSeason: ["Rabi"],
    states: ["Andhra Pradesh"],
    profitPerAcre: 28000,
    durationDays: "100–120",
    water: "Low",
    demand: "High",
    reason: "Oilseed that fits rabi rotations and requires less water.",
    details: {
      climateSoil: "A cool-season oilseed crop that requires less water than wheat, making it a good fit for Rabi rotations in many areas. It prefers well-drained, medium to heavy loamy or alluvial soils. Saline and alkaline soils are not suitable.",
      sowing: "Broadcast or drill sowing.",
      sowingTiming: "Rabi",
      dailySchedule: ["Land prep -> sow -> nutrient / pest management -> harvest"],
      irrigation: ["Light irrigation only if dry spells occur"],
      fertilizer: {
        organic: "Compost",
        chemical: "Moderate NPK per local guide",
      },
      pestDisease: [{ name: "White rust", control: "Fungicides like mancozeb" }],
      profitTips: ["Timing sowing to match market windows helps price."],
      expectedYieldKgPerAcre: 600,
    },
  },
  

  {
    id: "chickpea",
    name: "Chickpea (Gram)",
    suitableSoil: ["Loam", "Black", "Clay loam"],
    suitableSeason: ["Rabi"],
    states: ["Karnataka", "Andhra Pradesh"],
    profitPerAcre: 32000,
    durationDays: "100–120",
    water: "Low",
    demand: "Very High",
    reason: "Nitrogen-fixing pulse with stable demand and good rotation benefits.",
    details: {
      climateSoil: "A major pulse crop of the cool, dry Rabi season. It performs best on well-drained, light to heavy soils, including loam and black soils. It fixes atmospheric nitrogen, which benefits the subsequent crop in a rotation.",
      sowing: "Drill sowing; inoculate seed",
      sowingTiming: "Rabi",
      dailySchedule: ["Land prep -> sow -> weed control -> harvest"],
      irrigation: ["Supplemental if dry early season"],
      fertilizer: {
        organic: "Rhizobium inoculation",
        chemical: "Low N; moderate P and K",
      },
      pestDisease: [{ name: "Pod borer", control: "Bt/biopesticides and traps" }],
      profitTips: ["Improve prices by grading and cleaning at sale."],
      expectedYieldKgPerAcre: 800,
    },
  },

  {
    id: "coffee",
    name: "Coffee",
    suitableSoil: ["Loam", "Red", "Laterite"],
    suitableSeason: ["All-year (plantation)"],
    states: ["Karnataka", "Kerala", "Tamil Nadu"],
    profitPerAcre: 90000,
    durationDays: "3–4 years to bearing",
    water: "Medium",
    demand: "Very High",
    reason: "Perennial cash crop for hill regions with high export demand.",
    details: {
      climateSoil: "A perennial plantation crop grown in the shade of taller trees in hill regions. It requires a mild, humid climate and deep, fertile, well-drained loamy or red soils rich in organic matter. A slightly acidic pH of 6.0 to 6.5 is ideal.",
      sowing: "Use seedlings; establish shade and irrigation system",
      sowingTiming: "Planting season depends on region",
      dailySchedule: ["Planting -> shade management -> pruning -> harvest seasons"],
      irrigation: ["Supplemental irrigation in dry spells"],
      fertilizer: {
        organic: "Compost & mulch",
        chemical: "Split NPK applications and micronutrients",
      },
      pestDisease: [{ name: "Rust", control: "Copper sprays and resistant varieties" }],
      profitTips: ["Specialty coffee commands better price; certification helps."],
      expectedYieldKgPerAcre: 400,
    },
  },

  {
    id: "tea",
    name: "Tea",
    suitableSoil: ["Acidic", "Laterite", "Mountain"],
    suitableSeason: ["All-year plantation"],
    states: ["Kerala", "Tamil Nadu", "Karnataka"],
    profitPerAcre: 140000,
    durationDays: "3–4 years to first harvest",
    water: "High",
    demand: "Very High",
    reason: "Perennial crop for hilly acidic soils; stable market with processing value.",
    details: {
      climateSoil: "A perennial crop that thrives in regions with high, well-distributed rainfall and a humid climate. It requires deep, well-drained, acidic soils (pH 4.5-5.5) like laterite or mountain soils, which are rich in organic matter.",
      sowing: "Planting of clones/seedlings; establishment and pruning cycles",
      sowingTiming: "Plantation establishment seasons based on region",
      dailySchedule: ["Planting -> pruning -> plucking cycles"],
      irrigation: ["High rainfall areas need drainage management"],
      fertilizer: {
        organic: "Organic mulch & compost",
        chemical: "Application as per leaf analysis",
      },
      pestDisease: [{ name: "Blister blight", control: "Fungicidal sprays" }],
      profitTips: ["Value add by processing and branded tea."],
      expectedYieldKgPerAcre: 8000,
    },
  },

  {
    id: "coconut",
    name: "Coconut",
    suitableSoil: ["Sandy", "Loam", "Red", "Laterite", "Alluvial"],
    suitableSeason: ["All-year plantation"],
    states: ["Kerala", "Tamil Nadu", "Karnataka", "Andhra Pradesh"],
    profitPerAcre: 70000,
    durationDays: "4–6 years to full bearing",
    water: "High",
    demand: "Very High",
reason: "Perennial coastal crop with multiple products (copra, oil).",
    details: {
      climateSoil: "A quintessential tropical coastal crop that thrives in areas with high humidity, rainfall, and sunshine. It grows well in a wide range of soils, from sandy and laterite to alluvial soils, as long as they are well-drained.",
      sowing: "Plant nut/sucker in pits with organic matter",
      sowingTiming: "Year-round planting possible",
      dailySchedule: ["Planting -> maintenance -> harvesting of nuts"],
      irrigation: ["Regular irrigation in dry spells"],
      fertilizer: {
        organic: "Organic manure & mulching",
        chemical: "Split NPK, micronutrients as required",
      },
      pestDisease: [{ name: "Bud rot", control: "Copper fungicides & sanitation" }],
      profitTips: ["Intercropping with short-term crops between palms improves income."],
      expectedYieldKgPerAcre: 8000,
    },
  },

  {
    id: "pineapple",
    name: "Pineapple",
    suitableSoil: ["Sandy loam", "Loam", "Laterite", "Acidic"],
    suitableSeason: ["All-year", "Summer"],
    states: ["Kerala", "Tamil Nadu", "Karnataka", "Andhra Pradesh"],
    profitPerAcre: 50000,
    durationDays: "12–18 months",
    water: "Medium",
    demand: "High",
    reason: "Fruit crop for smallholders; good niche markets.",
    details: {
      climateSoil: "A tropical fruit that requires a warm and humid climate. It grows best in well-drained, sandy loam or laterite soils with a slightly acidic pH. The plant cannot tolerate waterlogging or frost.",
      sowing: "Plant sucker/crown in pits with organics",
      sowingTiming: "Year-round",
      dailySchedule: ["Planting -> weeding -> fertilization -> harvest"],
      irrigation: ["Regular but not waterlogged"],
      fertilizer: {
        organic: "Compost at planting",
        chemical: "Balanced NPK per local guides",
      },
      pestDisease: [{ name: "Mealybugs", control: "Neem oil & biocontrols" }],
      profitTips: ["Processing (juice/canned) raises returns."],
      expectedYieldKgPerAcre: 18000,
    },
  },

  {
    id: "chilli",
    name: "Chilli",
    suitableSoil: ["Loam", "Sandy loam", "Black", "Red", "Alluvial"],
    suitableSeason: ["Kharif", "Rabi", "Summer"],
    states: ["Andhra Pradesh", "Telangana", "Tamil Nadu", "Karnataka"],
    profitPerAcre: 85000,
    durationDays: "150-180",
    water: "Medium",
    demand: "Very High",
    reason: "High-value spice crop with continuous demand for both fresh and dry markets.",
    details: {
      climateSoil: "A warm-season crop that thrives in a warm and humid climate. It can be grown on a variety of soils, but well-drained, fertile loamy soils with a pH of 6.5 to 7.5 are considered ideal for good growth and yield.",
      sowing: "Transplant 40-45 day old seedlings. Spacing depends on variety and soil type.",
      sowingTiming: "Can be grown year-round with irrigation.",
      dailySchedule: [
        "Day 1-40: Nursery raising",
        "Day 41-70: Transplanting and establishment, first top dressing",
        "Day 71-120: Flowering and fruit development, pest monitoring",
        "Day 121-180: Multiple pickings of green or red chillies",
      ],
      irrigation: ["Drip irrigation is highly recommended to manage water and reduce disease.", "Irrigate at critical stages like flowering and fruit set."],
      fertilizer: {
        organic: "Apply 10-15 tons/acre of FYM during land preparation.",
        chemical: "NPK 120:60:80 kg/ha. Apply N in splits.",
      },
      pestDisease: [
        { name: "Thrips and Mites", control: "Use neem oil or appropriate acaricides/insecticides." },
        { name: "Fruit rot and Dieback", control: "Spray Mancozeb or Copper Oxychloride." },
      ],
      profitTips: ["Sell fresh green chillies for quick cash flow.", "Dry chillies for better price and longer storage.", "Select varieties based on market preference (color, pungency)."],
      expectedYieldKgPerAcre: 6000,
    },
  },

  {
    id: "ginger",
    name: "Ginger",
    suitableSoil: ["Loam", "Sandy loam", "Laterite", "Red"],
    suitableSeason: ["Kharif"],
    states: ["Kerala", "Karnataka"],
    profitPerAcre: 150000,
    durationDays: "8-10 months",
    water: "Medium",
    demand: "Very High",
    reason: "High-profit spice crop with strong demand in medicinal and culinary sectors.",
    details: {
      climateSoil: "A tropical crop that prefers a warm, humid climate with partial shade, making it an excellent intercrop. It requires well-drained, fertile, organic-rich loamy or red soils with a pH of 6.0 to 6.5. Good drainage is crucial to prevent rhizome rot.",
      sowing: "Plant well-developed rhizome bits (setts) on raised beds.",
      sowingTiming: "April-May, with the onset of pre-monsoon showers.",
      dailySchedule: [
        "Month 1: Planting and mulching",
        "Month 2-5: Weeding, earthing up, and fertilizer application",
        "Month 6-8: Rhizome development. Monitor for pests and diseases.",
        "Month 9-10: Harvest when leaves turn yellow and dry.",
      ],
      irrigation: ["Requires regular watering, but avoid waterlogging. Mulching helps retain moisture."],
      fertilizer: {
        organic: "Heavy application of FYM or compost (10-12 t/acre).",
        chemical: "NPK at 75:50:50 kg/ha, with N and K applied in splits.",
      },
      pestDisease: [
        { name: "Rhizome rot", control: "Ensure good drainage, treat seed rhizomes with fungicide." },
        { name: "Shoot borer", control: "Remove affected shoots; apply recommended insecticides if severe." },
      ],
      profitTips: ["Intercrop with coconut or arecanut for additional income.", "Process into dry ginger (sonth) or powder for higher value.", "Use disease-free planting material."],
      expectedYieldKgPerAcre: 6000,
    },
  },

  {
    id: "papaya",
    name: "Papaya",
    suitableSoil: ["Sandy loam", "Loam", "Alluvial", "Red"],
    suitableSeason: ["All-year", "Summer", "Rabi"],
    states: ["Andhra Pradesh", "Tamil Nadu", "Karnataka"],
    profitPerAcre: 130000,
    durationDays: "10-14 months to first harvest",
    water: "Medium",
    demand: "Very High",
    reason: "Fast-growing fruit crop with quick returns and high market demand.",
    details: {
      climateSoil: "A fast-growing tropical fruit tree that cannot tolerate frost. It requires a warm climate and well-drained, deep loamy or alluvial soils rich in organic matter. A neutral pH of 6.0 to 7.0 is best. Waterlogging is highly detrimental.",
      sowing: "Transplant 2-month-old seedlings. Maintain a 10:1 female to male plant ratio for dioecious varieties.",
      sowingTiming: "Can be planted in monsoon, autumn, and spring.",
      dailySchedule: ["Planting -> Regular irrigation & fertigation -> Fruit development -> Harvest when fruit shows yellow streaks"],
      irrigation: ["Drip irrigation is ideal. Water requirement is high during fruit development."],
      fertilizer: {
        organic: "Apply compost/FYM in pits before planting.",
        chemical: "Apply NPK regularly (e.g., 250:250:500 g/plant/year) in split doses.",
      },
      pestDisease: [
        { name: "Papaya ring spot virus", control: "Use resistant varieties, control aphid vectors." },
        { name: "Foot rot", control: "Ensure good drainage and drench with metalaxyl." },
      ],
      profitTips: ["Select gynodioecious varieties like 'Red Lady' to ensure fruit on every plant.", "Tap latex for papain production for extra income.", "Proper packing is crucial to avoid post-harvest losses."],
      expectedYieldKgPerAcre: 25000,
    },
  },

  {
    id: "mango",
    name: "Mango",
    suitableSoil: ["Alluvial", "Loam", "Red", "Laterite", "Sandy loam"],
    suitableSeason: ["All-year (plantation)"],
    states: ["Andhra Pradesh", "Karnataka", "Tamil Nadu", "Telangana", "Kerala"],
    profitPerAcre: 100000,
    durationDays: "4-5 years to bearing",
    water: "Medium",
    demand: "Very High",
    reason: "King of fruits with immense domestic and export demand. Long-term profitable asset.",
    details: {
      climateSoil: "A tropical and subtropical fruit tree that requires a climate with a distinct dry season for good flowering. It thrives in deep, well-drained alluvial, loamy, or red soils. It is sensitive to frost, especially when young.",
      sowing: "Plant grafts of desired varieties. Spacing varies from 10x10m (traditional) to 5x5m (high density).",
      sowingTiming: "Monsoon season (June-August) is ideal for planting.",
      dailySchedule: ["Planting -> Young plant care -> Pruning and training -> Manuring and irrigation -> Flowering and fruit set -> Plant protection -> Harvest"],
      irrigation: ["Irrigate young plants regularly. For bearing trees, irrigate after fruit set until maturity."],
      fertilizer: {
        organic: "Apply 25-50 kg of FYM per tree annually.",
        chemical: "Fertilizer dose depends on the age of the tree. Bearing trees require higher P and K.",
      },
      pestDisease: [
        { name: "Mango hopper", control: "Spray insecticides at the time of panicle emergence." },
        { name: "Powdery mildew", control: "Spray wettable sulphur or other recommended fungicides." },
      ],
      profitTips: ["Choose varieties based on regional suitability and market demand (e.g., Alphonso, Kesar).", "Adopt high-density planting for early and higher returns.", "Explore export markets for premium prices."],
      expectedYieldKgPerAcre: 4000,
    },
  },

  {
    id: "guava",
    name: "Guava",
    suitableSoil: ["Loam", "Clay", "Alluvial", "Red", "Black"],
    suitableSeason: ["All-year (plantation)"],
    states: ["Tamil Nadu", "Andhra Pradesh", "Karnataka"],
    profitPerAcre: 95000,
    durationDays: "2-3 years to bearing",
    water: "Low to Medium",
    demand: "Very High",
    reason: "Hardy, productive fruit crop with good returns and suitability to a wide range of soils.",
    details: {
      climateSoil: "A hardy fruit tree that thrives in both tropical and subtropical climates. It is highly adaptable and can grow in a wide range of soils, from heavy clay to light sandy soils. It is also tolerant to a fair degree of drought and soil salinity.",
      sowing: "Planting of layers or grafts is recommended. Spacing of 6x6m is common.",
      sowingTiming: "Monsoon planting is preferred.",
      dailySchedule: ["Planting -> Training and pruning -> Manuring -> Irrigation -> Crop regulation for winter crop -> Harvest"],
      irrigation: ["Irrigate during dry periods, especially for young plants and during fruit development."],
      fertilizer: {
        organic: "Apply 10-15 kg FYM per plant per year.",
        chemical: "Apply NPK based on soil tests. Guava responds well to fertilizers.",
      },
      pestDisease: [
        { name: "Fruit fly", control: "Use pheromone traps, cover fruits with paper bags." },
        { name: "Wilt", control: "Maintain soil health, drench with fungicides, use tolerant rootstocks." },
      ],
      profitTips: ["Winter season crop is of better quality and fetches higher prices.", "High-density planting with varieties like 'Arka Amulya' can boost profits.", "Processing into jelly and juice adds value."],
      expectedYieldKgPerAcre: 16000,
    },
  },

  {
    id: "lentil",
    name: "Lentil (Masur)",
    suitableSoil: ["Loam", "Alluvial", "Clay loam", "Black"],
    suitableSeason: ["Rabi"],
    states: ["Tamil Nadu", "Kerala", "Karnataka"],
    profitPerAcre: 25000,
    durationDays: "110-130",
    water: "Low",
    demand: "Very High",
    reason: "Important Rabi pulse crop, requires less water and improves soil fertility.",
    details: {
      climateSoil: "A cool-season pulse crop grown in the Rabi season. It requires a cool and dry climate for optimal growth. Well-drained, light to medium textured loamy or alluvial soils are ideal. It can be grown on residual moisture after the rice harvest.",
      sowing: "Sow using a seed drill for uniform stand. Seed rate is 40-60 kg/ha.",
      sowingTiming: "End of October to mid-November.",
      dailySchedule: ["Sowing -> Weed control (critical in first 45 days) -> One irrigation if needed -> Pest monitoring -> Harvest when pods are brown"],
      irrigation: ["Mostly grown as a rainfed crop. One pre-sowing irrigation or one at flowering stage if winter rains fail."],
      fertilizer: {
        organic: "Treat seeds with Rhizobium culture.",
        chemical: "Starter dose of N (15-20 kg/ha) and P (40-60 kg/ha).",
      },
      pestDisease: [
        { name: "Wilt and Rust", control: "Use resistant varieties, seed treatment." },
        { name: "Pod borer", control: "Spray recommended insecticides at the flowering/podding stage." },
      ],
      profitTips: ["Good for crop rotation with rice.", "Use of weedicides can save labor costs and improve yield.", "Sell as split lentil (dal) for better returns."],
      expectedYieldKgPerAcre: 800,
    },
  },

  {
    id: "cabbage",
    name: "Cabbage",
    suitableSoil: ["Sandy loam", "Clay loam", "Loam", "Alluvial"],
    suitableSeason: ["Rabi"],
    states: ["Karnataka", "Tamil Nadu", "Andhra Pradesh"],
    profitPerAcre: 75000,
    durationDays: "80-120",
    water: "Medium",
    demand: "Very High",
    reason: "Popular winter vegetable with a short duration and good market price.",
    details: {
      climateSoil: "A cool-season vegetable that forms the best heads in a cool, moist climate. It thrives in well-drained sandy loam to clay loam soils that are rich in organic matter. Consistent moisture is key to preventing heads from splitting.",
      sowing: "Transplant 4-6 week old seedlings. Spacing 45x45 cm or 60x45 cm.",
      sowingTiming: "September-October for the main winter crop.",
      dailySchedule: ["Nursery -> Transplanting -> Irrigation and top dressing -> Head formation -> Harvest when heads are firm and compact"],
      irrigation: ["Maintain uniform soil moisture. Water stress can cause heads to split."],
      fertilizer: {
        organic: "Apply 8-10 tons/acre of FYM.",
        chemical: "NPK at 120:60:60 kg/ha. Apply N in split doses.",
      },
      pestDisease: [
        { name: "Diamondback moth", control: "Use biopesticides like Bt, pheromone traps." },
        { name: "Black rot", control: "Use certified disease-free seeds, crop rotation." },
      ],
      profitTips: ["Select hybrid varieties for uniform size and maturity.", "Avoid glut periods in the market by adjusting planting time.", "Intercrop with quick-growing crops like radish."],
      expectedYieldKgPerAcre: 12000,
    },
  },

  {
    id: "cauliflower",
    name: "Cauliflower",
    suitableSoil: ["Loam", "Sandy loam", "Alluvial"],
    suitableSeason: ["Rabi"],
    states: ["Karnataka", "Tamil Nadu"],
    profitPerAcre: 80000,
    durationDays: "90-120",
    water: "Medium",
    demand: "Very High",
    reason: "High-value winter vegetable with strong demand in both household and food service industries.",
    details: {
      climateSoil: "A cool-season crop that is very sensitive to temperature; it requires a cool and moist climate for curd development. Fertile, well-drained loamy or sandy loam soils are best. Deficiencies in Boron and Molybdenum are common.",
      sowing: "Transplant seedlings. Variety selection is key for maturity time.",
      sowingTiming: "Planting time depends on the variety (early, mid, late season). Main season is Sept-Nov.",
      dailySchedule: ["Nursery -> Transplanting -> Regular irrigation -> Blanching (covering curd with leaves) -> Harvest when curd is compact"],
      irrigation: ["Requires a continuous supply of moisture. Drip irrigation is beneficial."],
      fertilizer: {
        organic: "Incorporate 10-15 tons/acre of FYM.",
        chemical: "NPK at 120:80:80 kg/ha. Boron and Molybdenum are important micronutrients.",
      },
      pestDisease: [
        { name: "Aphids", control: "Spray neem oil or imidacloprid." },
        { name: "Downy mildew", control: "Spray Mancozeb or Metalaxyl." },
      ],
      profitTips: ["Blanching improves curd quality and fetches a better price.", "Choose the right variety for the right season to avoid crop failure.", "Staggered planting can ensure a continuous supply to the market."],
      expectedYieldKgPerAcre: 10000,
    },
  },

  {
    id: "okra",
    name: "Okra (Lady's Finger)",
    suitableSoil: ["Sandy loam", "Loam", "Red", "Alluvial"],
    suitableSeason: ["Summer", "Kharif"],
    states: ["Andhra Pradesh", "Tamil Nadu", "Karnataka", "Telangana"],
    profitPerAcre: 60000,
    durationDays: "90-100 (multiple pickings)",
    water: "Medium",
    demand: "Very High",
    reason: "Fast-growing, high-yielding vegetable with a long harvest period and stable demand.",
    details: {
      climateSoil: "A warm-season vegetable that loves sunshine and cannot tolerate frost. It grows best in well-drained sandy loam and loamy soils with a good amount of organic matter. A soil pH of 6.0 to 6.8 is ideal.",
      sowing: "Direct sowing of seeds. Soak seeds overnight for better germination. Spacing 45x30 cm.",
      sowingTiming: "February-March for summer crop, June-July for Kharif crop.",
      dailySchedule: ["Sowing -> Thinning -> Weeding and earthing up -> Top dressing -> Start harvesting 45-50 days after sowing -> Pick every 2-3 days"],
      irrigation: ["Irrigate before sowing, followed by regular watering every 4-7 days depending on the season."],
      fertilizer: {
        organic: "Apply 8-10 tons/acre of FYM.",
        chemical: "NPK at 100:60:60 kg/ha. Apply N in 2-3 splits.",
      },
      pestDisease: [
        { name: "Yellow Vein Mosaic Virus", control: "Use resistant varieties, control whitefly vector." },
        { name: "Fruit borer", control: "Remove and destroy affected fruits, spray recommended insecticides." },
      ],
      profitTips: ["Harvest young, tender pods to get the best market price.", "Use hybrid seeds for higher yield and disease resistance.", "Grading pods by size can increase profitability."],
      expectedYieldKgPerAcre: 4000,
    },
  },

  {
    id: "brinjal",
    name: "Brinjal (Eggplant)",
    suitableSoil: ["Loam", "Clay loam", "Sandy loam", "Black"],
    suitableSeason: ["Kharif", "Rabi", "Summer"],
    states: ["Tamil Nadu", "Karnataka", "Andhra Pradesh"],
    profitPerAcre: 70000,
    durationDays: "120-150 (multiple pickings)",
    water: "Medium",
    demand: "Very High",
    reason: "Versatile vegetable that can be grown year-round, providing a steady income stream.",
    details: {
      climateSoil: "A warm-season crop that can be grown year-round in many parts of South India. It requires a long, warm growing season and thrives in well-drained, fertile loamy or sandy loam soils. It is relatively hardy but susceptible to frost.",
      sowing: "Transplant 4-6 week old seedlings. Spacing depends on the variety's growth habit.",
      sowingTiming: "Can be grown in all three seasons, depending on the region.",
      dailySchedule: ["Nursery -> Transplanting -> Irrigation and fertilizer application -> Pest and disease management -> Harvesting starts 60-70 days after transplanting"],
      irrigation: ["Requires regular irrigation, especially during flowering and fruit development."],
      fertilizer: {
        organic: "Apply 10 tons/acre of FYM.",
        chemical: "NPK at 120:60:60 kg/ha. Top dress with N during the long harvest period.",
      },
      pestDisease: [
        { name: "Fruit and Shoot Borer", control: "Use pheromone traps, remove affected parts, spray insecticides." },
        { name: "Wilt", control: "Use resistant varieties, crop rotation, soil drenching with fungicides." },
      ],
      profitTips: ["Choose varieties (color, shape, size) based on local market preferences.", "Staking can improve fruit quality and make harvesting easier.", "Integrated Pest Management (IPM) is crucial to manage borers effectively."],
      expectedYieldKgPerAcre: 10000,
    },
  },

  {
    id: "pomegranate",
    name: "Pomegranate",
    suitableSoil: ["Loam", "Sandy", "Alluvial", "Red", "Laterite"],
    suitableSeason: ["All-year (plantation)"],
    states: ["Karnataka", "Andhra Pradesh", "Telangana"],
    profitPerAcre: 200000,
    durationDays: "3 years to bearing",
    water: "Low",
    demand: "Very High",
    reason: "Drought-tolerant, high-value fruit with excellent export potential and health benefits.",
    details: {
      climateSoil: "A highly profitable fruit crop suited to semi-arid climates. It is drought-tolerant and can grow in a wide range of soils, from sandy to loamy, but prefers deep, well-drained soils. It has good tolerance to soil salinity.",
      sowing: "Planting of air-layers or cuttings from known high-yielding plants. High-density planting is common.",
      sowingTiming: "Planting is usually done in monsoon or spring.",
      dailySchedule: ["Planting -> Training and pruning -> Manuring and fertigation -> Flower regulation (Bahar treatment) -> Fruit protection -> Harvest"],
      irrigation: ["Drip irrigation is essential for high yield and quality. Water requirement is critical during fruit development."],
      fertilizer: {
        organic: "Heavy application of FYM (20-25 kg/plant) is recommended.",
        chemical: "Fertigation with NPK based on growth stage.",
      },
      pestDisease: [
        { name: "Bacterial Blight", control: "Use disease-free planting material, spray bactericides." },
        { name: "Fruit Borer (Anar Butterfly)", control: "Bagging of fruits, regular sprays of recommended insecticides." },
      ],
      profitTips: ["Focus on producing high-quality fruits for export markets.", "Varieties like 'Bhagwa' are in high demand.", "Post-harvest management and cold storage are key to realizing high profits."],
      expectedYieldKgPerAcre: 7000,
    },
  },

  {
    id: "cashew",
    name: "Cashew",
    suitableSoil: ["Red", "Sandy loam", "Laterite"],
    suitableSeason: ["All-year (plantation)"],
    states: ["Kerala", "Tamil Nadu", "Karnataka", "Andhra Pradesh"],
    profitPerAcre: 65000,
    durationDays: "3-4 years to bearing",
    water: "Low",
    demand: "Very High",
    reason: "Hardy, drought-resistant plantation crop for coastal and marginal lands with high-value nuts.",
    details: {
      climateSoil: "A hardy, drought-resistant tree that thrives in warm and humid coastal climates. It is well-suited for marginal lands and grows best in well-drained sandy, red, or laterite soils. It cannot withstand frost.",
      sowing: "Planting of softwood grafts of high-yielding varieties is recommended.",
      sowingTiming: "June-August is the best time for planting.",
      dailySchedule: ["Planting -> Weed control and mulching in young orchards -> Pruning -> Manuring -> Harvest of nuts when apples fall"],
      irrigation: ["Mostly grown rainfed. Protective irrigation during establishment and flowering can boost yield."],
      fertilizer: {
        organic: "Apply compost or FYM in the planting pits.",
        chemical: "Apply NPK (e.g., 500:125:125 g/plant/year for adult trees) in two splits.",
      },
      pestDisease: [
        { name: "Tea Mosquito Bug", control: "Timely sprays of recommended insecticides during flushing and flowering." },
        { name: "Stem and Root Borer", control: "Field sanitation, remove and burn affected trees." },
      ],
      profitTips: ["Use of high-yielding varieties can double the income.", "Processing of raw nuts into kernels fetches a much higher price.", "Cashew apple can be used to make juice and other value-added products."],
      expectedYieldKgPerAcre: 400,
    },
  },

  {
    id: "blackpepper",
    name: "Black Pepper",
    suitableSoil: ["Loam", "Red", "Laterite"],
    suitableSeason: ["All-year (plantation)"],
    states: ["Kerala", "Karnataka"],
    profitPerAcre: 120000,
    durationDays: "3-4 years to bearing",
    water: "High",
    demand: "Very High",
    reason: "'King of Spices' with high commercial value, suitable for intercropping in plantations.",
    details: {
      climateSoil: "The 'King of Spices' requires a hot, humid climate with abundant rainfall and partial shade. It thrives in well-drained, humus-rich loamy, red, or laterite soils, typical of the Western Ghats. It is grown as a vine on support trees.",
      sowing: "Propagated through cuttings. Grown as a vine on living (e.g., Erythrina) or non-living standards.",
      sowingTiming: "Planting is done with the onset of monsoon.",
      dailySchedule: ["Planting cuttings -> Training vines on support -> Manuring and mulching -> Irrigation in dry months -> Harvest when berries turn from green to yellow/orange"],
      irrigation: ["Requires regular moisture. Drip irrigation is beneficial during summer months."],
      fertilizer: {
        organic: "Apply neem cake and compost liberally.",
        chemical: "Apply NPK 100:40:140 g/vine/year in two splits.",
      },
      pestDisease: [
        { name: "Foot rot (Quick wilt)", control: "Good drainage, sanitation, drenching with fungicides." },
        { name: "Pollu beetle", control: "Spray quinalphos at the time of berry formation." },
      ],
      profitTips: ["Intercropping in coconut, coffee, and arecanut gardens is highly profitable.", "Processing into white pepper can fetch a premium price.", "Organic cultivation has high export demand."],
      expectedYieldKgPerAcre: 300,
    },
  },

  {
    id: "cardamom",
    name: "Cardamom",
    suitableSoil: ["Loam", "Forest soil", "Laterite"],
    suitableSeason: ["All-year (plantation)"],
    states: ["Kerala", "Karnataka", "Tamil Nadu"],
    profitPerAcre: 250000,
    durationDays: "3 years to bearing",
    water: "High",
    demand: "Very High",
    reason: "'Queen of Spices', a very high-value crop grown in the shade of evergreen forests.",
    details: {
      climateSoil: "The 'Queen of Spices' is a shade-loving plant that grows in the cool, humid understory of evergreen forests. It requires humus-rich, well-drained forest loamy or laterite soils with a slightly acidic pH. High rainfall is essential.",
      sowing: "Propagated from suckers or tissue-cultured plantlets.",
      sowingTiming: "Planting is done in June-July.",
      dailySchedule: ["Planting -> Shade regulation -> Weeding and mulching -> Irrigation -> Manuring -> Harvest of mature capsules"],
      irrigation: ["Requires high moisture. Sprinkler or drip irrigation is necessary during the dry season."],
      fertilizer: {
        organic: "Heavy mulching and application of organic manures are essential.",
        chemical: "NPK at 75:75:150 kg/ha per year in split applications.",
      },
      pestDisease: [
        { name: "Katte or Mosaic disease", control: "Uproot and destroy affected plants, control aphid vectors." },
        { name: "Thrips", control: "Spray recommended insecticides during flowering." },
      ],
      profitTips: ["High-quality curing and grading of capsules are crucial for getting a high price.", "Organic cardamom has a huge premium in the export market.", "Replanting old, unproductive plantations with high-yielding varieties is key."],
      expectedYieldKgPerAcre: 150,
    },
  },

  {
    id: "arecanut",
    name: "Arecanut (Betel Nut)",
    suitableSoil: ["Loam", "Red", "Laterite"],
    suitableSeason: ["All-year (plantation)"],
    states: ["Karnataka", "Kerala", "Tamil Nadu"],
    profitPerAcre: 180000,
    durationDays: "5-7 years to bearing",
    water: "High",
    demand: "Very High",
    reason: "Commercially important plantation crop with steady demand, allows for profitable intercropping.",
    details: {
      climateSoil: "A tropical palm that requires a humid climate with well-distributed rainfall. It grows best in deep, well-drained loamy, red, or laterite soils. It is often grown in valleys and areas with good water availability.",
      sowing: "Seedlings are raised in a nursery and transplanted to the main field.",
      sowingTiming: "Planting is done during the monsoon season.",
      dailySchedule: ["Planting -> Regular irrigation -> Manuring -> Intercultivation -> Harvest of ripe bunches"],
      irrigation: ["Requires regular irrigation, especially in the initial years and during summer. Drip or sprinkler systems are used."],
      fertilizer: {
        organic: "Apply 12 kg each of green leaf and compost per palm per year.",
        chemical: "NPK at 100:40:140 g/palm/year.",
      },
      pestDisease: [
        { name: "Fruit rot (Koleroga)", control: "Prophylactic sprays of Bordeaux mixture before monsoon." },
        { name: "Yellow leaf disease", control: "Manage soil acidity and improve drainage. No definitive cure." },
      ],
      profitTips: ["Intercrop with banana, pepper, or cocoa in the initial years to get early returns.", "Processing of tender nuts (kalipak) or ripe nuts (chali) depends on market preference.", "High-density planting can increase productivity."],
      expectedYieldKgPerAcre: 1200,
    },
  },

  {
    id: "marigold",
    name: "Marigold",
    suitableSoil: ["Sandy loam", "Loam", "Red", "Alluvial"],
    suitableSeason: ["Kharif", "Rabi", "Summer"],
    states: ["Karnataka", "Tamil Nadu", "Andhra Pradesh", "Telangana"],
    profitPerAcre: 60000,
    durationDays: "60-90",
    water: "Medium",
    demand: "Very High",
    reason: "Short-duration flower crop with constant demand for festivals, decorations, and pigment extraction.",
    details: {
      climateSoil: "A hardy and versatile flower that grows well in a mild climate with plenty of sun. It can be cultivated in a wide range of soils, but fertile, well-drained sandy loam or loamy soils are ideal for commercial cultivation.",
      sowing: "Transplant 3-4 week old seedlings. Spacing depends on the type (African vs. French).",
      sowingTiming: "Can be grown year-round. Main seasons are Kharif and Rabi.",
      dailySchedule: ["Nursery -> Transplanting -> Pinching (for bushy growth) -> Irrigation and manuring -> Harvesting of fully opened flowers"],
      irrigation: ["Requires regular irrigation. Avoid water stress during flowering."],
      fertilizer: {
        organic: "Incorporate 8-10 tons/acre of FYM.",
        chemical: "NPK at 80:80:80 kg/ha.",
      },
      pestDisease: [
        { name: "Wilt and Powdery Mildew", control: "Good drainage, spray fungicides." },
        { name: "Spider mites", control: "Spray acaricides or horticultural soap." },
      ],
      profitTips: ["Staggered planting ensures a continuous supply for the market.", "Target festival seasons like Dussehra and Diwali for peak prices.", "Varieties rich in lutein are in demand for the poultry feed industry."],
      expectedYieldKgPerAcre: 5000,
    },
  },

  {
    id: "jasmine",
    name: "Jasmine",
    suitableSoil: ["Loam", "Red", "Sandy loam", "Alluvial"],
    suitableSeason: ["All-year (plantation)"],
    states: ["Tamil Nadu", "Karnataka", "Andhra Pradesh"],
    profitPerAcre: 90000,
    durationDays: "Perennial, bearing from 2nd year",
    water: "Medium",
    demand: "Very High",
    reason: "Highly profitable commercial flower crop, with demand for fresh flowers and oil extraction.",
    details: {
      climateSoil: "A perennial flowering shrub that requires a warm, tropical climate with ample sunshine. It thrives in well-drained, fertile soils like sandy loam or red loam. Pruning is a critical practice to encourage new growth and flowers.",
      sowing: "Propagated by cuttings. Planted in pits at a spacing of 1.5x1.5m.",
      sowingTiming: "Planting is done from June to November.",
      dailySchedule: ["Planting -> Training and pruning (critical for yield) -> Manuring and irrigation -> Daily harvesting of unopened buds in the early morning"],
      irrigation: ["Regular irrigation is needed, especially during the flowering season."],
      fertilizer: {
        organic: "Apply 10 kg of FYM per plant per year.",
        chemical: "NPK at 60:120:120 g/plant/year, applied after annual pruning.",
      },
      pestDisease: [
        { name: "Bud worm", control: "Spray insecticides to protect flower buds." },
        { name: "Root rot", control: "Ensure good drainage and drench with copper oxychloride." },
      ],
      profitTips: ["Varieties like 'Madurai Malli' (Jasminum sambac) have a GI tag and fetch premium prices.", "Oil extraction for the perfume industry is a major value-addition opportunity.", "Pruning time and method directly influence the flowering season and yield."],
      expectedYieldKgPerAcre: 4000,
    },
  },

  {
    id: "watermelon",
    name: "Watermelon",
    suitableSoil: ["Sandy", "Sandy loam", "Loam", "Alluvial"],
    suitableSeason: ["Summer"],
    states: ["Andhra Pradesh", "Tamil Nadu", "Karnataka", "Telangana"],
    profitPerAcre: 55000,
    durationDays: "80-100",
    water: "Medium",
    demand: "Very High",
    reason: "Popular summer fruit with a short duration and good returns, especially in riverbed cultivation.",
    details: {
      climateSoil: "A classic summer fruit that requires a hot, dry climate and plenty of sunshine for high sugar content. It grows best in well-drained, sandy or sandy loam soils, making it ideal for riverbed cultivation.",
      sowing: "Direct sowing of seeds in pits or on raised beds. Seed rate 1-1.5 kg/acre.",
      sowingTiming: "December to February for the main summer crop.",
      dailySchedule: ["Sowing -> Vine training -> Irrigation and fertilization -> Pollination management -> Harvest when tendril near fruit stalk dries up"],
      irrigation: ["Drip irrigation is highly efficient. Water is critical during fruit development, but should be reduced before harvesting to improve sweetness."],
      fertilizer: {
        organic: "Apply 8-10 tons/acre of FYM.",
        chemical: "NPK at 100:60:80 kg/ha. Higher potassium improves fruit quality.",
      },
      pestDisease: [
        { name: "Fruit fly", control: "Use pheromone traps, remove and destroy infested fruits." },
        { name: "Downy and Powdery Mildew", control: "Spray appropriate fungicides." },
      ],
      profitTips: ["Icebox (small, personal-sized) varieties are gaining popularity in urban markets.", "Mulching with plastic sheets conserves moisture, controls weeds, and results in cleaner fruits.", "Ensure pollination by keeping bee-hives near the field."],
      expectedYieldKgPerAcre: 10000,
    },
  },

  {
    id: "muskmelon",
    name: "Muskmelon",
    suitableSoil: ["Sandy loam", "Loam", "Alluvial"],
    suitableSeason: ["Summer", "Zaid"],
    states: ["Andhra Pradesh", "Tamil Nadu", "Karnataka"],
    profitPerAcre: 65000,
    durationDays: "70-90",
    water: "Medium",
    demand: "Very High",
    reason: "Quick-growing, high-value summer fruit with good demand.",
    details: {
      climateSoil: "This fruit develops the best flavor and sweetness in a hot, dry climate with low humidity. It prefers well-drained, fertile loamy or alluvial soils with a neutral pH of 6.0 to 7.0. High humidity can increase disease incidence.",
      sowing: "Direct sowing of seeds on raised beds. Spacing 1.5-2.0 m between rows.",
      sowingTiming: "November to February.",
      dailySchedule: ["Sowing -> Irrigation -> Weed control -> Vine training -> Fruit development -> Harvest at 'full slip' stage"],
      irrigation: ["Drip irrigation is recommended. Stop irrigation 3-6 days before harvest to increase sweetness."],
      fertilizer: {
        organic: "Apply 6-8 tons/acre of FYM.",
        chemical: "NPK at 100:60:80 kg/ha. Foliar sprays of micronutrients can be beneficial.",
      },
      pestDisease: [
        { name: "Fruit fly", control: "Use bait traps, cover developing fruits." },
        { name: "Fusarium wilt", control: "Use resistant varieties, crop rotation." },
      ],
      profitTips: ["Hybrid varieties offer higher yield and better quality.", "Harvesting at the right stage of maturity is crucial for flavor and aroma.", "Netting on the fruit surface is a good indicator of maturity for many varieties."],
      expectedYieldKgPerAcre: 8000,
    },
  },

  {
    id: "clusterbean",
    name: "Cluster Bean (Guar)",
    suitableSoil: ["Sandy", "Sandy loam", "Loam"],
    suitableSeason: ["Kharif", "Summer"],
    states: ["Andhra Pradesh", "Telangana", "Tamil Nadu"],
    profitPerAcre: 20000,
    durationDays: "80-100",
    water: "Low",
    demand: "High",
    reason: "Extremely drought-tolerant legume, valuable for its vegetable pods and industrial gum (guar gum).",
    details: {
      climateSoil: "An extremely hardy and drought-tolerant legume crop, well-suited for arid and semi-arid regions. It thrives in well-drained sandy and sandy-loam soils and can tolerate a fair degree of salinity.",
      sowing: "Sow with the onset of monsoon. Seed rate 15-20 kg/ha.",
      sowingTiming: "June-July for Kharif, February-March for summer crop.",
      dailySchedule: ["Sowing -> Thinning -> One or two weedings -> Harvest tender pods for vegetable, or harvest whole plant for gum when mature"],
      irrigation: ["Mostly grown as a rainfed crop. One or two irrigations can boost yield in case of a dry spell."],
      fertilizer: {
        organic: "Seed inoculation with Rhizobium is beneficial.",
        chemical: "Low requirement. A starter dose of N (20 kg/ha) and P (40 kg/ha) is sufficient.",
      },
      pestDisease: [
        { name: "Bacterial blight", control: "Use resistant varieties, seed treatment with streptocycline." },
        { name: "Jassids and Aphids", control: "Spray neem-based pesticides." },
      ],
      profitTips: ["The price of guar seed is volatile and linked to the oil and gas industry demand for guar gum.", "Growing for vegetable purposes provides a more stable, albeit lower, income.", "Improves soil fertility for the succeeding crop."],
      expectedYieldKgPerAcre: 500,
    },
  },
];

// Basic state→district mapping (small sample)
const STATE_DISTRICT_MAP: { [key: string]: string[] } = {
  "Tamil Nadu": [
    "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kanchipuram", "Kanyakumari", "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem", "Sivaganga", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"
  ],
  Karnataka: [
    "Bagalkot", "Ballari (Bellary)", "Belagavi (Belgaum)", "Bengaluru (Bangalore) Rural", "Bengaluru (Bangalore) Urban", "Bidar", "Chamarajanagar", "Chikkaballapur", "Chikkamagaluru (Chikmagalur)", "Chitradurga", "Dakshina Kannada", "Davanagere", "Dharwad", "Gadag", "Hassan", "Haveri", "Kalaburagi (Gulbarga)", "Kodagu", "Kolar", "Koppal", "Mandya", "Mysuru (Mysore)", "Raichur", "Ramanagara", "Shivamogga (Shimoga)", "Tumakuru (Tumkur)", "Udupi", "Uttara Kannada", "Vijayapura (Bijapur)", "Yadgir"
  ],
  Kerala: [
    "Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod", "Kollam", "Kottayam", "Kozhikode", "Malappuram", "Palakkad", "Pathanamthitta", "Thiruvananthapuram", "Thrissur", "Wayanad"
  ],
  "Andhra Pradesh": [
    "Alluri Sitharama Raju", "Anakapalli", "Ananthapuramu", "Annamayya", "Bapatla", "Chittoor", "Dr. B.R. Ambedkar Konaseema", "East Godavari", "Eluru", "Guntur", "Kakinada", "Krishna", "Kurnool", "Nandyal", "NTR", "Palnadu", "Parvathipuram Manyam", "Prakasam", "Srikakulam", "Sri Potti Sriramulu Nellore", "Sri Sathya Sai", "Tirupati", "Visakhapatnam", "Vizianagaram", "West Godavari", "YSR"
  ],
  Telangana: [
    "Adilabad", "Bhadradri Kothagudem", "Hanumakonda", "Hyderabad", "Jagtial", "Jangaon", "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam", "Komaram Bheem", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak", "Medchal-Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal", "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Ranga Reddy", "Sangareddy", "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal", "Yadadri Bhuvanagiri"
  ],
};

export default function IndexScreen() {
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [soil, setSoil] = useState("");
  const [season, setSeason] = useState("");
  const [acres, setAcres] = useState("");
  
  // New state to hold categorized results
  const [perfectMatches, setPerfectMatches] = useState<Crop[]>([]);
  const [strongSuggestions, setStrongSuggestions] = useState<Crop[]>([]);
  const [openCrop, setOpenCrop] = useState<Crop | null>(null);
  const [loading, setLoading] = useState(false);

  function handleRecommend() {
    if (!state || !district || !soil || !season || !acres) {
      Alert.alert("Missing Information", "Please fill in all fields to get recommendations.");
      return;
    }
    setPerfectMatches([]);
    setStrongSuggestions([]);
    setLoading(true);

    const numericAcres = parseFloat(acres) || 0;
    
    // --- New Scoring Logic ---
    const scoredCrops = CROP_DB.map((c: Crop) => {
      let score = 0;
      const reasons = [];

      // Match criteria
      const soilMatch = c.suitableSoil.map((s) => s.toLowerCase()).includes(soil.toLowerCase());
      const seasonMatch = c.suitableSeason.map((s) => s.toLowerCase()).includes(season.toLowerCase());
      const stateMatch = c.states.includes(state);

      if (soilMatch) {
        score += 3; // High weight for soil
        reasons.push(`thrives in ${soil} soil`);
      }
      if (seasonMatch) {
        score += 3; // High weight for season
        reasons.push(`grows well in the ${season} season`);
      }
      if (stateMatch) {
        score += 4; // Highest weight for being ideal for the state
        reasons.push(`is recommended for ${state}`);
      }

      // --- New, more detailed personalized reason logic ---
      let personalReason = "";
      if (stateMatch && soilMatch && seasonMatch) {
        personalReason = `For your farm in ${district}, ${state}, ${c.name} is an outstanding choice. It's perfectly suited for the ${season} season and thrives in your ${soil} soil. As a crop highly recommended for ${state}, it promises a strong yield. It has a ${c.water.toLowerCase()} water requirement and a cultivation cycle of ${c.durationDays} days. Given its ${c.demand.toLowerCase()} market demand and excellent profitability of ₹${c.profitPerAcre.toLocaleString()}/acre, it represents a secure and lucrative option.`;
      } else {
        const parts: string[] = [];
        if (soilMatch) parts.push(`it is well-suited to your ${soil} soil`);
        if (seasonMatch) parts.push(`it grows well in the ${season} season`);
        if (stateMatch) parts.push(`it is recommended for ${state}`);

        let explanation = `While not a perfect match on all criteria, ${c.name} is a strong candidate for your farm in ${district}. We recommend it because ${parts.join(' and ')}.`;
        if (parts.length === 0) {
          explanation = c.reason; // Fallback to the generic reason if no direct matches.
        }
        personalReason = `${explanation} It has a ${c.water.toLowerCase()} water requirement, a duration of ${c.durationDays} days, and ${c.demand.toLowerCase()} demand, making it a viable option to consider.`;
      }

      return {
        ...c,
        suitabilityScore: score,
        personalizedReason: personalReason,
        estimatedTotalProfit: Math.round(c.profitPerAcre * numericAcres),
        estimatedTotalYieldKg: Math.round((c.details.expectedYieldKgPerAcre || 0) * numericAcres),
        soilMatch,
        seasonMatch,
      };
    });

    // Sort all crops by suitability score, then by profit
    const sortedCrops = scoredCrops.sort((a, b) => {
      if (a.suitabilityScore !== b.suitabilityScore) {
        return b.suitabilityScore - a.suitabilityScore;
      }
      return b.profitPerAcre - a.profitPerAcre;
    });

    // --- Corrected Filtering and Categorization Logic ---
    // 1. Get all high-scoring suggestions first (score >= 7 and matches state).
    let topSuggestions = sortedCrops.filter(c => c.suitabilityScore! >= 7 && c.states.includes(state));

    // 2. If no state-specific high-scorers are found, fall back to the highest-scoring crops overall.
    if (topSuggestions.length === 0) {
      topSuggestions = sortedCrops.filter(c => c.suitabilityScore! > 0);
    }

    // 3. Partition the results into "perfect" and "strong" for display.
    const perfect = topSuggestions.filter(c => c.suitabilityScore === 10);
    const strong = topSuggestions.filter(c => c.suitabilityScore! < 10);

    // Simulate a short delay for a better UX
    setTimeout(() => {
      setPerfectMatches(perfect);
      setStrongSuggestions(strong.slice(0, 5)); // Show up to 5 strong suggestions
      setLoading(false);
    }, 500);
  }

  const MatchBreakdown: React.FC<{ crop: ScoredCrop }> = ({ crop }) => {
    const stateMatch = crop.states.includes(state);
    return (
      <View style={styles.breakdownContainer}>
        <View style={styles.breakdownItem}>
          <Text style={styles.breakdownIcon}>{stateMatch ? '✅' : '❌'}</Text>
          <Text style={styles.breakdownText}>State Match</Text>
        </View>
        <View style={styles.breakdownItem}>
          <Text style={styles.breakdownIcon}>{crop.soilMatch ? '✅' : '❌'}</Text>
          <Text style={styles.breakdownText}>Soil Match</Text>
        </View>
        <View style={styles.breakdownItem}>
          <Text style={styles.breakdownIcon}>{crop.seasonMatch ? '✅' : '❌'}</Text>
          <Text style={styles.breakdownText}>Season Match</Text>
        </View>
      </View>
    );
  };

  const renderCropCard = (c: ScoredCrop, isPerfectMatch: boolean) => (
    <View key={c.id} style={[styles.card, isPerfectMatch && styles.perfectMatchCard]}>
      <View style={styles.cardHeader}>
        <Text style={styles.cropTitle}>{c.name}</Text>
        <View style={styles.profitContainer}>
          <Text style={styles.suitabilityText}>{Math.round((c.suitabilityScore! / 10) * 100)}% Match</Text>
          <Text style={styles.profitText}>₹{c.profitPerAcre.toLocaleString()}/Acre</Text>
        </View>
      </View>
      <MatchBreakdown crop={c} />
      <Text style={styles.reasonText}>{c.personalizedReason}</Text>
      <TouchableOpacity style={[styles.button, styles.startBtn]} onPress={() => setOpenCrop(c)}>
        <Text style={styles.startBtnText}>View Full Guide →</Text>
      </TouchableOpacity>
    </View>
  );
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerContainer}>
          <Text style={styles.title}>🌾 THINAI 360 AI</Text>
          <Text style={styles.subtitle}>SMART FARMING STARTS FROM HERE</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.formTitle}>Enter Your Farm Details</Text>
          <Text style={styles.label}>Your Location</Text>
          <View style={styles.pickerWrap}>
            <Picker selectedValue={state} onValueChange={(v) => { setState(v); setDistrict(""); }}>
              <Picker.Item label="-- Select State --" value="" />
              {Object.keys(STATE_DISTRICT_MAP).map((st) => (
                <Picker.Item key={st} label={st} value={st} />
              ))}
            </Picker>
          </View>

          <View style={styles.pickerWrap}>
            <Picker selectedValue={district} onValueChange={(v) => setDistrict(v)} enabled={!!state}>
              <Picker.Item label="-- Select District --" value="" />
              {!!state &&
                STATE_DISTRICT_MAP[state].map((d) => <Picker.Item key={d} label={d} value={d} />)}
            </Picker>
          </View>

          <Text style={styles.label}>Soil Type</Text>
          <View style={styles.pickerWrap}>
            <Picker selectedValue={soil} onValueChange={(v) => setSoil(v)}>

              <Picker.Item label="-- Select Soil Type --" value="" />
              <Picker.Item label="Black" value="Black" />
              <Picker.Item label="Alluvial" value="Alluvial" />
              <Picker.Item label="Clay" value="Clay" />
              <Picker.Item label="Clay Loam" value="Clay loam" />
              <Picker.Item label="Laterite" value="Laterite" />
              <Picker.Item label="Loam" value="Loam" />
              <Picker.Item label="Red" value="Red" />
              <Picker.Item label="Sandy" value="Sandy" />
              <Picker.Item label="Sandy Loam" value="Sandy loam" />

            </Picker>
          </View>

          <Text style={styles.label}>Season</Text>
          <View style={styles.pickerWrap}>

            <Picker selectedValue={season} onValueChange={(v) => setSeason(v)}>
              <Picker.Item label="-- Select Crop Season --" value="" />
              <Picker.Item label="Kharif" value="Kharif" />
              <Picker.Item label="Rabi" value="Rabi" />
              <Picker.Item label="Summer" value="Summer" />
              <Picker.Item label="All-year" value="All-year" />
              <Picker.Item label="Zaid" value="Zaid" />
            </Picker>
          </View>

          <Text style={styles.label}>Land Size (acres)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="e.g., 2.5"
            value={acres}
            onChangeText={setAcres}
          />

          <View style={styles.cardButtonContainer}>
            <TouchableOpacity style={styles.recommendBtn} onPress={handleRecommend}>
              <Text style={styles.recommendBtnText}>Get Recommendations 🌿</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.resultsHeaderContainer}>
          <Text style={styles.resultsHeader}>Top Recommendations</Text>
          {loading && <ActivityIndicator color="#1b8d3b" />}
        </View>

        {loading && perfectMatches.length === 0 && strongSuggestions.length === 0 ? (
          <View />
        ) : perfectMatches.length === 0 && strongSuggestions.length === 0 ? (
          <Text style={styles.noResults}>Enter your farm details above to get crop recommendations.</Text>
        ) : (
          <>
            {perfectMatches.length > 0 && (
              <>
                <Text style={styles.resultsSubheader}>⭐ Perfect Matches (100%)</Text>
                {perfectMatches.map((c) => renderCropCard(c as ScoredCrop, true))}
              </>
            )}
            {strongSuggestions.length > 0 && (
              <>
                <Text style={styles.resultsSubheader}>👍 Strong Suggestions</Text>
                {strongSuggestions.map((c) => renderCropCard(c as ScoredCrop, false))}
              </>
            )}

          </>
        )}
        

        {/* Modal / detail */}
        <Modal visible={!!openCrop} animationType="slide" onRequestClose={() => setOpenCrop(null)}>

          <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }}>
            <ScrollView style={{ padding: 16 }} contentContainerStyle={{ paddingBottom: 40 }}>
              <TouchableOpacity onPress={() => setOpenCrop(null)} style={styles.backButton}>
                <Text style={styles.backButtonText}>← Back to Recommendations</Text>
              </TouchableOpacity>

              {openCrop && (
                <>
                  <View style={styles.detailHeader}>
                    <Image
                      source={{ uri: `https://i.imgur.com/s4aZfMh.jpg` }} // Placeholder image
                      style={styles.detailImage}
                    />
                    <Text style={styles.detailTitle}>{openCrop.name}</Text>
                  </View>

                  {/* --- New Summary Card --- */}
                  <View style={styles.summaryCard}>
                    <Text style={styles.sectionTitle}>📊 Quick Summary</Text>
                    <View style={styles.summaryGrid}>
                      <View style={styles.summaryItem}>
                        <Text style={styles.summaryLabel}>Est. Profit</Text>
                        <Text style={styles.summaryValue}>₹{openCrop.estimatedTotalProfit?.toLocaleString()}</Text>
                      </View>
                      <View style={styles.summaryItem}>
                        <Text style={styles.summaryLabel}>Est. Yield</Text>
                        <Text style={styles.summaryValue}>{openCrop.estimatedTotalYieldKg?.toLocaleString()} kg</Text>
                      </View>
                      <View style={styles.summaryItem}>
                        <Text style={styles.summaryLabel}>Duration</Text>
                        <Text style={styles.summaryValue}>{openCrop.durationDays} days</Text>
                      </View>
                      <View style={styles.summaryItem}>
                        <Text style={styles.summaryLabel}>Water Need</Text>
                        <Text style={styles.summaryValue}>{openCrop.water}</Text>
                      </View>
                    </View>
                    <Text style={styles.summaryNote}>Estimates are for your {acres} acre farm.</Text>
                  </View>

                  <View style={styles.detailCard}>
                    <Text style={styles.sectionTitle}>🌱 Climate &amp; Soil</Text>
                    <Text style={styles.detailText}>{openCrop.details.climateSoil}</Text>
                  </View>

                  <View style={styles.detailCard}>
                    <Text style={styles.sectionTitle}>🗓️ Sowing &amp; Timings</Text>
                    <Text style={styles.detailText}>{openCrop.details.sowing}</Text>
                    <Text style={[styles.detailText, { marginTop: 8, fontWeight: '600' }]}>
                      Best Time: <Text style={{ fontWeight: 'normal' }}>{openCrop.details.sowingTiming}</Text>
                    </Text>
                  </View>

                  <View style={styles.detailCard}>
                    <Text style={styles.sectionTitle}>📋 Activity Schedule</Text>
                    {openCrop.details.dailySchedule.map((t, i) => (
                      <Text key={i} style={styles.listItem}>• {t}</Text>
                    ))}
                  </View>

                  <View style={styles.detailCard}>
                    <Text style={styles.sectionTitle}>💧 Irrigation Plan</Text>
                    {openCrop.details.irrigation.map((i, idx) => (
                      <Text key={idx} style={styles.listItem}>• {i}</Text>
                    ))}
                  </View>

                  <View style={styles.detailCard}>
                    <Text style={styles.sectionTitle}>🌿 Fertilizer Plan</Text>
                    <Text style={styles.subSectionTitle}>Organic:</Text>
                    <Text style={styles.detailText}>{openCrop.details.fertilizer?.organic}</Text>
                    <Text style={styles.subSectionTitle}>Chemical / Inorganic:</Text>
                    <Text style={styles.detailText}>{openCrop.details.fertilizer?.chemical}</Text>
                  </View>

                  <View style={styles.detailCard}>
                    <Text style={styles.sectionTitle}>🐞 Pest &amp; Disease</Text>
                    {openCrop.details.pestDisease.map((pd, idx) => (
                      <Text key={idx} style={styles.listItem}>
                        • <Text style={{ fontWeight: '600' }}>{pd.name}:</Text> {pd.control || pd.treatment}
                      </Text>
                    ))}
                  </View>

                  <View style={styles.detailCard}>
                    <Text style={styles.sectionTitle}>💰 Profit Tips</Text>
                    {openCrop.details.profitTips?.map((t, i) => (
                      <Text key={i} style={styles.listItem}>• {t}</Text>
                    ))}
                  </View>
                </>
              )}
            </ScrollView>
          </SafeAreaView>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  headerContainer: {
    paddingVertical: 24,
    paddingBottom: 32,
    alignItems: 'center',
    backgroundColor: '#e8f5e9',
    marginHorizontal: -16, // Extend to screen edges
    marginBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: '#1b5e20',
  },
  subtitle: {
    fontSize: 16,
    color: '#4a5568',
    marginTop: 4,
  },
  formContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    marginTop: -48, // Pull the form up over the header background
    marginHorizontal: 4,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 16,
    textAlign: 'center',
  },

  label: {
    marginLeft: 4,
    marginTop: 12,
    marginBottom: 8,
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
  },

  input: {
    backgroundColor: "#f8fafc",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#cbd5e0",
    fontSize: 16,
    marginTop: 4,
  },
  recommendBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16

  },
  resultsHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  resultsHeader: {
    fontWeight: "700",
    fontSize: 20,
    color: '#2d3748'
  },
  resultsSubheader: {
    fontWeight: "600",
    fontSize: 18,
    color: '#4a5568',
    marginTop: 24,
    marginBottom: 8,
  },
  noResults: {
    marginTop: 24,
    color: "#718096",
    textAlign: 'center',
    padding: 20,
    fontSize: 16
  },
  card: {
    backgroundColor: "#fff",
    marginVertical: 8,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  perfectMatchCard: { 
    borderColor: '#38a169',
    borderWidth: 2,
    backgroundColor: '#f0fff4',
  },
  recommendBtn: {
    backgroundColor: "#1b8d3b",
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignItems: 'flex-start',
  },
  cropTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1b5e20",
    flex: 1,
  },
  
  profitContainer: {
    alignItems: 'flex-end',
  },
  suitabilityText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#38a169',
    marginBottom: 4,
    backgroundColor: '#f0fff4',
    paddingHorizontal: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#9ae6b4',
  },
  profitText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2f855a',
    backgroundColor: '#c6f6d5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    overflow: 'hidden',
  },
  reasonText: {
    color: "#374151",
    marginTop: 8,
    fontSize: 15,
    lineHeight: 23,
    padding: 12,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  breakdownContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#f1f5f9',
    borderRadius: 8,
    paddingVertical: 8,
    marginVertical: 12,
  },
  breakdownItem: {
    alignItems: 'center',
  },
  breakdownIcon: { fontSize: 16 },
  breakdownText: { fontSize: 12, color: '#475569', marginTop: 2 },


  infoRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 12,
    gap: 8
  },
  infoChip: {
    backgroundColor: "#edf2f7",
    color: '#4a5568',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    fontSize: 13,
    fontWeight: '500',
    overflow: 'hidden',
  },
  cardButtonContainer: {
    marginTop: 16,
    flexDirection: 'row',
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startBtn: { 
    backgroundColor: "#1b5e20",
  },
  startBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16
  },
  backButtonText: {
    color: "#2b6cb0",
    fontSize: 16,
    fontWeight: '600'
  },
  backButton: {
    marginBottom: 12,
  },
  detailHeader: {
    alignItems: 'center',
    marginBottom: 16,
  },
  detailImage: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#e2e8f0',
  },
  detailTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1b5e20",
    textAlign: 'center',
    marginBottom: 16,
    
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1b5e20',
    paddingBottom: 4,
    borderBottomWidth: 2,
    borderBottomColor: '#a5d6a7',
  },
  detailCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  subSectionTitle: {
    fontWeight: "600",
    marginTop: 12,
    color: '#4a5568',
    fontSize: 16
  },
  detailText: {
    fontSize: 15,
    color: '#334155',
    lineHeight: 24,
    marginTop: 8,
  },
  listItem: {
    fontSize: 15,
    color: '#334155',
    lineHeight: 24,
    marginTop: 4,
  },
  summaryCard: {
    backgroundColor: '#e8f5e9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#a5d6a7',
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  summaryItem: {
    width: '50%',
    paddingVertical: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 2,
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1b5e20',
  },
  summaryNote: {
    marginTop: 12,
    fontSize: 13,
    color: '#4a5568',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
