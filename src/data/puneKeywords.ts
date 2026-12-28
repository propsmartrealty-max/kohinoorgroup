export interface KeywordClusterLink {
  label: string;
  href: string;
}

export interface KeywordCluster {
  category: string;
  links: KeywordClusterLink[];
}

export const MASTER_SEO_KEYWORDS: string[] = [
  "Kohinoor Group Pune",
  "Kohinoor Uptown Avenue Punawale",
  "Kohinoor Avantara Wakad",
  "Kohinoor Central Park Hinjewadi Phase 2",
  "Kohinoor Abhimaan Homes Talegaon",
  "Satori by Kohinoor New Baner",
  "Kohinoor Kaleido New Kharadi",
  "Kohinoor Riverdale Kharadi",
  "Kohinoor Famville Hinjewadi Phase 2",
  "Kohinoor Courtyard One Wakad",
  "Kohinoor Royale Towers Hinjewadi",
  "Kohinoor Regalia Towers Wakad",
  "Kohinoor Woodshire Bhugaon Bavdhan",
  "Kohinoor Viva City Dhanori",
  "Kohinoor Viva Pixel Dhanori Viman Nagar",
  "Kohinoor Business Tower Baner",
  "Kohinoor Business Tower Koregaon Park Annexe",
  "Kohinoor World Towers Pimpri PCMC",
  "2 BHK Flats in Punawale Wakad Hinjewadi Pune",
  "3 BHK Luxury Flats in Baner Wakad Kharadi Pune",
  "4 BHK & Sky Duplex Residences Pune",
  "Ready to Move Zero GST Flats Pune",
  "Grade A Commercial Offices Pune",
  "Pune Metro Line 3 Property Investment",
  "NRI Real Estate Investment Pune",
  "MahaRERA Registered Projects Pune",
];

