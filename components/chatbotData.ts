
export const cropInfo = {
  rice: {
    season: "Kharif (main), Rabi/Summer with irrigation",
    diseases: ["Blast", "Brown Spot", "Sheath Blight", "Bacterial Leaf Blight"],
    fertilizers: ["Urea", "DAP", "Muriate of Potash (MOP)", "Zinc Sulphate"],
    organicMethods: ["Green manure (e.g., Sesbania)", "Neem Cake", "Vermicompost", "Crop Rotation"],
  },
  wheat: {
    season: "Rabi",
    diseases: ["Rust (Yellow, Brown, Black)", "Smut", "Powdery Mildew", "Karnal Bunt"],
    fertilizers: ["Urea", "DAP", "MOP", "Sulphur"],
    organicMethods: ["Crop rotation with legumes", "Farmyard Manure (FYM)", "Biofertilizers (Azotobacter, PSB)"],
  },
  maize: {
    season: "Kharif, Rabi, and Summer",
    diseases: ["Stem borer", "Fall armyworm", "Turcicum Leaf Blight"],
    fertilizers: ["High NPK mix", "Zinc sulphate", "Urea for top dressing"],
    organicMethods: ["Pheromone traps for armyworm", "Intercropping with legumes (e.g., cowpea)", "Trichoderma for soil health"],
  },
  tomato: {
    season: "Rabi & Summer",
    diseases: ["Leaf Curl Virus", "Early Blight", "Late Blight", "Fruit Borer"],
    fertilizers: ["NPK with high Potassium (K)", "Calcium Nitrate to prevent blossom end rot", "Boron"],
    organicMethods: ["Staking to improve air circulation", "Marigold as a trap crop for nematodes", "Neem oil spray"],
  },
  sugarcane: {
    season: "Annual",
    diseases: ["Red Rot", "Smut", "Top Borer", "Early Shoot Borer"],
    fertilizers: ["High NPK", "Pressmud (a byproduct)", "Filter cake"],
    organicMethods: ["Trash mulching to conserve moisture", "Trichogramma release for borer control", "Ratooning management"],
  },
  cotton: {
    season: "Kharif",
    diseases: ["Pink Bollworm", "Whitefly", "Jassids", "Leaf Curl Virus"],
    fertilizers: ["Urea", "DAP", "Muriate of Potash (MOP)", "Magnesium Sulphate"],
    organicMethods: ["Pheromone traps for bollworm", "Yellow sticky traps for whiteflies", "Intercropping with short-duration legumes"],
  },
  banana: {
    season: "Annual",
    diseases: ["Panama Wilt", "Sigatoka Leaf Spot", "Bunchy Top Virus", "Rhizome Weevil"],
    fertilizers: ["Very high requirement of Potash (K)", "Urea", "FYM (Farmyard Manure)"],
    organicMethods: ["Using tissue-cultured, disease-free plants", "Application of Pseudomonas fluorescens and Trichoderma viride", "Drip irrigation"],
  },
  groundnut: {
    season: "Kharif & Summer",
    diseases: ["Tikka Disease (Leaf Spot)", "Stem Rot", "Rust", "Bud Necrosis"],
    fertilizers: ["Gypsum (essential for pod development)", "DAP", "Potash"],
    organicMethods: ["Crop rotation with cereals", "Deep ploughing in summer to expose pupae", "Neem cake application"],
  },
  onion: {
    season: "Rabi & Kharif",
    diseases: ["Purple Blotch", "Thrips", "Basal Rot", "Downy Mildew"],
    fertilizers: ["NPK mix", "Sulphur (important for pungency)", "Zinc"],
    organicMethods: ["Use of raised beds for better drainage", "Neem oil spray for thrips", "Vermicompost"],
  },
  turmeric: {
    season: "Kharif (long duration)",
    diseases: ["Rhizome Rot", "Leaf Blotch", "Leaf Spot", "Nematodes"],
    fertilizers: ["High Potash (K)", "Heavy application of FYM", "Urea"],
    organicMethods: ["Heavy mulching with green leaves", "Seed rhizome treatment with Trichoderma viride", "Intercropping in coconut/arecanut gardens"],
  },
  chilli: {
    season: "Kharif, Rabi & Summer",
    diseases: ["Fruit Rot (Anthracnose)", "Powdery Mildew", "Leaf Curl Virus (spread by whiteflies)"],
    fertilizers: ["NPK mix", "Calcium Nitrate", "Boron for fruit set"],
    organicMethods: ["Intercropping with onion or garlic to repel pests", "Neem oil for sucking pests", "Pheromone traps for fruit borer"],
  },
  potato: {
    season: "Rabi",
    diseases: ["Late Blight", "Early Blight", "Common Scab", "Potato Tuber Moth"],
    fertilizers: ["High NPK requirement", "Well-decomposed compost", "Calcium"],
    organicMethods: ["Using certified, disease-free seed tubers", "Crop rotation to avoid soil diseases", "Earthing up to protect tubers"],
  },
  sorghum: {
    season: "Kharif",
    diseases: ["Stem borer", "Grain mold", "Downy Mildew", "Shoot fly"],
    fertilizers: ["Moderate NPK", "Compost", "Iron sulphate in deficient soils"],
    organicMethods: ["Use of pest-resistant/tolerant varieties", "Biocontrol agents for borer", "Timely sowing to avoid shoot fly"],
  },
  soybean: {
    season: "Kharif",
    diseases: ["Rust", "Pod borer", "Yellow Mosaic Virus"],
    fertilizers: ["Moderate Phosphorus (P) and Potassium (K)", "Low Nitrogen (N) as it's a legume", "Sulphur"],
    organicMethods: ["Seed inoculation with Rhizobium culture is essential", "Intercropping with maize or sorghum", "Weed management in early stages"],
  },
  jeevamrutham: {
    season: "N/A",
    diseases: [],
    fertilizers: ["Cow dung, Cow urine, Jaggery, Pulse flour, Water, and Soil"],
    organicMethods: ["A microbial culture to boost soil life and nutrient availability.", "Apply with irrigation water or as a foliar spray.", "Ready in 2-7 days."],
  },
  panchagavya: {
    season: "N/A",
    diseases: [],
    fertilizers: ["Cow dung, urine, milk, curd, and ghee"],
    organicMethods: ["Acts as a potent plant growth promoter and immunity booster.", "Used as a foliar spray (3% solution) or for seed treatment."],
  },
};

