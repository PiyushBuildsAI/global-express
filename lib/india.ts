export type FocusArea =
  | "agri"
  | "textiles"
  | "metals"
  | "engineering"
  | "lifesciences"
  | "building"
  | "energy"
  | "consumer";

export type SourcingState = {
  slug: string;
  name: string;
  mapName: string;
  type: "State" | "Union Territory";
  capital: string;
  overview: string;
  sectors: string[];
  products: string[];
  hubs: string[];
  opportunity: string;
  focus: FocusArea[];
};

export const sourcingStates: SourcingState[] = [
  {
    slug: "andhra-pradesh",
    name: "Andhra Pradesh",
    mapName: "Andhra Pradesh",
    type: "State",
    capital: "Amaravati",
    overview:
      "A long coastline, strong aquaculture and a growing pharma and textile base make Andhra Pradesh a broad-based sourcing state.",
    sectors: ["Agri & aquaculture", "Pharmaceuticals", "Textiles", "Engineering"],
    products: ["Rice", "Chilli", "Seafood", "Cotton", "Granite", "Pharma"],
    hubs: ["Visakhapatnam", "Kakinada", "Guntur", "Vijayawada", "Nellore"],
    opportunity:
      "Frozen seafood, chilli and rice programmes benefit from established port and processing infrastructure.",
    focus: ["agri", "lifesciences", "textiles", "building"],
  },
  {
    slug: "arunachal-pradesh",
    name: "Arunachal Pradesh",
    mapName: "Arunachal Pradesh",
    type: "State",
    capital: "Itanagar",
    overview:
      "A Himalayan state with horticulture, forest-linked livelihoods and a small but distinctive craft base.",
    sectors: ["Horticulture", "Handicrafts", "Hydropower"],
    products: ["Kiwi", "Oranges", "Herbs", "Handloom", "Bamboo craft"],
    hubs: ["Itanagar", "Pasighat", "Ziro", "Tawang"],
    opportunity:
      "Specialty horticulture and GI-linked craft collections for niche buyers and specialty retailers.",
    focus: ["agri", "consumer", "energy"],
  },
  {
    slug: "assam",
    name: "Assam",
    mapName: "Assam",
    type: "State",
    capital: "Dispur",
    overview:
      "The home of Indian tea, with silk, bamboo and a developing food-processing base along the Brahmaputra.",
    sectors: ["Tea", "Silk & handloom", "Food processing", "Petroleum"],
    products: ["Tea", "Muga silk", "Bamboo", "Spices", "Petrochemicals"],
    hubs: ["Dibrugarh", "Jorhat", "Guwahati", "Silchar", "Sualkuchi"],
    opportunity:
      "Garden-marked tea, specialty silk and bamboo products for premium and ethical buyers.",
    focus: ["agri", "textiles", "consumer"],
  },
  {
    slug: "bihar",
    name: "Bihar",
    mapName: "Bihar",
    type: "State",
    capital: "Patna",
    overview:
      "A large agricultural economy with food processing, leather and a growing light-engineering base.",
    sectors: ["Agriculture", "Food processing", "Leather", "Light engineering"],
    products: ["Rice", "Maize", "Litchi", "Leather", "Handicrafts"],
    hubs: ["Patna", "Muzaffarpur", "Bhagalpur", "Gaya", "Darbhanga"],
    opportunity:
      "Grain, litchi and leather programmes, with scope for food-processing investment.",
    focus: ["agri", "textiles", "consumer"],
  },
  {
    slug: "chandigarh",
    name: "Chandigarh",
    mapName: "Chandigarh",
    type: "Union Territory",
    capital: "Chandigarh",
    overview:
      "A planned city and administrative gateway to the Punjab and Haryana manufacturing belt.",
    sectors: ["Engineering", "IT & services", "Trade coordination"],
    products: ["Precision components", "Engineering goods", "Agri commodities"],
    hubs: ["Chandigarh", "Mohali", "Panchkula"],
    opportunity:
      "A coordination base for sourcing across the wider tricity industrial corridor.",
    focus: ["engineering", "agri"],
  },
  {
    slug: "chhattisgarh",
    name: "Chhattisgarh",
    mapName: "Chhattisgarh",
    type: "State",
    capital: "Raipur",
    overview:
      "A mineral-rich central state with an integrated steel and power base and a strong rice economy.",
    sectors: ["Steel", "Minerals", "Rice", "Power"],
    products: ["Steel", "Iron ore", "Rice", "Aluminium", "Handicrafts"],
    hubs: ["Raipur", "Bhilai", "Durg", "Korba", "Bilaspur"],
    opportunity:
      "Steel products, ferro-alloys and rice for industrial and agricultural buyers.",
    focus: ["metals", "agri", "energy"],
  },
  {
    slug: "dadra-and-nagar-haveli-and-daman-and-diu",
    name: "Dadra & Nagar Haveli and Daman & Diu",
    mapName: "Dadra and Nagar Haveli and Daman and Diu",
    type: "Union Territory",
    capital: "Daman",
    overview:
      "A compact industrial territory with plastics, textiles, packaging and export-oriented units close to Gujarat's ports.",
    sectors: ["Plastics", "Textiles", "Packaging", "Engineering"],
    products: ["Polymer products", "Textiles", "Packaging", "Engineering goods"],
    hubs: ["Silvassa", "Daman", "Diu"],
    opportunity:
      "Small-batch manufacturing and packaging programmes with fast access to western ports.",
    focus: ["engineering", "textiles", "consumer"],
  },
  {
    slug: "delhi",
    name: "Delhi",
    mapName: "Delhi",
    type: "Union Territory",
    capital: "New Delhi",
    overview:
      "India's capital and a major trade, buying and coordination market, supported by the wider NCR manufacturing belt.",
    sectors: ["Apparel", "Handicrafts", "Engineering", "Trade services"],
    products: ["Garments", "Handicrafts", "Auto components", "Consumer goods"],
    hubs: ["Delhi", "Noida", "Gurugram", "Faridabad", "Ghaziabad"],
    opportunity:
      "Buying-office support, sampling and multi-category consolidation across NCR.",
    focus: ["textiles", "engineering", "consumer", "lifesciences"],
  },
  {
    slug: "goa",
    name: "Goa",
    mapName: "Goa",
    type: "State",
    capital: "Panaji",
    overview:
      "A coastal state with pharmaceuticals, marine products and a distinctive food and beverage culture.",
    sectors: ["Pharmaceuticals", "Marine", "Food processing", "Tourism"],
    products: ["Pharma", "Seafood", "Cashew", "Coconut", "Spices"],
    hubs: ["Panaji", "Margao", "Vasco da Gama", "Ponda"],
    opportunity:
      "Pharma and marine consignments through Mormugao, plus specialty food products.",
    focus: ["lifesciences", "agri", "consumer"],
  },
  {
    slug: "gujarat",
    name: "Gujarat",
    mapName: "Gujarat",
    type: "State",
    capital: "Gandhinagar",
    overview:
      "India's most trade-connected state: chemicals, pharma, textiles, diamonds, engineering and a cluster of major ports.",
    sectors: ["Chemicals", "Pharma", "Textiles", "Engineering", "Diamonds"],
    products: ["Cotton", "Textiles", "Chemicals", "Diamonds", "Ceramics", "Castor"],
    hubs: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Mundra", "Kandla"],
    opportunity:
      "An integrated sourcing base for multi-category programmes, with direct access to western ports.",
    focus: ["lifesciences", "textiles", "engineering", "agri", "energy", "consumer", "metals"],
  },
  {
    slug: "haryana",
    name: "Haryana",
    mapName: "Haryana",
    type: "State",
    capital: "Chandigarh",
    overview:
      "A manufacturing and agri-export state, anchored by the NCR auto belt and the basmati-growing districts.",
    sectors: ["Auto", "Engineering", "Textiles", "Agriculture"],
    products: ["Auto components", "Tractors", "Basmati rice", "Home textiles", "Handicrafts"],
    hubs: ["Gurugram", "Faridabad", "Manesar", "Panipat", "Karnal"],
    opportunity:
      "Auto and engineering programmes alongside basmati and home-textile sourcing.",
    focus: ["engineering", "agri", "textiles"],
  },
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    mapName: "Himachal Pradesh",
    type: "State",
    capital: "Shimla",
    overview:
      "A Himalayan state with a significant pharma manufacturing cluster and high-value horticulture.",
    sectors: ["Pharmaceuticals", "Horticulture", "Packaging", "Hydro power"],
    products: ["Pharma", "Apples", "Herbs", "Wool", "Packaging"],
    hubs: ["Baddi", "Solan", "Shimla", "Kullu", "Mandi"],
    opportunity:
      "Formulation and API sourcing from Baddi, plus specialty horticulture.",
    focus: ["lifesciences", "agri", "consumer"],
  },
  {
    slug: "jammu-and-kashmir",
    name: "Jammu & Kashmir",
    mapName: "Jammu and Kashmir",
    type: "Union Territory",
    capital: "Srinagar / Jammu",
    overview:
      "A Himalayan sourcing region known for saffron, apples, dry fruits, pashmina and hand-knotted carpets.",
    sectors: ["Horticulture", "Handicrafts", "Textiles"],
    products: ["Saffron", "Apples", "Dry fruits", "Pashmina", "Carpets"],
    hubs: ["Srinagar", "Jammu", "Anantnag", "Baramulla", "Kathua"],
    opportunity:
      "GI-linked saffron, pashmina and carpet collections for premium international buyers.",
    focus: ["agri", "textiles", "consumer"],
  },
  {
    slug: "jharkhand",
    name: "Jharkhand",
    mapName: "Jharkhand",
    type: "State",
    capital: "Ranchi",
    overview:
      "A mineral and industrial state with steel, auto and engineering clusters, plus forest-linked products.",
    sectors: ["Minerals", "Steel", "Auto", "Agriculture"],
    products: ["Steel", "Coal", "Mica", "Auto components", "Lac"],
    hubs: ["Jamshedpur", "Bokaro", "Dhanbad", "Ranchi", "Hazaribagh"],
    opportunity:
      "Steel, auto components and mineral products through eastern ports.",
    focus: ["metals", "engineering", "building", "agri"],
  },
  {
    slug: "karnataka",
    name: "Karnataka",
    mapName: "Karnataka",
    type: "State",
    capital: "Bengaluru",
    overview:
      "A diversified economy spanning aerospace, electronics, auto, coffee, silk and spices.",
    sectors: ["Aerospace", "Electronics", "Auto", "Coffee & spices"],
    products: ["Coffee", "Silk", "Aerospace parts", "Auto parts", "Pharma"],
    hubs: ["Bengaluru", "Mysuru", "Belagavi", "Hubballi", "Mangaluru"],
    opportunity:
      "High-value engineering and aerospace sourcing paired with coffee and spice programmes.",
    focus: ["engineering", "energy", "agri", "textiles", "lifesciences"],
  },
  {
    slug: "kerala",
    name: "Kerala",
    mapName: "Kerala",
    type: "State",
    capital: "Thiruvananthapuram",
    overview:
      "A coastal state known for spices, marine products, coir, rubber and ayurvedic products.",
    sectors: ["Spices", "Marine", "Coir", "Ayurveda", "Rubber"],
    products: ["Black pepper", "Cardamom", "Seafood", "Coir", "Rubber", "Ayurveda"],
    hubs: ["Kochi", "Kozhikode", "Kollam", "Alappuzha", "Thiruvananthapuram"],
    opportunity:
      "Spice, seafood and natural-product programmes via Cochin's port and air links.",
    focus: ["agri", "consumer", "lifesciences"],
  },
  {
    slug: "ladakh",
    name: "Ladakh",
    mapName: "Ladakh",
    type: "Union Territory",
    capital: "Leh",
    overview:
      "A high-altitude region with apricot, sea buckthorn and pashmina production, plus a distinctive craft economy.",
    sectors: ["Horticulture", "Handicrafts", "Minerals"],
    products: ["Apricots", "Sea buckthorn", "Pashmina", "Handicrafts"],
    hubs: ["Leh", "Kargil", "Nubra"],
    opportunity:
      "Specialty foods and high-value craft from a short, distinctive growing season.",
    focus: ["agri", "consumer"],
  },
  {
    slug: "lakshadweep",
    name: "Lakshadweep",
    mapName: "Lakshadweep",
    type: "Union Territory",
    capital: "Kavaratti",
    overview:
      "An island territory with tuna, coconut and coir production and a small marine supply base.",
    sectors: ["Marine", "Coconut", "Coir"],
    products: ["Tuna", "Coconut", "Coir", "Marine products"],
    hubs: ["Kavaratti", "Agatti", "Minicoy"],
    opportunity:
      "Specialty tuna and coconut products, subject to island logistics and fishing cycles.",
    focus: ["agri", "consumer"],
  },
  {
    slug: "madhya-pradesh",
    name: "Madhya Pradesh",
    mapName: "Madhya Pradesh",
    type: "State",
    capital: "Bhopal",
    overview:
      "A central agricultural and manufacturing state with soybean, pulses, cotton, pharma and auto clusters.",
    sectors: ["Agriculture", "Textiles", "Pharma", "Auto"],
    products: ["Soybean", "Wheat", "Garlic", "Cotton", "Pharma", "Auto parts"],
    hubs: ["Indore", "Bhopal", "Gwalior", "Jabalpur", "Ujjain"],
    opportunity:
      "Grain, pulse and cotton programmes with growing pharma and engineering capacity.",
    focus: ["agri", "textiles", "lifesciences", "engineering"],
  },
  {
    slug: "maharashtra",
    name: "Maharashtra",
    mapName: "Maharashtra",
    type: "State",
    capital: "Mumbai",
    overview:
      "India's commercial and financial gateway, with deep engineering, chemical, pharma and trading ecosystems.",
    sectors: ["Engineering", "Chemicals", "Pharma", "Textiles", "Ports"],
    products: ["Auto", "Engineering goods", "Pharma", "Grapes", "Onion", "Seafood"],
    hubs: ["Mumbai", "Pune", "Nashik", "Nagpur", "Aurangabad", "JNPT"],
    opportunity:
      "One of India's broadest sourcing states, with JNPT and Mumbai handling a large share of trade.",
    focus: ["engineering", "lifesciences", "textiles", "agri", "metals", "consumer"],
  },
  {
    slug: "manipur",
    name: "Manipur",
    mapName: "Manipur",
    type: "State",
    capital: "Imphal",
    overview:
      "A north-eastern state with handloom, bamboo, horticulture and a distinctive craft tradition.",
    sectors: ["Handloom", "Handicrafts", "Horticulture"],
    products: ["Handloom", "Bamboo", "Spices", "Fruits", "Handicrafts"],
    hubs: ["Imphal", "Thoubal", "Churachandpur"],
    opportunity:
      "Handloom and craft collections with traceable artisan-led production.",
    focus: ["textiles", "consumer", "agri"],
  },
  {
    slug: "meghalaya",
    name: "Meghalaya",
    mapName: "Meghalaya",
    type: "State",
    capital: "Shillong",
    overview:
      "A hill state with spices, horticulture, limestone and a strong natural-product potential.",
    sectors: ["Horticulture", "Minerals", "Spices"],
    products: ["Turmeric", "Ginger", "Spices", "Limestone", "Handicrafts"],
    hubs: ["Shillong", "Tura", "Cherrapunji"],
    opportunity:
      "High-curcumin turmeric and ginger programmes with origin-led positioning.",
    focus: ["agri", "building", "consumer"],
  },
  {
    slug: "mizoram",
    name: "Mizoram",
    mapName: "Mizoram",
    type: "State",
    capital: "Aizawl",
    overview:
      "A north-eastern state with bamboo, ginger, chilli and handloom, connected to the wider eastern region.",
    sectors: ["Bamboo", "Horticulture", "Handloom"],
    products: ["Bamboo", "Ginger", "Chilli", "Handloom"],
    hubs: ["Aizawl", "Lunglei", "Champhai"],
    opportunity:
      "Bamboo-based products and specialty horticulture for niche markets.",
    focus: ["agri", "textiles", "consumer"],
  },
  {
    slug: "nagaland",
    name: "Nagaland",
    mapName: "Nagaland",
    type: "State",
    capital: "Kohima",
    overview:
      "A north-eastern state with horticulture, chilli, bamboo and handloom traditions.",
    sectors: ["Horticulture", "Handloom", "Bamboo"],
    products: ["Naga chilli", "Ginger", "Bamboo", "Handloom"],
    hubs: ["Kohima", "Dimapur", "Mokokchung"],
    opportunity:
      "Specialty chilli and handloom products for food and lifestyle buyers.",
    focus: ["agri", "textiles", "consumer"],
  },
  {
    slug: "odisha",
    name: "Odisha",
    mapName: "Odisha",
    type: "State",
    capital: "Bhubaneswar",
    overview:
      "A mineral and steel powerhouse with a long coastline, marine products and a rich craft heritage.",
    sectors: ["Minerals", "Steel", "Marine", "Handicrafts"],
    products: ["Iron ore", "Steel", "Seafood", "Rice", "Cashew", "Handicrafts"],
    hubs: ["Bhubaneswar", "Cuttack", "Rourkela", "Paradip", "Sambalpur"],
    opportunity:
      "Integrated mineral, metal and marine shipments through Paradip and eastern ports.",
    focus: ["metals", "building", "agri", "consumer"],
  },
  {
    slug: "puducherry",
    name: "Puducherry",
    mapName: "Puducherry",
    type: "Union Territory",
    capital: "Puducherry",
    overview:
      "A coastal union territory with engineering, textiles and food-processing units linked to Tamil Nadu's industrial belt.",
    sectors: ["Engineering", "Textiles", "Food processing"],
    products: ["Engineering goods", "Textiles", "Seafood", "Food products"],
    hubs: ["Puducherry", "Karaikal", "Yanam", "Mahe"],
    opportunity:
      "Small-batch manufacturing and coastal logistics near Chennai and Cuddalore.",
    focus: ["engineering", "textiles", "agri"],
  },
  {
    slug: "punjab",
    name: "Punjab",
    mapName: "Punjab",
    type: "State",
    capital: "Chandigarh",
    overview:
      "India's agricultural heartland with strong basmati, textiles, bicycles, hand tools and auto-component clusters.",
    sectors: ["Agriculture", "Textiles", "Bicycles", "Engineering"],
    products: ["Basmati rice", "Wheat", "Cotton", "Hosiery", "Bicycles", "Hand tools"],
    hubs: ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda"],
    opportunity:
      "A mature sourcing base for grain, knitwear, hand tools and bicycle components.",
    focus: ["agri", "textiles", "engineering", "metals"],
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
    mapName: "Rajasthan",
    type: "State",
    capital: "Jaipur",
    overview:
      "A mineral, stone and craft powerhouse, with growing textiles and a strong gem and jewellery tradition.",
    sectors: ["Minerals", "Stone", "Textiles", "Handicrafts", "Gems"],
    products: ["Marble", "Granite", "Gemstones", "Textiles", "Handicrafts", "Guar"],
    hubs: ["Jaipur", "Jodhpur", "Udaipur", "Bhilwara", "Kishangarh"],
    opportunity:
      "Stone, jewellery and craft programmes with established export clusters.",
    focus: ["building", "metals", "textiles", "consumer"],
  },
  {
    slug: "sikkim",
    name: "Sikkim",
    mapName: "Sikkim",
    type: "State",
    capital: "Gangtok",
    overview:
      "A Himalayan state focused on organic agriculture, cardamom, flowers and a growing pharma base.",
    sectors: ["Organic agriculture", "Horticulture", "Pharmaceuticals"],
    products: ["Cardamom", "Ginger", "Flowers", "Pharma", "Tea"],
    hubs: ["Gangtok", "Namchi", "Gyalshing"],
    opportunity:
      "Organic certification-led spice and horticulture programmes.",
    focus: ["agri", "lifesciences", "consumer"],
  },
  {
    slug: "tamil-nadu",
    name: "Tamil Nadu",
    mapName: "Tamil Nadu",
    type: "State",
    capital: "Chennai",
    overview:
      "A manufacturing state with one of India's deepest auto, engineering, textile and leather ecosystems, plus major ports.",
    sectors: ["Auto", "Engineering", "Textiles", "Leather", "Ports"],
    products: ["Auto parts", "Pumps", "Textiles", "Leather", "Seafood", "Coffee"],
    hubs: ["Chennai", "Coimbatore", "Tiruppur", "Madurai", "Hosur", "Tuticorin"],
    opportunity:
      "A single state for high-value engineering, apparel, leather and seafood programmes.",
    focus: ["engineering", "textiles", "agri", "lifesciences", "energy"],
  },
  {
    slug: "telangana",
    name: "Telangana",
    mapName: "Telangana",
    type: "State",
    capital: "Hyderabad",
    overview:
      "A life-sciences and technology hub with cotton, rice, granite and a strong pharma contract-manufacturing base.",
    sectors: ["Pharma", "IT", "Agriculture", "Granite"],
    products: ["Pharma", "Cotton", "Rice", "Spices", "Granite"],
    hubs: ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Medak"],
    opportunity:
      "API and formulation sourcing, alongside cotton and granite programmes.",
    focus: ["lifesciences", "agri", "building", "engineering"],
  },
  {
    slug: "tripura",
    name: "Tripura",
    mapName: "Tripura",
    type: "State",
    capital: "Agartala",
    overview:
      "A north-eastern state with tea, rubber, pineapple, bamboo and handloom production.",
    sectors: ["Agriculture", "Tea", "Handloom", "Bamboo"],
    products: ["Tea", "Rubber", "Pineapple", "Bamboo", "Handloom"],
    hubs: ["Agartala", "Udaipur", "Dharmanagar"],
    opportunity:
      "Specialty tea, fruit and bamboo products with cross-border trade potential.",
    focus: ["agri", "textiles", "consumer"],
  },
  {
    slug: "uttar-pradesh",
    name: "Uttar Pradesh",
    mapName: "Uttar Pradesh",
    type: "State",
    capital: "Lucknow",
    overview:
      "India's largest consumer market, with leather, carpets, brassware, textiles, electronics and food processing.",
    sectors: ["Leather", "Handicrafts", "Textiles", "Electronics", "Food processing"],
    products: ["Leather", "Carpets", "Brassware", "Rice", "Sugar", "Electronics"],
    hubs: ["Kanpur", "Moradabad", "Varanasi", "Agra", "Noida", "Lucknow"],
    opportunity:
      "Craft, leather and home-textile programmes with a deep artisan and manufacturing base.",
    focus: ["textiles", "consumer", "agri", "engineering"],
  },
  {
    slug: "uttarakhand",
    name: "Uttarakhand",
    mapName: "Uttarakhand",
    type: "State",
    capital: "Dehradun",
    overview:
      "A Himalayan state with pharma, auto components, basmati and specialty horticulture.",
    sectors: ["Pharma", "Engineering", "Agriculture"],
    products: ["Pharma", "Auto components", "Basmati rice", "Herbs", "Handicrafts"],
    hubs: ["Dehradun", "Haridwar", "Rudrapur", "Haldwani"],
    opportunity:
      "Pharma and engineering sourcing with organic and Himalayan food products.",
    focus: ["lifesciences", "engineering", "agri"],
  },
  {
    slug: "west-bengal",
    name: "West Bengal",
    mapName: "West Bengal",
    type: "State",
    capital: "Kolkata",
    overview:
      "An eastern trade gateway with tea, jute, leather, seafood and a strong engineering and port ecosystem.",
    sectors: ["Tea", "Jute", "Leather", "Engineering", "Ports"],
    products: ["Tea", "Jute goods", "Leather", "Seafood", "Engineering"],
    hubs: ["Kolkata", "Howrah", "Siliguri", "Asansol", "Haldia"],
    opportunity:
      "Jute, tea, leather and engineering programmes through Kolkata and Haldia.",
    focus: ["agri", "textiles", "engineering", "consumer"],
  },
  {
    slug: "andaman-and-nicobar-islands",
    name: "Andaman & Nicobar Islands",
    mapName: "Andaman and Nicobar Islands",
    type: "Union Territory",
    capital: "Port Blair",
    overview:
      "An island territory with tuna, coconut, spices and marine resources, served by sea and limited air links.",
    sectors: ["Marine", "Coconut", "Spices"],
    products: ["Tuna", "Coconut", "Spices", "Handicrafts"],
    hubs: ["Port Blair", "Car Nicobar", "Havelock"],
    opportunity:
      "Specialty marine and coconut products with island-specific logistics planning.",
    focus: ["agri", "consumer"],
  },
];

export const stateBySlug = new Map(sourcingStates.map((state) => [state.slug, state]));
export const stateByMapName = new Map(sourcingStates.map((state) => [state.mapName, state]));

export const focusAreas = [
  { id: "all", label: "All India" },
  { id: "agri", label: "Agriculture" },
  { id: "textiles", label: "Textiles" },
  { id: "engineering", label: "Engineering" },
  { id: "lifesciences", label: "Pharma" },
  { id: "metals", label: "Metals" },
  { id: "building", label: "Stone & building" },
  { id: "energy", label: "Energy" },
  { id: "consumer", label: "Consumer & craft" },
] as const;

export type FocusFilter = (typeof focusAreas)[number]["id"];
