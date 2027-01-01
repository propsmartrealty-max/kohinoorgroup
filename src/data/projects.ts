import { OG_MEDIA, OgProjectMedia } from "./ogMedia";

export type ProjectCategory = "Residential" | "Commercial";
export type ProjectZone =
  | "Wakad & Punawale"
  | "Hinjewadi"
  | "Baner & Balewadi"
  | "Kharadi & Dhanori"
  | "Koregaon Park Annexe"
  | "Bavdhan & Talegaon"
  | "Pimpri PCMC";

export type RelevanceTier =
  | "Ultra-Luxury & Signature"
  | "Integrated Green Townships"
  | "Smart Urban & First-Home"
  | "Ready-to-Move Communities"
  | "Grade-A Commercial & Retail";

export interface FloorPlanConfig {
  id: string;
  label: string;
  type: string;
  carpetArea: string;
  balconyArea?: string;
  price: string;
  highlights: string[];
}

export interface ConnectivityItem {
  landmark: string;
  category: "IT & Business" | "Transit" | "Healthcare" | "Education" | "Lifestyle";
  distance: string;
  time: string;
}

export interface AmenityGroup {
  zone: string;
  description: string;
  items: string[];
}

export interface ProjectSpec {
  category: string;
  details: string;
}

export interface Project {
  slug: string;
  ogKey: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  segment: "Ultra-Luxury" | "Premium" | "Township" | "Smart Living" | "Grade-A Commercial";
  relevanceTier: RelevanceTier;
  zone: ProjectZone;
  location: string;
  address: string;
  status: "New Launch" | "Ongoing" | "Nearing Possession" | "Ready to Move";
  possession: string;
  reraNumber: string;
  startingPrice: string;
  priceLakhs: number; // Numeric starting price in Lakhs for AI relevance scoring
  configurationsSummary: string;
  bedrooms: number[]; // e.g. [2, 3] or [0] for commercial
  landParcel: string;
  towers: string;
  heroImage: string;
  galleryImages: string[];
  accentColor: string;
  overview: string;
  architecturalNote: string;
  keyHighlights: string[];
  tags: string[];
  floorPlans: FloorPlanConfig[];
  amenities: AmenityGroup[];
  connectivity: ConnectivityItem[];
  specifications: ProjectSpec[];
}

export const BRAND_STATS = [
  { value: "1983", label: "Legacy Established", sub: "Over 4 decades of trust" },
  { value: "54+", label: "Projects Delivered", sub: "Across Pune & PCMC" },
  { value: "13M+", label: "Sq. Ft. Delivered", sub: "Plus 12M+ sq. ft. ongoing" },
  { value: "20,000+", label: "Happy Families", sub: "Living Sada Sukhi Raho" },
];