export const marketPrices: Record<string, { crop: string; price: string }[]> = {
  Coimbatore: [
    { crop: "Tomato", price: "₹25 - ₹30 / kg" },
    { crop: "Onion (Small)", price: "₹40 - ₹50 / kg" },
    { crop: "Coconut", price: "₹35 - ₹40 / piece" },
    { crop: "Turmeric", price: "₹7,000 - ₹8,000 / quintal" },
  ],
  Madurai: [
    { crop: "Jasmine", price: "₹300 - ₹500 / kg (Varies)" },
    { crop: "Banana", price: "₹20 - ₹25 / kg" },
    { crop: "Chilli (Dry)", price: "₹180 - ₹220 / kg" },
    { crop: "Paddy (Rice)", price: "₹2,100 - ₹2,300 / quintal" },
  ],
  Salem: [
    { crop: "Mango (seasonal)", price: "₹60 - ₹100 / kg" },
    { crop: "Turmeric", price: "₹7,200 - ₹8,500 / quintal" },
    { crop: "Tapioca", price: "₹1,500 - ₹1,800 / quintal" },
    { crop: "Tomato", price: "₹20 - ₹25 / kg" },
  ],
  Tiruchirappalli: [
    { crop: "Banana", price: "₹22 - ₹28 / kg" },
    { crop: "Paddy", price: "₹2,200 - ₹2,400 / quintal" },
    { crop: "Groundnut", price: "₹90 - ₹110 / kg" },
    { crop: "Onion", price: "₹30 - ₹35 / kg" },
  ],
  Erode: [
    { crop: "Turmeric", price: "₹8,000 - ₹9,000 / quintal (Major Market)" },
    { crop: "Sugarcane", price: "₹3,150 - ₹3,250 / ton" },
    { crop: "Cotton", price: "₹6,800 - ₹7,500 / quintal" },
  ],
  Dindigul: [
    { crop: "Onion (Small)", price: "₹45 - ₹55 / kg" },
    { crop: "Tomato", price: "₹25 - ₹30 / kg" },
    { crop: "Guava", price: "₹40 - ₹50 / kg" },
    { crop: "Flowers", price: "Varies widely" },
  ],
  Theni: [
    { crop: "Grapes", price: "₹50 - ₹70 / kg" },
    { crop: "Banana", price: "₹20 - ₹25 / kg" },
    { crop: "Cotton", price: "₹7,000 - ₹7,600 / quintal" },
    { crop: "Cardamom (nearby hills)", price: "₹1,200 - ₹1,500 / kg" },
  ],
};