export const PUNE_KEYWORD_DIRECTORY: KeywordCluster[] = [
  {
    category: "Top Priority Kohinoor Homes",
    links: [
      { label: "2 & 3 BHK in Punawale — Uptown Avenue", href: "/projects/kohinoor-uptown-avenue-punawale-pune.html" },
      { label: "2, 3 BHK & Duplex in Wakad — Avantara", href: "/projects/kohinoor-avantara-downtown-wakad-pune.html" },
      { label: "2, 3 BHK & Duplex Hinjewadi — Central Park", href: "/projects/kohinoor-central-park-hinjewadi-phase-2-pune.html" },
      { label: "1 & 2 BHK Ready Talegaon — Abhimaan Homes", href: "/projects/kohinoor-abhimaan-homes-talegaon-pune.html" },
    ],
  },
  {
    category: "West Pune IT & Luxury Belt",
    links: [
      { label: "3, 4 & 4.5 BHK New Baner — Satori", href: "/projects/kohinoor-satori-new-baner-mahalunge-pune.html" },
      { label: "2 & 3 BHK Hinjewadi Phase 2 — Famville", href: "/projects/kohinoor-famville-hinjewadi-phase-2-pune.html" },
      { label: "2 & 3 BHK Ready Wakad — Courtyard One", href: "/projects/kohinoor-courtyard-one-wakad-pune.html" },
      { label: "2 & 3 BHK Hinjewadi — Royale Towers", href: "/projects/kohinoor-royale-towers-hinjewadi-pune.html" },
      { label: "2 & 3 BHK Wakad — Regalia Towers", href: "/projects/kohinoor-regalia-towers-wakad-pune.html" },
      { label: "2 & 3 BHK Bhugaon Bavdhan — Woodshire", href: "/projects/kohinoor-woodshire-bhugaon-bavdhan-pune.html" },
    ],
  },
  {
    category: "East Pune: Kharadi & Dhanori",
    links: [
      { label: "1, 2 & 3 BHK New Kharadi — Kaleido", href: "/projects/kohinoor-kaleido-new-kharadi-pune.html" },
      { label: "Riverside 2 & 3 BHK Kharadi — Riverdale", href: "/projects/kohinoor-riverdale-kharadi-riverside-pune.html" },
      { label: "2 & 3 BHK near Viman Nagar — Viva City", href: "/projects/kohinoor-viva-city-dhanori-pune.html" },
      { label: "1 & 2 BHK Lohegaon Dhanori — Viva Pixel", href: "/projects/kohinoor-viva-pixel-dhanori-pune.html" },
      { label: "Viman Nagar, Dhanori & Kharadi Guide", href: "/pune/viman-nagar-dhanori-lohegaon-pune-real-estate-kohinoor-projects.html" },
    ],
  },
  {
    category: "Commercial Hubs & PCMC",
    links: [
      { label: "Grade-A Offices in Baner — KBT Baner", href: "/projects/kohinoor-business-tower-baner-pune.html" },
      { label: "A+ Offices & Retail Pimpri — World Towers", href: "/projects/kohinoor-world-towers-pimpri-pcmc-pune.html" },
      { label: "Grade-A Offices KP Annexe — KBT KP", href: "/projects/kohinoor-business-tower-kp-annexe-pune.html" },
      { label: "Retail & Offices KP Annexe — KWT Phase 2", href: "/projects/kohinoor-world-towers-kp-annexe-pune.html" },
      { label: "Pimpri PCMC Commercial Corridor Guide", href: "/pune/pimpri-pcmc-pune-commercial-kohinoor-world-towers.html" },
    ],
  },
  {
    category: "North-West & West Micro-Markets",
    links: [
      { label: "Tathawade, Ravet & Kiwale Real Estate", href: "/pune/tathawade-ravet-kiwale-pcmc-pune-real-estate.html" },
      { label: "Sus, Maan, Pashan & Bhoirwadi Belt", href: "/pune/sus-maan-pashan-pune-real-estate-kohinoor.html" },
      { label: "Punawale Expressway Growth Corridor", href: "/pune/punawale-pune-real-estate-kohinoor-projects.html" },
      { label: "Downtown Wakad & Hinjewadi Phase 2", href: "/pune/wakad-downtown-pune-real-estate-kohinoor-projects.html" },
    ],
  },
  {
    category: "East, South & Central Pune",
    links: [
      { label: "Ghorpadi, Kalyani Nagar & Hadapsar", href: "/pune/ghorpadi-kalyani-nagar-hadapsar-east-pune-real-estate.html" },
      { label: "Bibwewadi, Kondhwa, NIBM & Undri", href: "/pune/bibwewadi-kondhwa-nibm-undri-south-pune-real-estate.html" },
      { label: "Model Colony, Shivajinagar & Aundh", href: "/pune/model-colony-shivajinagar-bopodi-aundh-central-pune.html" },
      { label: "Chinchwad, Pimple Saudagar & Chakan", href: "/pune/chinchwad-pimple-saudagar-moshi-chakan-pcmc-real-estate.html" },
    ],
  },
  {
    category: "Price, ROI & Legacy Research",
    links: [
      { label: "2026 Price & Carpet Area Master Matrix", href: "/insights/kohinoor-pune-price-carpet-area-master-comparison-2026.html" },
      { label: "2 BHK vs 3 BHK IT Corridor ROI Study", href: "/insights/2-bhk-vs-3-bhk-pune-it-corridor-roi-yield-study-2026.html" },
      { label: "Ready-to-Move Zero-GST Flats in Pune", href: "/insights/ready-to-move-zero-gst-flats-in-pune-wakad-talegaon-kharadi.html" },
      { label: "Completed & Legacy Projects Archive", href: "/insights/kohinoor-group-pune-completed-legacy-projects-archive.html" },
    ],
  },
  {
    category: "NRI, Metro & Buyer Tools",
    links: [
      { label: "NRI Investment (Dubai, USA, UK, SG)", href: "/insights/nri-property-investment-pune-dubai-usa-uk-singapore.html" },
      { label: "NRI FEMA, NRE/NRO & Tax Guide 2026", href: "/insights/pune-nri-home-buying-tax-repatriation-fema-guide-2026.html" },
      { label: "Pune Ring Road & Metro Line 3 Impact", href: "/insights/pune-ring-road-and-metro-line-3-property-appreciation-2026.html" },
      { label: "Compare Any 3 Kohinoor Projects", href: "/compare" },
    ],
  },
];
