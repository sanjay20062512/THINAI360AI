// src/chatbotData.ts

export interface CropInfo {
  name: string;
  soil: string[];
  season: string[];
  diseases: { name: string; control: string }[];
}

export interface SchemeInfo {
  name: string;
  description: string;
  eligibility: string;
}

export interface MarketPrice {
  district: string;
  crop: string;
  pricePerKg: number;
}

export interface WeatherInfo {
  district: string;
  condition: string;
  temperature: number;
  humidity: number;
}

export interface DailyTip {
  crop: string;
  condition: string;
  recommendation: string;
}

// --- Crop Dataset ---
export const CROPS: CropInfo[] = [
  {
    name: "Rice",
    soil: ["Clay", "Loam"],
    season: ["Kharif"],
    diseases: [
      { name: "Blast", control: "Use resistant varieties, Tricyclazole spray" },
      { name: "Brown Plant Hopper", control: "Maintain water levels, apply neem spray" }
    ]
  },
  {
    name: "Tomato",
    soil: ["Loam", "Sandy Loam"],
    season: ["Kharif", "Rabi"],
    diseases: [
      { name: "Leaf Curl", control: "Remove infected plants, control whiteflies" },
      { name: "Early Blight", control: "Apply Mancozeb or Chlorothalonil" }
    ]
  },
  {
    name: "Maize",
    soil: ["Loam", "Sandy Loam"],
    season: ["Kharif", "Rabi"],
    diseases: [
      { name: "Stem Borer", control: "Pheromone traps & Trichogramma release" },
      { name: "Fall Armyworm", control: "Spray Emamectin Benzoate" }
    ]
  }
];

// --- Government Schemes ---
export const SCHEMES: SchemeInfo[] = [
  {
    name: "PM-Kisan",
    description: "₹6000/year direct income support to farmers in 3 installments.",
    eligibility: "All small and marginal farmers owning cultivable land."
  },
  {
    name: "PMFBY",
    description: "Crop insurance scheme to cover losses due to natural calamities.",
    eligibility: "All farmers who grow notified crops and pay a small premium."
  },
  {
    name: "Soil Health Card",
    description: "Provides farmers with soil nutrient status and fertilizer recommendations.",
    eligibility: "All farmers can apply."
  }
];

// --- Market Prices (district-wise) ---
export const MARKET_PRICES: MarketPrice[] = [
  { district: "Salem", crop: "Tomato", pricePerKg: 32 },
  { district: "Salem", crop: "Rice", pricePerKg: 45 },
  { district: "Coimbatore", crop: "Rice", pricePerKg: 48 },
  { district: "Coimbatore", crop: "Maize", pricePerKg: 22 },
  { district: "Madurai", crop: "Tomato", pricePerKg: 28 },
  { district: "Madurai", crop: "Rice", pricePerKg: 44 }
];

// --- Weather Data (district-wise) ---
export const WEATHER: WeatherInfo[] = [
  { district: "Salem", condition: "Sunny", temperature: 34, humidity: 45 },
  { district: "Coimbatore", condition: "Cloudy", temperature: 29, humidity: 60 },
  { district: "Madurai", condition: "Rainy", temperature: 27, humidity: 75 }
];

// --- Daily Farming Tips ---
export const DAILY_TIPS: DailyTip[] = [
  { crop: "Rice", condition: "Rainy", recommendation: "Avoid fertilizer application, risk of leaching." },
  { crop: "Rice", condition: "Sunny", recommendation: "Irrigate fields lightly to maintain standing water." },
  { crop: "Tomato", condition: "Cloudy", recommendation: "Scout for early blight, apply preventive fungicide." },
  { crop: "Tomato", condition: "Rainy", recommendation: "Avoid spraying pesticides; monitor for leaf curl virus." },
  { crop: "Maize", condition: "Sunny", recommendation: "Apply nitrogen top-dressing at knee-high stage." }
];
// chatbotData.ts
export const cropInfo = {
  rice: {
    season: "Kharif & Rabi",
    diseases: ["Blast", "Brown Spot"],
    fertilizers: ["Urea", "DAP", "Organic Compost"],
    organicMethods: ["Neem Cake", "Vermicompost"],
  },
  wheat: {
    season: "Rabi",
    diseases: ["Rust", "Smut"],
    fertilizers: ["Urea", "Potash", "Biofertilizers"],
    organicMethods: ["Green Manure", "Farmyard Manure"],
  },
  // 👉 Add more crops here...
};

export const marketPrices: Record<string, { crop: string; price: string }[]> = {
  Chennai: [
    { crop: "Rice", price: "₹65/kg" },
    { crop: "Wheat", price: "₹50/kg" },
  ],
  Coimbatore: [
    { crop: "Sugarcane", price: "₹3100/ton" },
    { crop: "Coconut", price: "₹25/piece" },
  ],
  Madurai: [
    { crop: "Banana", price: "₹45/dozen" },
    { crop: "Cotton", price: "₹6400/quintal" },
  ],
};

export const weatherData: Record<
  string,
  { temperature: string; condition: string; humidity: string }
> = {
  Chennai: { temperature: "32°C", condition: "Sunny", humidity: "60%" },
  Coimbatore: { temperature: "28°C", condition: "Cloudy", humidity: "70%" },
  Madurai: { temperature: "34°C", condition: "Hot", humidity: "55%" },
};

export const todayRecommendations: Record<string, string> = {
  Chennai: "Irrigate fields early morning. Apply organic compost for rice.",
  Coimbatore: "Cloudy today, less irrigation needed. Check for pest attacks.",
  Madurai: "High temperature, water crops in evening. Harvest bananas if ready.",
};