export const weatherData: Record<
  string,
  { temperature: string; condition: string; humidity: string }
> = {
  Coimbatore: {
    temperature: "28°C",
    condition: "Partly cloudy. Good weather for intercultural operations and spraying.",
    humidity: "65%",
  },
  Tiruppur: {
    temperature: "29°C",
    condition: "Cloudy with a chance of rain. Monitor fields for waterlogging and take preventive measures.",
    humidity: "72%",
  },
  Madurai: {
    temperature: "34°C",
    condition: "Sunny and hot soil moisture may decrease rapidly. Ensure proper irrigation and mulching.",
    humidity: "50%",
  },
  Karur:{
    temperature: "32°C",
    condition: "Sunny and hot soil moisture may decrease rapidly. Ensure proper irrigation and mulching.",
    humidity: "65%",
  },
  Salem: {
    temperature: "31°C",
    condition: "Light rain expected so avoid outdoor activities like spraying pesticides and harvesting and irrigation today.",
    humidity: "70%",
  },
  Tiruchirappalli: {
    temperature: "31°C",
    condition: "Partly cloudy conditions with a chance of rain. Ensure proper drainage in fields.",
    humidity: "68%",
  },
  Erode:{
    temperature: "30°C",
    condition: "Partly cloudy with a chance of rain. Ensure proper drainage.",
    humidity: "70%",
  },
  dindigul: {
    temperature: "31°C",
    condition: "Partly cloudy. Good for intercultural operations.",
    humidity: "60%",
  },
  theni: {
    temperature: "30°C",
    condition: "Clear skies. Ideal for harvesting grapes and cotton.",
    humidity: "55%",
  },
  Tirunelveli: {
    temperature: "32°C",
    condition: "Hot and humid. Monitor for pest outbreaks.",
    humidity: "75%",
  },
};

export const todayRecommendations: Record<string, string> = {
  Coimbatore: "Weather is suitable for spraying pesticides on cotton crops. Avoid irrigation today.",
  Madurai: "High temperature alert. Ensure banana and jasmine plantations are well-irrigated.",
  Salem: "Chance of rain. Postpone turmeric harvesting to avoid moisture damage.",
  Tiruchirappalli: "Ideal sunny weather for paddy harvesting. Ensure proper drying.",
  Erode: "Cloudy conditions may increase pest risk in turmeric and other crops. Monitor fields closely.",
  Tirupur: "Cloudy with a chance of rain. Monitor fields for waterlogging and take preventive measures.",
  Karur: "Sunny and hot. Ensure proper irrigation and mulching for all standing crops.",
  Dindigul: "Good weather to apply fertilizers for onion and other vegetable crops.",
  Theni: "Dry weather persists. Check irrigation systems for banana and grape plantations.",
  Tirunelveli: "Humid conditions favor fungal diseases in paddy. Consider a preventive spray.",
};