export const PROJECTS: Project[] = [
  {
    slug: "kohinoor-satori-new-baner-mahalunge-pune",
    ogKey: "satori",
    name: "Satori by Kohinoor",
    tagline: "Low-Density Legacy Residences in New Baner",
    category: "Residential",
    segment: "Ultra-Luxury",
    relevanceTier: "Ultra-Luxury & Signature",
    zone: "Baner & Balewadi",
    location: "New Baner – Mahalunge Corridor, Pune",
    address: "Survey No. 42, Near Balewadi High Street, New Baner, Pune 411045",
    status: "New Launch",
    possession: "Dec 2028",
    reraNumber: "P52100067890",
    startingPrice: "₹2.15 Cr*",
    priceLakhs: 215,
    configurationsSummary: "3, 4 & 4.5 BHK Legacy Residences",
    bedrooms: [3, 4],
    landParcel: "6.8 Acres",
    towers: "4 Iconic Towers • 4 Homes/Floor",
    heroImage: "/images/satori-luxury.jpg",
    galleryImages: ["/images/satori-luxury.jpg", "/images/hero-skyline.jpg"],
    accentColor: "#C8A464",
    overview:
      "Inspired by the Japanese concept of architectural enlightenment, Satori by Kohinoor brings ultra-low-density living to Pune's coveted New Baner–Mahalunge corridor. Designed with travertine-inspired facades, expansive wrap-around decks, and only four corner residences per floor.",
    architecturalNote:
      "Master-planned around a vehicle-free North Park and Grand Park, featuring 78% open landscaped greens and double-height arrival lobbies.",
    keyHighlights: [
      "Low-density masterplan with only 4 corner residences per floor",
      "Dual landscaped ecosystems: North Park & Grand Resort Park",
      "Private podcast studio, executive business lounge & spa pavilion",
      "5 minutes from Balewadi High Street & Mumbai–Pune Expressway",
    ],
    tags: ["ultra-luxury", "low-density", "baner", "balewadi", "3bhk", "4bhk", "penthouse", "lagoon", "executive"],
    floorPlans: [
      {
        id: "3bhk-grande",
        label: "3 BHK Grande",
        type: "3 BHK + Study Deck",
        carpetArea: "1,121 – 1,285 sq. ft.",
        balconyArea: "165 sq. ft.",
        price: "₹2.15 Cr* Onwards",
        highlights: ["Corner unit with 270° cross-ventilation", "Double-glazed acoustic windows", "Walk-in wardrobe niche"],
      },
      {
        id: "4bhk-legacy",
        label: "4 BHK Legacy",
        type: "4 BHK + Sky Deck",
        carpetArea: "1,690 – 1,895 sq. ft.",
        balconyArea: "240 sq. ft.",
        price: "₹3.25 Cr* Onwards",
        highlights: ["Private foyer & biometric smart main door", "Separate utility & staff quarters", "Italian marble flooring"],
      },
      {
        id: "4.5bhk-penthouse",
        label: "4.5 BHK Signature",
        type: "4.5 BHK + Private Lounge",
        carpetArea: "2,180 – 2,326 sq. ft.",
        balconyArea: "340 sq. ft.",
        price: "₹4.35 Cr* Onwards",
        highlights: ["Unobstructed river & hill views", "Dry & wet kitchen layout", "3 covered EV-ready parking bays"],
      },
    ],
    amenities: [
      {
        zone: "Grand Lagoon & Clubhouse",
        description: "Resort-scale water and wellness experiences.",
        items: ["Family Lagoon & Cabana Deck", "Temperature-Controlled Aqua Gym Pool", "Luxury Spa, Sauna & Steam Suites", "Grill & Dine Island Pavilion"],
      },
      {
        zone: "Executive & Creative Studios",
        description: "Curated spaces for founders and leaders.",
        items: ["Soundproof Podcast Studio", "Private Boardrooms & Co-Working Lounge", "Artisan Coffee Bar & Library", "Concierge & Valet Desk"],
      },
    ],
    connectivity: [
      { landmark: "Balewadi High Street", category: "Lifestyle", distance: "2.4 km", time: "6 mins" },
      { landmark: "Hinjewadi Phase 1 IT Park", category: "IT & Business", distance: "5.2 km", time: "12 mins" },
      { landmark: "Balewadi Metro Station", category: "Transit", distance: "2.8 km", time: "7 mins" },
      { landmark: "Jupiter Hospital, Baner", category: "Healthcare", distance: "3.9 km", time: "9 mins" },
    ],
    specifications: [
      { category: "Structure", details: "Earthquake-resistant RCC shear-wall Aluform construction" },
      { category: "Flooring", details: "Imported marble-finish vitrified slabs in living/dining; engineered wood in master bedroom" },
      { category: "Smart Home", details: "Video door phone, digital lock, app-controlled lighting & AC automation" },
    ],
  },
  {
    slug: "kohinoor-avantara-downtown-wakad-pune",
    ogKey: "avantara",
    name: "Kohinoor Avantara",
    tagline: "80+ Curated Amenities in Downtown Wakad",
    category: "Residential",
    segment: "Premium",
    relevanceTier: "Integrated Green Townships",
    zone: "Wakad & Punawale",
    location: "Downtown Wakad, Pune West",
    address: "Near Bhumkar Chowk, Downtown Wakad, Pune 411057",
    status: "Ongoing",
    possession: "Jun 2027",
    reraNumber: "P52100054321",
    startingPrice: "₹98 L*",
    priceLakhs: 98,
    configurationsSummary: "2 & 3 BHK & 3 BHK Duplexes",
    bedrooms: [2, 3],
    landParcel: "8.66 Acres",
    towers: "8 High-Rise Towers",
    heroImage: "/images/hero-skyline.jpg",
    galleryImages: ["/images/hero-skyline.jpg", "/images/satori-luxury.jpg"],
    accentColor: "#D4AF37",
    overview:
      "Spread across 8.66 sprawling acres in Downtown Wakad, Kohinoor Avantara redefines modern family living with 80+ lifestyle amenities thoughtfully zoned into eight thematic worlds—Agaman, Prakriti, Aarogya, Tarang, Khel Kud, Sukoon, Vishram, and Milan.",
    architecturalNote:
      "Designed for effortless urban connectivity with grand vehicle-free podiums, wide internal boulevards, and Vaastu-compliant layouts.",
    keyHighlights: [
      "80+ amenities across 8 thematic lifestyle zones",
      "Rare 3 BHK Duplex residences with double-height living",
      "Direct access to Mumbai–Bengaluru Highway & Bhumkar Chowk",
      "Grand multi-level clubhouse with Olympic-length pool",
    ],
    tags: ["wakad", "2bhk", "3bhk", "duplex", "amenities", "family", "highway", "premium"],
    floorPlans: [
      {
        id: "2bhk-smart",
        label: "2 BHK Optima",
        type: "2 BHK Residence",
        carpetArea: "704 – 768 sq. ft.",
        balconyArea: "92 sq. ft.",
        price: "₹98 L* Onwards",
        highlights: ["Zero-wastage corridor design", "Attached dry balcony & utility space", "Spacious living deck"],
      },
      {
        id: "3bhk-luxury",
        label: "3 BHK Royale",
        type: "3 BHK Residence",
        carpetArea: "965 – 1,090 sq. ft.",
        balconyArea: "128 sq. ft.",
        price: "₹1.38 Cr* Onwards",
        highlights: ["Dual-aspect living & dining zone", "Two master-sized bedrooms", "Work-from-home alcove"],
      },
      {
        id: "3bhk-duplex",
        label: "3 BHK Duplex",
        type: "3 BHK Sky Duplex",
        carpetArea: "1,240 – 1,297 sq. ft.",
        balconyArea: "180 sq. ft.",
        price: "₹1.75 Cr* Onwards",
        highlights: ["Double-height 20 ft. living volume", "Internal designer staircase", "Panoramic Wakad skyline views"],
      },
    ],
    amenities: [
      {
        zone: "Tarang & Aarogya",
        description: "Holistic health and aquatic recreation.",
        items: ["Infinity-Edge Swimming Pool", "CrossFit & Indoor Gymnasium", "Yoga & Zumba Studio", "Reflexology Walk"],
      },
      {
        zone: "Prakriti & Khel Kud",
        description: "Nature and active sports.",
        items: ["Aromatic Herb Garden", "Multi-purpose Sports Court", "Grand Banquet Hall", "600m Continuous Jogging Loop"],
      },
    ],
    connectivity: [
      { landmark: "Bhumkar Chowk (NH-48)", category: "Transit", distance: "0.9 km", time: "3 mins" },
      { landmark: "Hinjewadi Phase 1", category: "IT & Business", distance: "3.5 km", time: "9 mins" },
      { landmark: "Phoenix Mall of the Millennium", category: "Lifestyle", distance: "2.1 km", time: "5 mins" },
    ],
    specifications: [
      { category: "Structure", details: "RCC framed structure with earthquake resistance as per Zone III" },
      { category: "Flooring", details: "800x800mm vitrified tiles across living, dining, and bedrooms" },
    ],
  },
  {
    slug: "kohinoor-central-park-hinjewadi-phase-2-pune",
    ogKey: "central-park",
    name: "Kohinoor Central Park",
    tagline: "13.5-Acre Biophilic Township Inspired by New York",
    category: "Residential",
    segment: "Township",
    relevanceTier: "Integrated Green Townships",
    zone: "Hinjewadi",
    location: "Hinjewadi Phase 2, Pune",
    address: "Central Park Avenue, Hinjewadi Phase 2, Pune 411057",
    status: "Ongoing",
    possession: "Dec 2027",
    reraNumber: "P52100056789",
    startingPrice: "₹89 L*",
    priceLakhs: 89,
    configurationsSummary: "2, 3 BHK & 3 BHK Duplex",
    bedrooms: [2, 3],
    landParcel: "13.5 Acres",
    towers: "10 Towers • 2.5-Acre Central Park",
    heroImage: "/images/hero-skyline.jpg",
    galleryImages: ["/images/hero-skyline.jpg", "/images/satori-luxury.jpg"],
    accentColor: "#B89B5E",
    overview:
      "Anchored around a breathtaking 2.5-acre vehicle-free central green park, Kohinoor Central Park brings Manhattan-inspired biophilic living to Hinjewadi Phase 2. With 10 high-rise towers framing lush meadows, elevated nature walks, and an indoor heated pool.",
    architecturalNote:
      "Over 70% open-to-sky landscape with 1,200+ native trees, rainwater bioswales, and co-working pavilions nestled in nature.",
    keyHighlights: [
      "2.5-acre central green park at the heart of 13.5 acres",
      "Elevated tree-top nature walkway & biophilic co-working pods",
      "All-weather indoor swimming pool & squash courts",
      "Walk-to-work proximity to Hinjewadi IT campuses",
    ],
    tags: ["hinjewadi", "township", "biophilic", "central-park", "central-avenue", "2bhk", "3bhk", "it-hub", "investor"],
    floorPlans: [
      {
        id: "2bhk-park",
        label: "2 BHK Parkview",
        type: "2 BHK",
        carpetArea: "725 – 790 sq. ft.",
        price: "₹89 L* Onwards",
        highlights: ["Overlooking the 2.5-acre central green", "Wide L-shaped living/dining", "Optimal daylighting"],
      },
      {
        id: "3bhk-meadow",
        label: "3 BHK Meadow",
        type: "3 BHK",
        carpetArea: "995 – 1,110 sq. ft.",
        price: "₹1.24 Cr* Onwards",
        highlights: ["3-side open ventilation", "Master suite with park-facing deck", "Separate powder room"],
      },
    ],
    amenities: [
      {
        zone: "The 2.5-Acre Central Lawn",
        description: "Expansive green commons for community life.",
        items: ["Elevated Nature Canopy Walk", "Outdoor Amphitheatre", "Pet Park & Picnic Meadows", "Cycling & Skating Track"],
      },
      {
        zone: "Club Central",
        description: "50+ all-season indoor and outdoor facilities.",
        items: ["Indoor Temperature-Controlled Pool", "Squash Courts", "Biophilic Co-Working Pods", "Indoor Badminton"],
      },
    ],
    connectivity: [
      { landmark: "Infosys & Wipro Campus", category: "IT & Business", distance: "1.5 km", time: "4 mins" },
      { landmark: "Hinjewadi Phase 2 Metro", category: "Transit", distance: "1.8 km", time: "5 mins" },
    ],
    specifications: [
      { category: "Structure", details: "Aluform monolithic RCC construction" },
      { category: "Sustainability", details: "STP recycled water for landscaping, organic waste converter" },
    ],
  },
  {
    slug: "kohinoor-kaleido-new-kharadi-pune",
    ogKey: "kaleido",
    name: "Kohinoor Kaleido",
    tagline: "Vibrant 14-Acre Master Community in New Kharadi",
    category: "Residential",
    segment: "Township",
    relevanceTier: "Integrated Green Townships",
    zone: "Kharadi & Dhanori",
    location: "New Kharadi – Wagholi Annex, East Pune",
    address: "Kaleido Boulevard, New Kharadi Annex, Pune 412207",
    status: "Ongoing",
    possession: "Mar 2027",
    reraNumber: "P52100049812",
    startingPrice: "₹62 L*",
    priceLakhs: 62,
    configurationsSummary: "1, 2 & 3 BHK Residences",
    bedrooms: [1, 2, 3],
    landParcel: "14 Acres",
    towers: "12 Towers • Phase I & II",
    heroImage: "/images/satori-luxury.jpg",
    galleryImages: ["/images/satori-luxury.jpg", "/images/hero-skyline.jpg"],
    accentColor: "#C8A464",
    overview:
      "Located in Pune's fastest-appreciating eastern IT corridor, Kohinoor Kaleido is a vibrant 14-acre integrated community crafted for modern professionals and growing families, minutes from EON IT Park & WTC Kharadi.",
    architecturalNote:
      "Designed with bright sunlit courtyards, wide pedestrian spines, and a grand two-floor clubhouse.",
    keyHighlights: [
      "14-acre sprawling community with Phase II now open",
      "Grand 2-floor clubhouse with indoor & outdoor gyms",
      "Adventure climbing wall, tennis court & kids water play",
      "12 minutes from EON IT Park & WTC Kharadi",
    ],
    tags: ["kharadi", "east-pune", "1bhk", "2bhk", "3bhk", "township", "first-home", "investor"],
    floorPlans: [
      {
        id: "1bhk-kaleido",
        label: "1 BHK Studio+",
        type: "1 BHK",
        carpetArea: "481 – 515 sq. ft.",
        price: "₹62 L* Onwards",
        highlights: ["Ideal for IT professionals & rental yield", "Full-sized balcony", "Modular kitchen space"],
      },
      {
        id: "2bhk-kaleido",
        label: "2 BHK Comfort",
        type: "2 BHK",
        carpetArea: "695 – 780 sq. ft.",
        price: "₹84 L* Onwards",
        highlights: ["Spacious living-dining axis", "2 full bathrooms", "Cross-ventilated bedrooms"],
      },
      {
        id: "3bhk-kaleido",
        label: "3 BHK Grand",
        type: "3 BHK",
        carpetArea: "1,050 – 1,359 sq. ft.",
        price: "₹1.28 Cr* Onwards",
        highlights: ["Expansive corner layout", "Walk-in utility balcony", "Dedicated study nook"],
      },
    ],
    amenities: [
      {
        zone: "Club Kaleido & Outdoor Adventure",
        description: "Active lifestyle zones for every generation.",
        items: ["Swimming Pool & Kids Splash Pool", "Climbing Wall Zone", "Full-Size Tennis Court", "Two-Floor Clubhouse"],
      },
    ],
    connectivity: [
      { landmark: "EON IT Park & WTC Kharadi", category: "IT & Business", distance: "5.8 km", time: "12 mins" },
      { landmark: "Pune International Airport", category: "Transit", distance: "10.5 km", time: "22 mins" },
    ],
    specifications: [
      { category: "Structure", details: "Earthquake-resistant RCC structure with AAC block masonry" },
      { category: "Flooring", details: "Vitrified tiles in all rooms; anti-skid ceramic tiles in toilets" },
    ],
  },
  {
    slug: "kohinoor-riverdale-kharadi-riverside-pune",
    ogKey: "riverdale",
    name: "Kohinoor Riverdale",
    tagline: "Serene Riverside Residences in Kharadi",
    category: "Residential",
    segment: "Ultra-Luxury",
    relevanceTier: "Ultra-Luxury & Signature",
    zone: "Kharadi & Dhanori",
    location: "Kharadi Riverside, East Pune",
    address: "Riverdale Enclave, Kharadi, Pune 411014",
    status: "Nearing Possession",
    possession: "Jun 2026",
    reraNumber: "P52100044510",
    startingPrice: "₹1.12 Cr*",
    priceLakhs: 112,
    configurationsSummary: "2 & 3 BHK Riverside Homes",
    bedrooms: [2, 3],
    landParcel: "5.8 Acres",
    towers: "4 Riverside Towers",
    heroImage: "/images/satori-luxury.jpg",
    galleryImages: ["/images/satori-luxury.jpg", "/images/hero-skyline.jpg"],
    accentColor: "#C8A464",
    overview:
      "Positioned along the tranquil Mula-Mutha riverside belt in Kharadi, Kohinoor Riverdale offers rare waterfront calm minutes from East Pune's largest IT and financial district.",
    architecturalNote:
      "Stepped riverside promenade with infinity viewing decks, private cabanas, and elevated clubhouse.",
    keyHighlights: [
      "Scenic riverfront views in prime Kharadi",
      "6 minutes from EON IT Park & Gera Commerzone",
      "Nearing possession with sample flat ready",
    ],
    tags: ["kharadi", "riverside", "ultra-luxury", "2bhk", "3bhk", "nearing-possession"],
    floorPlans: [
      {
        id: "2bhk-river",
        label: "2 BHK Riverview",
        type: "2 BHK",
        carpetArea: "760 – 835 sq. ft.",
        price: "₹1.12 Cr* Onwards",
        highlights: ["Unobstructed river breeze", "Full-height sliding doors", "Designer kitchen"],
      },
      {
        id: "3bhk-river",
        label: "3 BHK Waterfront",
        type: "3 BHK",
        carpetArea: "1,080 – 1,240 sq. ft.",
        price: "₹1.55 Cr* Onwards",
        highlights: ["Panoramic riverfront deck", "Dual master suites", "Home automation ready"],
      },
    ],
    amenities: [
      {
        zone: "Riverfront Promenade",
        description: "Tranquil waterfront leisure.",
        items: ["Riverside Infinity Viewing Deck", "Resort Pool & Sun Loungers", "Indoor Squash & Gym", "Riverfront Yoga Pavilion"],
      },
    ],
    connectivity: [
      { landmark: "EON IT Park", category: "IT & Business", distance: "2.5 km", time: "6 mins" },
      { landmark: "Pune International Airport", category: "Transit", distance: "7.8 km", time: "16 mins" },
    ],
    specifications: [
      { category: "Structure", details: "High-grade RCC shear-wall construction" },
      { category: "Glazing", details: "Floor-to-ceiling toughened glass sliders" },
    ],
  },
  {
    slug: "kohinoor-famville-hinjewadi-phase-2-pune",
    ogKey: "famville",
    name: "Kohinoor Famville",
    tagline: "Thoughtfully Crafted Family Homes in Hinjewadi",
    category: "Residential",
    segment: "Premium",
    relevanceTier: "Integrated Green Townships",
    zone: "Hinjewadi",
    location: "Hinjewadi Phase 2 – Maan, Pune",
    address: "Famville Road, Maan, Hinjewadi Phase 2, Pune 411057",
    status: "Ongoing",
    possession: "Dec 2026",
    reraNumber: "P52100051623",
    startingPrice: "₹84 L*",
    priceLakhs: 84,
    configurationsSummary: "2 & 3 BHK Family Residences",
    bedrooms: [2, 3],
    landParcel: "5.2 Acres",
    towers: "5 Residential Towers",
    heroImage: "/images/hero-skyline.jpg",
    galleryImages: ["/images/hero-skyline.jpg", "/images/satori-luxury.jpg"],
    accentColor: "#C8A464",
    overview:
      "Built around multi-generational family bonding, Kohinoor Famville in Hinjewadi Phase 2 combines child-safe vehicle-free zones, senior citizen corners, and spacious 2 & 3 BHK residences.",
    architecturalNote:
      "Maximizes natural light and usable carpet area, eliminating dead corridors.",
    keyHighlights: [
      "Child-safe podium with dedicated creche & learning zones",
      "MahaRERA registered (P52100051623) with fast-track construction",
      "5 minutes from Hinjewadi Phase 2 IT campuses",
    ],
    tags: ["hinjewadi", "family", "2bhk", "3bhk", "it-hub", "creche"],
    floorPlans: [
      {
        id: "2bhk-fam",
        label: "2 BHK Family",
        type: "2 BHK",
        carpetArea: "715 – 775 sq. ft.",
        price: "₹84 L* Onwards",
        highlights: ["Spacious kitchen with utility", "Podium garden view", "Vaastu-aligned entrance"],
      },
      {
        id: "3bhk-fam",
        label: "3 BHK Family+",
        type: "3 BHK",
        carpetArea: "980 – 1,085 sq. ft.",
        price: "₹1.15 Cr* Onwards",
        highlights: ["Large master suite", "Dual balconies", "Dedicated dining alcove"],
      },
    ],
    amenities: [
      {
        zone: "Family & Kids Ecosystem",
        description: "Designed for children, parents, and grandparents.",
        items: ["Swimming Pool & Kids Pool", "Indoor Creche & Tuition Room", "Senior Citizen Sit-out Plaza", "Jogging Track"],
      },
    ],
    connectivity: [
      { landmark: "TCS / Cognizant Phase 2", category: "IT & Business", distance: "2.2 km", time: "6 mins" },
      { landmark: "Hinjewadi Metro Line 3", category: "Transit", distance: "2.0 km", time: "5 mins" },
    ],
    specifications: [
      { category: "Structure", details: "RCC shear-wall construction with eco-friendly AAC blocks" },
    ],
  },
  {
    slug: "kohinoor-uptown-avenue-punawale-pune",
    ogKey: "uptown-avenue",
    name: "Kohinoor Uptown Avenue",
    tagline: "Boulevard-Style Living in Punawale",
    category: "Residential",
    segment: "Premium",
    relevanceTier: "Smart Urban & First-Home",
    zone: "Wakad & Punawale",
    location: "Punawale, Pune West",
    address: "Uptown Boulevard, Near Kate Wasti, Punawale, Pune 411033",
    status: "Ongoing",
    possession: "Sep 2027",
    reraNumber: "P52100055120",
    startingPrice: "₹78 L*",
    priceLakhs: 78,
    configurationsSummary: "2 & 3 BHK Boulevard Residences",
    bedrooms: [2, 3],
    landParcel: "6.4 Acres",
    towers: "6 Boulevard Towers",
    heroImage: "/images/satori-luxury.jpg",
    galleryImages: ["/images/satori-luxury.jpg", "/images/hero-skyline.jpg"],
    accentColor: "#C8A464",
    overview:
      "Inspired by European tree-lined boulevards, Kohinoor Uptown Avenue in Punawale pairs high-street retail convenience with serene residential towers right off the Mumbai–Pune Expressway.",
    architecturalNote:
      "Linear central boulevard spine connecting retail plazas, shaded pergolas, and elevated clubhouse decks.",
    keyHighlights: [
      "Tree-lined pedestrian boulevard & high-street retail",
      "2 minutes from Mumbai–Pune Expressway & NH-48",
      "Rooftop stargazing deck & co-working lounge",
    ],
    tags: ["punawale", "wakad", "2bhk", "3bhk", "expressway", "first-home"],
    floorPlans: [
      {
        id: "2bhk-uptown",
        label: "2 BHK Boulevard",
        type: "2 BHK",
        carpetArea: "723 – 796 sq. ft.",
        price: "₹78 L* Onwards",
        highlights: ["Wide balcony overlooking boulevard", "Smart kitchen layout", "Cross ventilation"],
      },
      {
        id: "3bhk-uptown",
        label: "3 BHK Avenue",
        type: "3 BHK",
        carpetArea: "982 – 1,276 sq. ft.",
        price: "₹1.08 Cr* Onwards",
        highlights: ["Expansive living-dining", "2 master bedrooms", "Walk-in closet space"],
      },
    ],
    amenities: [
      {
        zone: "Boulevard & Sky Deck",
        description: "Urban elegance meets community warmth.",
        items: ["Rooftop Stargazing Deck", "Clubhouse & Swimming Pool", "Co-Working Café", "Multipurpose Court"],
      },
    ],
    connectivity: [
      { landmark: "Mumbai–Pune Expressway", category: "Transit", distance: "1.1 km", time: "3 mins" },
      { landmark: "Hinjewadi IT Park", category: "IT & Business", distance: "4.8 km", time: "10 mins" },
    ],
    specifications: [
      { category: "Structure", details: "Earthquake-resistant RCC frame" },
    ],
  },
  {
    slug: "kohinoor-courtyard-one-wakad-pune",
    ogKey: "courtyard-one",
    name: "Kohinoor Courtyard One",
    tagline: "Timeless Courtyard Residences in Wakad",
    category: "Residential",
    segment: "Premium",
    relevanceTier: "Ready-to-Move Communities",
    zone: "Wakad & Punawale",
    location: "Wakad, Pune West",
    address: "Courtyard One Road, Near Dutta Mandir, Wakad, Pune 411057",
    status: "Ready to Move",
    possession: "Ready Possession",
    reraNumber: "P52100023456",
    startingPrice: "₹1.05 Cr*",
    priceLakhs: 105,
    configurationsSummary: "2 & 3 BHK Ready Residences",
    bedrooms: [2, 3],
    landParcel: "4.5 Acres",
    towers: "4 Completed Towers",
    heroImage: "/images/hero-skyline.jpg",
    galleryImages: ["/images/hero-skyline.jpg", "/images/satori-luxury.jpg"],
    accentColor: "#C8A464",
    overview:
      "A thriving, inhabited residential community in prime Wakad, Kohinoor Courtyard One exemplifies the 'Sada Sukhi Raho' promise with ready-to-move homes, established social infrastructure, and lush central courtyards.",
    architecturalNote:
      "Traditional Indian courtyard planning reimagined for contemporary urban apartments.",
    keyHighlights: [
      "Ready-to-move-in community with 400+ resident families",
      "Operational clubhouse, pool, and landscaped courtyard",
      "Zero GST on ready possession units",
    ],
    tags: ["wakad", "ready-to-move", "zero-gst", "2bhk", "3bhk", "immediate-possession"],
    floorPlans: [
      {
        id: "2bhk-co",
        label: "2 BHK Classic",
        type: "2 BHK",
        carpetArea: "745 – 810 sq. ft.",
        price: "₹1.05 Cr* Onwards",
        highlights: ["Ready for immediate possession", "Courtyard-facing deck", "Zero GST"],
      },
      {
        id: "3bhk-co",
        label: "3 BHK Courtyard",
        type: "3 BHK",
        carpetArea: "1,020 – 1,140 sq. ft.",
        price: "₹1.42 Cr* Onwards",
        highlights: ["Corner privacy", "Spacious bedrooms", "Established society"],
      },
    ],
    amenities: [
      {
        zone: "Operational Community Club",
        description: "Enjoy every amenity from day one.",
        items: ["Operational Swimming Pool", "Equipped Fitness Center", "Central Courtyard Lawn", "Children's Play Area"],
      },
    ],
    connectivity: [
      { landmark: "Wakad Chowk", category: "Transit", distance: "1.2 km", time: "4 mins" },
      { landmark: "Hinjewadi Phase 1", category: "IT & Business", distance: "3.2 km", time: "8 mins" },
    ],
    specifications: [
      { category: "Structure", details: "Completed RCC structure with Occupancy Certificate (OC)" },
    ],
  },
  {
    slug: "kohinoor-royale-towers-hinjewadi-pune",
    ogKey: "royale-towers",
    name: "Kohinoor Royale Towers",
    tagline: "Elevated Riverside High-Rises in Hinjewadi",
    category: "Residential",
    segment: "Premium",
    relevanceTier: "Ultra-Luxury & Signature",
    zone: "Hinjewadi",
    location: "Hinjewadi Riverside, Pune West",
    address: "Royale Enclave, Hinjewadi Phase 1 Riverside, Pune 411057",
    status: "Ongoing",
    possession: "Dec 2027",
    reraNumber: "P52100059011",
    startingPrice: "₹96 L*",
    priceLakhs: 96,
    configurationsSummary: "2 & 3 BHK Skyline Residences",
    bedrooms: [2, 3],
    landParcel: "5.5 Acres",
    towers: "4 High-Rise Towers • 28 Storeys",
    heroImage: "/images/hero-skyline.jpg",
    galleryImages: ["/images/hero-skyline.jpg", "/images/satori-luxury.jpg"],
    accentColor: "#C8A464",
    overview:
      "Soaring 28 storeys above Hinjewadi's riverside greens, Kohinoor Royale Towers pairs panoramic hill views with sky-level leisure lounges and swift access to Phase 1 IT hubs.",
    architecturalNote:
      "Vertical glass-and-concrete silhouette with sky-deck promenades on the 28th floor.",
    keyHighlights: [
      "28-storey high-rise towers with rooftop sky lounge",
      "Riverside promenade and infinity viewing deck",
      "4 minutes from Hinjewadi Phase 1 & Wakad",
    ],
    tags: ["hinjewadi", "high-rise", "riverside", "2bhk", "3bhk", "sky-lounge"],
    floorPlans: [
      {
        id: "2bhk-royale",
        label: "2 BHK Sky",
        type: "2 BHK",
        carpetArea: "740 – 810 sq. ft.",
        price: "₹96 L* Onwards",
        highlights: ["Elevated river & hill view", "Cross-ventilated layout", "Smart lock entry"],
      },
      {
        id: "3bhk-royale",
        label: "3 BHK Crown",
        type: "3 BHK",
        carpetArea: "1,040 – 1,180 sq. ft.",
        price: "₹1.35 Cr* Onwards",
        highlights: ["Corner sky-deck", "Two master bedrooms", "Walk-in utility"],
      },
    ],
    amenities: [
      {
        zone: "Sky Lounge & Podium",
        description: "Elevated recreation above the skyline.",
        items: ["Rooftop Stargazing & Sky Lounge", "Infinity Pool", "Indoor Badminton", "Riverside Jogging Track"],
      },
    ],
    connectivity: [
      { landmark: "Hinjewadi Phase 1", category: "IT & Business", distance: "1.8 km", time: "4 mins" },
      { landmark: "Wakad Bridge (NH-48)", category: "Transit", distance: "2.9 km", time: "7 mins" },
    ],
    specifications: [
      { category: "Structure", details: "Aluform monolithic high-rise RCC construction" },
    ],
  },
  {
    slug: "kohinoor-regalia-towers-wakad-pune",
    ogKey: "regalia-towers",
    name: "Kohinoor Regalia Towers",
    tagline: "Refined Urban Residences in Prime Wakad",
    category: "Residential",
    segment: "Premium",
    relevanceTier: "Ready-to-Move Communities",
    zone: "Wakad & Punawale",
    location: "Wakad, Pune West",
    address: "Regalia Avenue, Wakad, Pune 411057",
    status: "Nearing Possession",
    possession: "Aug 2026",
    reraNumber: "P52100048219",
    startingPrice: "₹92 L*",
    priceLakhs: 92,
    configurationsSummary: "2 & 3 BHK Boutique Homes",
    bedrooms: [2, 3],
    landParcel: "3.8 Acres",
    towers: "3 Boutique Towers",
    heroImage: "/images/satori-luxury.jpg",
    galleryImages: ["/images/satori-luxury.jpg", "/images/hero-skyline.jpg"],
    accentColor: "#C8A464",
    overview:
      "Set in an established residential pocket of Wakad, Kohinoor Regalia Towers offers boutique privacy, sunlit 2 & 3 BHK homes, and fast possession timelines.",
    architecturalNote:
      "Intimate 3-tower enclave designed around a shaded central podium garden.",
    keyHighlights: [
      "Nearing possession in prime Wakad",
      "Walkable distance to schools, hospitals, and Phoenix Mall",
      "Low-density boutique community feel",
    ],
    tags: ["wakad", "nearing-possession", "2bhk", "3bhk", "boutique"],
    floorPlans: [
      {
        id: "2bhk-regalia",
        label: "2 BHK Regalia",
        type: "2 BHK",
        carpetArea: "715 – 765 sq. ft.",
        price: "₹92 L* Onwards",
        highlights: ["Efficient family plan", "Shaded sit-out balcony", "Quick possession"],
      },
      {
        id: "3bhk-regalia",
        label: "3 BHK Regalia",
        type: "3 BHK",
        carpetArea: "990 – 1,075 sq. ft.",
        price: "₹1.29 Cr* Onwards",
        highlights: ["Dual balconies", "Spacious kitchen", "Corner ventilation"],
      },
    ],
    amenities: [
      {
        zone: "Podium Club",
        description: "Thoughtful everyday wellness.",
        items: ["Swimming Pool", "Gymnasium", "Multipurpose Hall", "Landscaped Lawn"],
      },
    ],
    connectivity: [
      { landmark: "Phoenix Mall of the Millennium", category: "Lifestyle", distance: "1.5 km", time: "4 mins" },
      { landmark: "Hinjewadi Phase 1", category: "IT & Business", distance: "3.4 km", time: "8 mins" },
    ],
    specifications: [
      { category: "Structure", details: "RCC frame with AAC blocks and textured exterior paint" },
    ],
  },
  {
    slug: "kohinoor-woodshire-bhugaon-bavdhan-pune",
    ogKey: "woodshire",
    name: "Kohinoor Woodshire",
    tagline: "Serene Forest-Edge Living in Bhugaon, Bavdhan",
    category: "Residential",
    segment: "Township",
    relevanceTier: "Integrated Green Townships",
    zone: "Bavdhan & Talegaon",
    location: "Bhugaon – Bavdhan Annex, Pune West",
    address: "Paud Road, Near Bhugaon Lake, Bavdhan Annex, Pune 412115",
    status: "Ongoing",
    possession: "Jun 2027",
    reraNumber: "P52100051109",
    startingPrice: "₹74 L*",
    priceLakhs: 74,
    configurationsSummary: "2 & 3 BHK Hill-View Homes",
    bedrooms: [2, 3],
    landParcel: "9.2 Acres",
    towers: "7 Hill-Facing Towers",
    heroImage: "/images/hero-skyline.jpg",
    galleryImages: ["/images/hero-skyline.jpg", "/images/satori-luxury.jpg"],
    accentColor: "#B89B5E",
    overview:
      "Surrounded by the lush Sahyadri foothills of Bhugaon near Bavdhan and Kothrud, Kohinoor Woodshire offers crisp mountain air, forest trails, and effortless 15-minute access to Chandni Chowk and Kothrud.",
    architecturalNote:
      "Contoured hill-slope masterplan preserving natural tree cover and valley views.",
    keyHighlights: [
      "Panoramic Sahyadri hill & forest views",
      "12 minutes from Chandni Chowk & Kothrud Metro",
      "Nature trails, organic orchard & valley-view clubhouse",
    ],
    tags: ["bhugaon", "bavdhan", "kothrud", "green", "hills", "2bhk", "3bhk", "peaceful"],
    floorPlans: [
      {
        id: "2bhk-wood",
        label: "2 BHK Valley",
        type: "2 BHK",
        carpetArea: "710 – 780 sq. ft.",
        price: "₹74 L* Onwards",
        highlights: ["Unobstructed hill views", "Wide sit-out deck", "Natural cross-breeze"],
      },
      {
        id: "3bhk-wood",
        label: "3 BHK Woods",
        type: "3 BHK",
        carpetArea: "960 – 1,095 sq. ft.",
        price: "₹1.04 Cr* Onwards",
        highlights: ["Corner valley orientation", "Large master suite", "Utility balcony"],
      },
    ],
    amenities: [
      {
        zone: "Forest & Valley Club",
        description: "Nature-first living at the Sahyadri foothills.",
        items: ["Valley-View Infinity Pool", "Forest Meditation Trail", "Organic Orchard", "Clubhouse & Gym"],
      },
    ],
    connectivity: [
      { landmark: "Chandni Chowk Interchange", category: "Transit", distance: "5.2 km", time: "10 mins" },
      { landmark: "Vanaz Metro Station, Kothrud", category: "Transit", distance: "7.8 km", time: "15 mins" },
    ],
    specifications: [
      { category: "Structure", details: "Earthquake-resistant RCC structure with rainwater harvesting" },
    ],
  },
  {
    slug: "kohinoor-viva-city-dhanori-pune",
    ogKey: "viva-city",
    name: "Kohinoor Viva City",
    tagline: "Vibrant Integrated Community in Dhanori, East Pune",
    category: "Residential",
    segment: "Township",
    relevanceTier: "Smart Urban & First-Home",
    zone: "Kharadi & Dhanori",
    location: "Dhanori – Lohegaon Corridor, East Pune",
    address: "Viva City Avenue, Dhanori, Pune 411015",
    status: "Ongoing",
    possession: "Dec 2026",
    reraNumber: "P52100047892",
    startingPrice: "₹68 L*",
    priceLakhs: 68,
    configurationsSummary: "2 & 3 BHK Smart Homes",
    bedrooms: [2, 3],
    landParcel: "7.4 Acres",
    towers: "6 Towers",
    heroImage: "/images/satori-luxury.jpg",
    galleryImages: ["/images/satori-luxury.jpg", "/images/hero-skyline.jpg"],
    accentColor: "#C8A464",
    overview:
      "Minutes from Pune International Airport and Viman Nagar, Kohinoor Viva City in Dhanori delivers lively community living with 30+ lifestyle amenities and smart home features.",
    architecturalNote:
      "Central social plaza surrounded by six mid-to-high-rise residential towers.",
    keyHighlights: [
      "10 minutes from Pune Airport & Viman Nagar",
      "30+ lifestyle amenities with swimming pool & clubhouse",
      "High rental demand from Viman Nagar & Kharadi IT hubs",
    ],
    tags: ["dhanori", "viman-nagar", "airport", "2bhk", "3bhk", "first-home", "investor"],
    floorPlans: [
      {
        id: "2bhk-viva",
        label: "2 BHK Viva",
        type: "2 BHK",
        carpetArea: "685 – 745 sq. ft.",
        price: "₹68 L* Onwards",
        highlights: ["Smart lock & automation ready", "Attached balcony", "High rental yield"],
      },
      {
        id: "3bhk-viva",
        label: "3 BHK Viva+",
        type: "3 BHK",
        carpetArea: "945 – 1,030 sq. ft.",
        price: "₹94 L* Onwards",
        highlights: ["Spacious family living", "Two bathrooms + powder room", "Garden view"],
      },
    ],
    amenities: [
      {
        zone: "Viva Club",
        description: "Social and fitness spaces for young families.",
        items: ["Swimming Pool", "Co-Working Hub", "Indoor Games", "Kids Play Park"],
      },
    ],
    connectivity: [
      { landmark: "Pune International Airport", category: "Transit", distance: "5.0 km", time: "10 mins" },
      { landmark: "Phoenix Marketcity, Viman Nagar", category: "Lifestyle", distance: "6.4 km", time: "14 mins" },
    ],
    specifications: [
      { category: "Structure", details: "RCC frame with eco-friendly AAC blocks" },
    ],
  },
  {
    slug: "kohinoor-viva-pixel-dhanori-pune",
    ogKey: "viva-pixel",
    name: "Kohinoor Viva Pixel",
    tagline: "Smart-Sized 1 & 2 BHK Homes for Young Pune",
    category: "Residential",
    segment: "Smart Living",
    relevanceTier: "Smart Urban & First-Home",
    zone: "Kharadi & Dhanori",
    location: "Dhanori, East Pune",
    address: "Viva Pixel Lane, Dhanori, Pune 411015",
    status: "New Launch",
    possession: "Dec 2027",
    reraNumber: "P52100061204",
    startingPrice: "₹49 L*",
    priceLakhs: 49,
    configurationsSummary: "1 & 2 BHK Smart Residences",
    bedrooms: [1, 2],
    landParcel: "3.2 Acres",
    towers: "3 Smart Towers",
    heroImage: "/images/hero-skyline.jpg",
    galleryImages: ["/images/hero-skyline.jpg", "/images/satori-luxury.jpg"],
    accentColor: "#C8A464",
    overview:
      "Crafted for first-time homebuyers and savvy investors, Kohinoor Viva Pixel offers ultra-efficient 1 & 2 BHK residences in Dhanori with zero wasted space and rooftop leisure zones.",
    architecturalNote:
      "Compact, sunlit floor plans paired with shared rooftop co-working and fitness decks.",
    keyHighlights: [
      "Accessible entry pricing from ₹49 L* in East Pune",
      "Rooftop co-working lounge & open-air cinema",
      "Strong rental yield near Viman Nagar & Kharadi",
    ],
    tags: ["dhanori", "1bhk", "2bhk", "budget", "first-home", "investor", "smart"],
    floorPlans: [
      {
        id: "1bhk-pixel",
        label: "1 BHK Pixel",
        type: "1 BHK",
        carpetArea: "445 – 480 sq. ft.",
        price: "₹49 L* Onwards",
        highlights: ["Zero-wastage plan", "Balcony deck", "Ideal starter home"],
      },
      {
        id: "2bhk-pixel",
        label: "2 BHK Pixel+",
        type: "2 BHK",
        carpetArea: "645 – 695 sq. ft.",
        price: "₹66 L* Onwards",
        highlights: ["2 full bathrooms", "Modular kitchen niche", "Bright living room"],
      },
    ],
    amenities: [
      {
        zone: "Rooftop & Podium",
        description: "Modern shared spaces.",
        items: ["Rooftop Co-Working & Cinema", "Fitness Studio", "Multi-purpose Turf"],
      },
    ],
    connectivity: [
      { landmark: "Pune Airport", category: "Transit", distance: "5.4 km", time: "12 mins" },
      { landmark: "EON IT Park Kharadi", category: "IT & Business", distance: "9.5 km", time: "20 mins" },
    ],
    specifications: [
      { category: "Structure", details: "RCC frame with vitrified flooring" },
    ],
  },
  {
    slug: "kohinoor-abhimaan-homes-talegaon-pune",
    ogKey: "abhimaan-homes",
    name: "Kohinoor Abhimaan Homes",
    tagline: "Value-Driven 1 & 2 BHK Community in Talegaon",
    category: "Residential",
    segment: "Smart Living",
    relevanceTier: "Ready-to-Move Communities",
    zone: "Bavdhan & Talegaon",
    location: "Talegaon Dabhade, Pune North-West",
    address: "Abhimaan Township, Talegaon Dabhade, Pune 410507",
    status: "Ready to Move",
    possession: "Ready Possession",
    reraNumber: "P52100021904",
    startingPrice: "₹36 L*",
    priceLakhs: 36,
    configurationsSummary: "1 & 2 BHK Value Homes",
    bedrooms: [1, 2],
    landParcel: "11 Acres",
    towers: "14 Completed & Ongoing Wings",
    heroImage: "/images/hero-skyline.jpg",
    galleryImages: ["/images/hero-skyline.jpg"],
    accentColor: "#C8A464",
    overview:
      "A landmark value-housing township in Talegaon Dabhade, Kohinoor Abhimaan Homes has already welcomed hundreds of proud homeowners with ready infrastructure, parks, and proximity to MIDC Chakan & Talegaon.",
    architecturalNote:
      "Low-rise and mid-rise clusters designed around landscaped community parks.",
    keyHighlights: [
      "Ready-to-move 1 & 2 BHK homes starting at ₹36 L*",
      "Thriving 11-acre inhabited township",
      "5 minutes from Talegaon Railway Station & Expressway",
    ],
    tags: ["talegaon", "budget", "ready-to-move", "1bhk", "2bhk", "first-home", "zero-gst"],
    floorPlans: [
      {
        id: "1bhk-abhi",
        label: "1 BHK Abhimaan",
        type: "1 BHK",
        carpetArea: "430 – 465 sq. ft.",
        price: "₹36 L* Onwards",
        highlights: ["Ready possession", "Zero GST", "Park-facing"],
      },
      {
        id: "2bhk-abhi",
        label: "2 BHK Abhimaan",
        type: "2 BHK",
        carpetArea: "610 – 660 sq. ft.",
        price: "₹48 L* Onwards",
        highlights: ["Spacious family layout", "Established society", "24x7 security"],
      },
    ],
    amenities: [
      {
        zone: "Township Commons",
        description: "Operational parks and community spaces.",
        items: ["Clubhouse & Temple", "Children's Play Park", "Jogging Track", "Convenience Shopping"],
      },
    ],
    connectivity: [
      { landmark: "Talegaon Railway Station", category: "Transit", distance: "2.5 km", time: "6 mins" },
      { landmark: "Talegaon MIDC", category: "IT & Business", distance: "4.0 km", time: "9 mins" },
    ],
    specifications: [
      { category: "Structure", details: "Completed RCC construction with OC" },
    ],
  },
  {
    slug: "kohinoor-business-tower-baner-pune",
    ogKey: "kbt-baner",
    name: "Kohinoor Business Tower — Baner",
    tagline: "Grade-A Boutique Corporate Offices on Pan Card Club Road",
    category: "Commercial",
    segment: "Grade-A Commercial",
    relevanceTier: "Grade-A Commercial & Retail",
    zone: "Baner & Balewadi",
    location: "Pan Card Club Road, Baner, Pune",
    address: "Kohinoor Business Tower, Pan Card Club Road, Baner, Pune 411045",
    status: "Ongoing",
    possession: "Dec 2026",
    reraNumber: "P52100079205",
    startingPrice: "₹2.40 Cr*",
    priceLakhs: 240,
    configurationsSummary: "Grade-A Offices (1,600 – 3,500+ sq. ft.)",
    bedrooms: [0],
    landParcel: "2.4 Acres",
    towers: "1 Landmark Tower • 16 Floors",
    heroImage: "/images/world-towers.jpg",
    galleryImages: ["/images/world-towers.jpg", "/images/satori-luxury.jpg"],
    accentColor: "#C8A464",
    overview:
      "Rising on Baner's prestigious Pan Card Club Road, Kohinoor Business Tower (KBT) is a bespoke Grade-A commercial landmark tailored for tech enterprises, family offices, and global consultancies.",
    architecturalNote:
      "Double-glazed sculptural curtain-wall facade paired with a triple-height marble corporate atrium.",
    keyHighlights: [
      "MahaRERA registered (P52100079205)",
      "Column-free customizable floor plates from 1,600 to 12,000+ sq. ft.",
      "Triple-height air-conditioned corporate lobby with concierge",
    ],
    tags: ["commercial", "office", "baner", "grade-a", "enterprise", "investor"],
    floorPlans: [
      {
        id: "office-boutique",
        label: "Boutique Suite",
        type: "Grade-A Office",
        carpetArea: "1,600 – 2,150 sq. ft.",
        price: "₹2.40 Cr* Onwards",
        highlights: ["Ideal for boutique firms & clinics", "2 reserved car parks", "Pantry & washroom provision"],
      },
      {
        id: "office-executive",
        label: "Executive Floor",
        type: "Half / Full Floor Plate",
        carpetArea: "3,200 – 8,500 sq. ft.",
        price: "₹4.80 Cr* Onwards",
        highlights: ["Column-free open plan", "13 ft. floor-to-floor height", "Dedicated boardroom zone"],
      },
    ],
    amenities: [
      {
        zone: "Corporate Infrastructure",
        description: "Built for uninterrupted enterprise operations.",
        items: ["Triple-Height Arrival Atrium", "6 Destination Elevators", "100% Power Backup", "Rooftop Executive Cafeteria"],
      },
    ],
    connectivity: [
      { landmark: "Balewadi High Street", category: "Lifestyle", distance: "1.4 km", time: "4 mins" },
      { landmark: "Mumbai–Pune Expressway", category: "Transit", distance: "2.8 km", time: "7 mins" },
    ],
    specifications: [
      { category: "Facade", details: "Unitized double-glazed structural glass curtain wall" },
    ],
  },
  {
    slug: "kohinoor-business-tower-kp-annexe-pune",
    ogKey: "kbt-kp-annexe",
    name: "Kohinoor Business Tower — KP Annexe",
    tagline: "Boutique Corporate Address in Koregaon Park Annexe",
    category: "Commercial",
    segment: "Grade-A Commercial",
    relevanceTier: "Grade-A Commercial & Retail",
    zone: "Koregaon Park Annexe",
    location: "Koregaon Park Annexe, East Pune",
    address: "KBT KP Annexe, Mundhwa–KP Annexe Road, Pune 411036",
    status: "New Launch",
    possession: "Dec 2027",
    reraNumber: "P52100079881",
    startingPrice: "₹2.75 Cr*",
    priceLakhs: 275,
    configurationsSummary: "Signature Offices & Showrooms (1,500 – 6,000 sq. ft.)",
    bedrooms: [0],
    landParcel: "2.1 Acres",
    towers: "1 Signature Commercial Tower",
    heroImage: "/images/world-towers.jpg",
    galleryImages: ["/images/world-towers.jpg"],
    accentColor: "#C8A464",
    overview:
      "Positioned in Pune's most sought-after luxury and hospitality district, KBT KP Annexe delivers an iconic corporate address for global firms, design studios, and flagship retail brands.",
    architecturalNote:
      "Sculptural glass facade with double-height retail showrooms and sky-terrace networking lounges.",
    keyHighlights: [
      "Prime Koregaon Park Annexe corporate address",
      "5 minutes from Koregaon Park, Kalyani Nagar & Magarpatta",
      "High-street luxury retail frontage + Grade-A offices",
    ],
    tags: ["commercial", "office", "retail", "kp-annexe", "koregaon-park", "east-pune", "grade-a"],
    floorPlans: [
      {
        id: "kbt-kp-office",
        label: "Corporate Suite",
        type: "Grade-A Office",
        carpetArea: "1,500 – 2,400 sq. ft.",
        price: "₹2.75 Cr* Onwards",
        highlights: ["Prestige KP Annexe address", "Column-free layout", "Valet & concierge"],
      },
      {
        id: "kbt-kp-retail",
        label: "Flagship Showroom",
        type: "Double-Height Retail",
        carpetArea: "2,200 – 4,500 sq. ft.",
        price: "₹5.10 Cr* Onwards",
        highlights: ["Main road frontage", "18 ft. ceiling height", "High affluent footfall"],
      },
    ],
    amenities: [
      {
        zone: "Executive Business Club",
        description: "Hospitality-grade commercial management.",
        items: ["Concierge & Valet Lobby", "Sky Networking Terrace", "EV Charging Bays", "100% DG Backup"],
      },
    ],
    connectivity: [
      { landmark: "Koregaon Park Lane 7", category: "Lifestyle", distance: "2.2 km", time: "5 mins" },
      { landmark: "Pune International Airport", category: "Transit", distance: "7.0 km", time: "15 mins" },
    ],
    specifications: [
      { category: "Grade", details: "IGBC Gold pre-certified Grade-A Commercial" },
    ],
  },
  {
    slug: "kohinoor-world-towers-pimpri-pcmc-pune",
    ogKey: "world-towers-pimpri",
    name: "Kohinoor World Towers — Pimpri",
    tagline: "PCMC's Premier A+ Commercial & High-Street Ecosystem",
    category: "Commercial",
    segment: "Grade-A Commercial",
    relevanceTier: "Grade-A Commercial & Retail",
    zone: "Pimpri PCMC",
    location: "Old Mumbai–Pune Highway, Pimpri, PCMC",
    address: "Kohinoor World Towers, Near Finolex Chowk, Pimpri, Pune 411018",
    status: "Ongoing",
    possession: "Mar 2027",
    reraNumber: "P52100028796 / P52100066551",
    startingPrice: "₹1.85 Cr*",
    priceLakhs: 185,
    configurationsSummary: "A+ Offices & High-Street Retail (1,000 – 40,000 sq. ft.)",
    bedrooms: [0],
    landParcel: "4.8 Acres",
    towers: "3 Integrated Business Towers",
    heroImage: "/images/world-towers.jpg",
    galleryImages: ["/images/world-towers.jpg", "/images/hero-skyline.jpg"],
    accentColor: "#C8A464",
    overview:
      "Kohinoor World Towers (KWT) in Pimpri is a monumental A+ grade commercial ecosystem designed to be the business capital of PCMC, integrating floor plates up to 40,000 sq. ft. with luxury high-street retail.",
    architecturalNote:
      "Three interconnected glass towers anchored by a vibrant landscaped retail plaza and direct metro connectivity.",
    keyHighlights: [
      "MahaRERA Phase 1 (P52100028796) & Phase 2 (P52100066551)",
      "Large contiguous floor plates from 2,000 to 40,000+ sq. ft.",
      "2 minutes from Pimpri Metro Station",
    ],
    tags: ["commercial", "pimpri", "pcmc", "metro", "retail", "office", "enterprise"],
    floorPlans: [
      {
        id: "kwt-retail",
        label: "High-Street Retail",
        type: "Showroom / Retail",
        carpetArea: "1,050 – 2,400 sq. ft.",
        price: "₹2.65 Cr* Onwards",
        highlights: ["18 ft. double-height showroom frontage", "High highway visibility", "Dedicated visitor parking"],
      },
      {
        id: "kwt-smart-office",
        label: "Smart Corporate Suite",
        type: "A+ Grade Office",
        carpetArea: "2,000 – 4,500 sq. ft.",
        price: "₹1.85 Cr* Onwards",
        highlights: ["IGBC Gold green building design", "Smart access control", "High-speed fiber backbone"],
      },
      {
        id: "kwt-enterprise",
        label: "Enterprise Floor Plate",
        type: "Full Floor HQ",
        carpetArea: "25,000 – 40,000 sq. ft.",
        price: "On Request",
        highlights: ["Contiguous multinational HQ floor", "Dedicated executive lift bank", "Custom MEP provisioning"],
      },
    ],
    amenities: [
      {
        zone: "Business & Retail Plaza",
        description: "Everything modern enterprises and brands demand.",
        items: ["Grand Landscaped Corporate Plaza", "3-Level Parking", "Fine-Dine Boulevard", "Conference Auditorium"],
      },
    ],
    connectivity: [
      { landmark: "Pimpri Metro Station", category: "Transit", distance: "0.4 km", time: "2 mins" },
      { landmark: "MIDC Bhosari / Chinchwad", category: "IT & Business", distance: "3.5 km", time: "8 mins" },
    ],
    specifications: [
      { category: "Building Grade", details: "A+ Grade IGBC Gold Certified Commercial Development" },
    ],
  },
  {
    slug: "kohinoor-world-towers-kp-annexe-pune",
    ogKey: "world-towers-kp-annexe",
    name: "Kohinoor World Towers — KP Annexe",
    tagline: "Flagship Mixed-Use Commercial Landmark in East Pune",
    category: "Commercial",
    segment: "Grade-A Commercial",
    relevanceTier: "Grade-A Commercial & Retail",
    zone: "Koregaon Park Annexe",
    location: "KP Annexe – Mundhwa, East Pune",
    address: "KWT KP Annexe, Koregaon Park Annexe, Pune 411036",
    status: "New Launch",
    possession: "Jun 2028",
    reraNumber: "P52100080112",
    startingPrice: "₹2.90 Cr*",
    priceLakhs: 290,
    configurationsSummary: "A+ Corporate Towers & Luxury Retail",
    bedrooms: [0],
    landParcel: "4.2 Acres",
    towers: "2 Flagship A+ Towers",
    heroImage: "/images/world-towers.jpg",
    galleryImages: ["/images/world-towers.jpg", "/images/satori-luxury.jpg"],
    accentColor: "#C8A464",
    overview:
      "Bringing the scale of Kohinoor World Towers to Koregaon Park Annexe, this flagship development offers institutional-grade office floors and curated fine-dining & luxury retail in East Pune's premier lifestyle district.",
    architecturalNote:
      "Biophilic corporate sky-gardens paired with high-efficiency curtain wall facades.",
    keyHighlights: [
      "Institutional-grade floor plates in KP Annexe",
      "Curated fine-dining plaza & luxury retail promenade",
      "10 minutes from Magarpatta, Kharadi & Pune Airport",
    ],
    tags: ["commercial", "kp-annexe", "koregaon-park", "east-pune", "enterprise", "retail"],
    floorPlans: [
      {
        id: "kwt-kp-office",
        label: "A+ Office Floor",
        type: "Corporate Suite",
        carpetArea: "2,200 – 15,000 sq. ft.",
        price: "₹2.90 Cr* Onwards",
        highlights: ["Sky-garden breakout zones", "Destination-controlled lifts", "LEED / IGBC Gold standard"],
      },
    ],
    amenities: [
      {
        zone: "Corporate & Dining Plaza",
        description: "Designed for global teams.",
        items: ["Sky-Garden Breakout Terraces", "Fine-Dining Promenade", "Auditorium & Boardrooms", "EV Supercharging Hub"],
      },
    ],
    connectivity: [
      { landmark: "Koregaon Park", category: "Lifestyle", distance: "2.0 km", time: "5 mins" },
      { landmark: "Magarpatta Cybercity", category: "IT & Business", distance: "4.2 km", time: "9 mins" },
    ],
    specifications: [
      { category: "Building Grade", details: "A+ Grade Institutional Commercial Ecosystem" },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  const cleanSlug = slug.replace(/\.html$/i, "").toLowerCase();
  const found = PROJECTS.find(
    (p) => p.slug.toLowerCase() === cleanSlug || p.ogKey.toLowerCase() === cleanSlug
  );
  if (!found) return undefined;
  return enrichProjectWithOg(found);
}

export function enrichProjectWithOg(project: Project): Project {
  const og = OG_MEDIA[project.ogKey];
  if (!og) return project;
  const rawGallery =
    og.galleryImages && og.galleryImages.length > 0
      ? og.galleryImages
      : project.galleryImages;
  // Exclude masterLayoutImage from the thumbnail grid if it's already shown as the hero/master layout card, and deduplicate
  const dedupedGallery = Array.from(new Set(rawGallery));
  return {
    ...project,
    heroImage: og.heroImage || project.heroImage,
    galleryImages: dedupedGallery,
    reraNumber:
      og.reras && og.reras.length > 0
        ? og.reras.join(" / ")
        : project.reraNumber,
  };
}

export function getStatusPriority(status: Project["status"]): number {
  switch (status) {
    case "New Launch":
      return 4;
    case "Ongoing":
      return 3;
    case "Nearing Possession":
      return 2;
    case "Ready to Move":
      return 1;
    default:
      return 0;
  }
}

const PINNED_TOP_OG_KEYS = [
  "uptown-avenue",
  "avantara",
  "central-park",
  "abhimaan-homes",
];

export function sortProjectsByLatest(list: Project[]): Project[] {
  return [...list].sort((a, b) => {
    const pinA = PINNED_TOP_OG_KEYS.indexOf(a.ogKey);
    const pinB = PINNED_TOP_OG_KEYS.indexOf(b.ogKey);
    if (pinA !== -1 && pinB !== -1) return pinA - pinB;
    if (pinA !== -1) return -1;
    if (pinB !== -1) return 1;

    const statusDiff = getStatusPriority(b.status) - getStatusPriority(a.status);
    if (statusDiff !== 0) return statusDiff;
    // Higher RERA suffix or later possession year generally indicates newer launch
    const yearA = parseInt(a.possession.match(/\d{4}/)?.[0] || "2025", 10);
    const yearB = parseInt(b.possession.match(/\d{4}/)?.[0] || "2025", 10);
    return yearB - yearA;
  });
}

export function getAllEnrichedProjects(): Project[] {
  return sortProjectsByLatest(PROJECTS.map(enrichProjectWithOg));
}

export function getOgMedia(slugOrKey: string): OgProjectMedia | undefined {
  if (OG_MEDIA[slugOrKey]) return OG_MEDIA[slugOrKey];
  const found = PROJECTS.find((p) => p.slug === slugOrKey);
  return found ? OG_MEDIA[found.ogKey] : undefined;
}

export function getProjectUrl(slug: string): string {
  return `/projects/${slug}.html`;
}

export interface LegacyProject {
  name: string;
  location: string;
  category: "Residential" | "Commercial" | "Redevelopment";
  ogUrl: string;
}

export const DELIVERED_LEGACY_PROJECTS: LegacyProject[] = [
  { name: "Kohinoor Presidentia", location: "Sopaan Baug, Pune", category: "Residential", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Westview Reserve", location: "New Wakad, Pune", category: "Residential", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Coral", location: "Hinjewadi, Pune", category: "Residential", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Emerald", location: "Sus Road, Pune", category: "Residential", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Jeeva", location: "Bibwewadi, Pune", category: "Residential", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Reina", location: "Kondhwa, Pune", category: "Residential", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Sapphire 1 & 2", location: "Tathawade, Pune", category: "Residential", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Shangrilla", location: "Pimpri, PCMC", category: "Residential", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Grandeur", location: "Ravet, PCMC", category: "Residential", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Tinsel County I & II", location: "Hinjewadi Phase 2, Pune", category: "Residential", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Tinsel Town", location: "Hinjewadi Phase 2, Pune", category: "Residential", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Nano Homes", location: "Ravet, PCMC", category: "Residential", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Shubha Shree Phase III", location: "Akurdi, PCMC", category: "Residential", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Bzone — Shivajinagar", location: "Shivajinagar, Pune", category: "Commercial", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Arcade", location: "Nigdi, PCMC", category: "Commercial", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Vision Galleria", location: "Pimple Saudagar, Pune", category: "Commercial", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Shubham Galleria", location: "Chinchwad, PCMC", category: "Commercial", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Saras Nagar Siddhi Vinayak CHS", location: "Saras Baug, Pune", category: "Redevelopment", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Kalyan Society", location: "Erandwane, Pune", category: "Redevelopment", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
  { name: "Kohinoor Yogi Park", location: "Koregaon Park, Pune", category: "Residential", ogUrl: "https://kohinoor.group/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
];