export const schemes = {
  "pm-kisan": {
    name: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
    description: "A central scheme providing ₹6,000 per year as direct income support to all landholding farmer families in three equal installments.",
    eligibility: "All landholding farmer families, subject to certain exclusion criteria for affluent farmers.",
  },
  pmfby: {
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    description: "A crop insurance scheme that provides comprehensive coverage against crop failure, helping to stabilize farmers' income.",
    eligibility: "All farmers, including tenant farmers and sharecroppers, growing notified crops in notified areas are eligible.",
  },
  "soil-health-card": {
    name: "Soil Health Card Scheme",
    description: "Provides farmers with a soil health card every 2 years, detailing the nutrient status of their soil and recommending appropriate dosages of fertilizers to improve soil health and productivity.",
    eligibility: "Available to all farmers across the country free of cost.",
  },
  "pmksy": {
    name: "Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)",
    description: "Aims to enhance water use efficiency with the motto 'Har Khet Ko Pani' and 'More crop per drop'. It promotes micro-irrigation systems like drip and sprinklers.",
    eligibility: "All farmers are eligible to get subsidies for installing micro-irrigation systems.",
  },
  "e-nam": {
    name: "e-National Agriculture Market (eNAM)",
    description: "A pan-India electronic trading portal that networks existing APMC mandis to create a unified national market for agricultural commodities, ensuring better price discovery.",
    eligibility: "Farmers and licensed traders registered with an e-NAM enabled mandi.",
  },
  "kcc": {
    name: "Kisan Credit Card (KCC)",
    description: "Provides farmers with timely and adequate credit for their cultivation needs, post-harvest expenses, and consumption requirements under a single window.",
    eligibility: "All farmers, including owner cultivators, tenant farmers, and sharecroppers, are eligible.",
  },
  "midh": {
    name: "Mission for Integrated Development of Horticulture (MIDH)",
    description: "A scheme for the holistic growth of the horticulture sector, covering fruits, vegetables, spices, flowers, and plantation crops. It provides subsidies for various activities from production to post-harvest management.",
    eligibility: "Farmers, Farmer Producer Organizations (FPOs), and entrepreneurs involved in horticulture.",
  },
  "pkvy": {
    name: "Paramparagat Krishi Vikas Yojana (PKVY)",
    description: "Promotes organic farming through a cluster approach and certification through the Participatory Guarantee System (PGS). Provides financial assistance for organic inputs and marketing.",
    eligibility: "Farmers who form a cluster of at least 50 acres to take up organic farming.",
  },
  "smam": {
    name: "Sub-Mission on Agricultural Mechanization (SMAM)",
    description: "Aims to increase farm mechanization by providing subsidies on the purchase of agricultural machinery and promoting Custom Hiring Centers (CHCs) to make technology accessible to small farmers.",
    eligibility: "Individual farmers, FPOs, and entrepreneurs setting up CHCs.",
  },
};

export const pestControl = {
  "fruit borer": {
    symptoms: "Holes in fruits and shoots, withering of shoots, and presence of larvae inside the fruit.",
    organic: ["Install pheromone traps at 5-6 per acre.", "Spray Neem Seed Kernel Extract (NSKE) 5% or neem oil 1500 ppm.", "Encourage natural predators like birds by installing bird perches."],
    chemical: ["Spray Spinosad 45 SC @ 75 ml/ha or Chlorantraniliprole 18.5 SC @ 150 ml/ha.", "Rotate insecticides to avoid resistance."]
  },
  "sucking pests": {
    symptoms: "Yellowing and curling of leaves, stunted growth, and presence of small insects like aphids, jassids, and whiteflies on the underside of leaves.",
    organic: ["Spray insecticidal soap or neem oil.", "Use yellow sticky traps to monitor and control whiteflies and aphids.", "Release of predators like ladybugs and lacewings."],
    chemical: ["Spray Imidacloprid 17.8 SL @ 125 ml/ha or Thiamethoxam 25 WG @ 100 g/ha."]
  },
  "powdery mildew": {
    symptoms: "White powdery patches on leaves, stems, and flowers, which can lead to leaf distortion and premature leaf drop.",
    organic: ["Spray with a solution of baking soda (1 tsp) and liquid soap (a few drops) in 1 liter of water.", "Spray diluted milk (1 part milk to 9 parts water).", "Prune affected parts to improve air circulation."],
    chemical: ["Spray wettable sulfur or fungicides like Myclobutanil or Hexaconazole."]
  },
  "downy mildew": {
    symptoms: "Yellowish spots on the upper surface of leaves and a downy growth on the underside, especially in humid conditions.",
    organic: ["Ensure good drainage and air circulation.", "Spray with Bordeaux mixture or copper-based fungicides."],
    chemical: ["Spray Metalaxyl + Mancozeb or Fosetyl-Al."]
  },
  "root rot": {
    symptoms: "Yellowing and wilting of the entire plant, stunted growth, and dark, decaying roots.",
    organic: ["Improve soil drainage.", "Apply Trichoderma viride or Pseudomonas fluorescens to the soil.", "Use well-decomposed manure."],
    chemical: ["Drench the soil with Copper Oxychloride or Metalaxyl."]
  }
}
