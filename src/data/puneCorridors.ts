export interface PuneCorridor {
  slug: string;
  name: string;
  region: "West Pune" | "East Pune" | "North-West Pune" | "Central-East Pune" | "PCMC";
  metaTitle: string;
  metaDescription: string;
  headline: string;
  summary: string;
  priceBand: string;
  rentalYield: string;
  keyCatalysts: string[];
  employmentHubs: string[];
  buyerProfile: string;
  projectSlugs: string[];
  insightSlugs: string[];
  faqs: { q: string; a: string }[];
}

export const PUNE_CORRIDORS: PuneCorridor[] = [
  {
    slug: "punawale-pune-real-estate-kohinoor-projects",
    name: "Punawale, Pune",
    region: "West Pune",
    metaTitle: "Flats in Punawale Pune | Kohinoor Uptown Avenue — 2 & 3 BHK Price & Market Guide",
    metaDescription:
      "Explore Punawale Pune real estate & Kohinoor Uptown Avenue: 2 & 3 BHK boulevard homes starting ₹78 L*, 3 mins from Mumbai–Pune Expressway & Hinjewadi access.",
    headline: "Punawale Real Estate Market & Kohinoor Developments",
    summary:
      "Punawale is West Pune's fastest-growing residential micro-market along the Mumbai–Pune Expressway, offering 15%–20% sharper entry pricing than central Wakad with direct connectivity to Hinjewadi IT Park.",
    priceBand: "₹7,400 – ₹8,800 / sq. ft. (Indicative)",
    rentalYield: "3.8% – 4.4% p.a.",
    keyCatalysts: [
      "3 minutes to Mumbai–Pune Expressway & Ravet–Punawale underpass",
      "10–12 minutes to Rajiv Gandhi Infotech Park, Hinjewadi Phase 1 & 2",
      "Planned Pune Ring Road & Wakad–Punawale BRTS feeder corridors",
    ],
    employmentHubs: ["Hinjewadi IT Park", "Wakad Business Bay", "Pimpri–Chinchwad MIDC"],
    buyerProfile:
      "IT professionals, young families, and West Pune investors seeking modern 2 & 3 BHK boulevard townships with strong appreciation.",
    projectSlugs: [
      "kohinoor-uptown-avenue-punawale-pune",
      "kohinoor-avantara-downtown-wakad-pune",
      "kohinoor-central-park-hinjewadi-phase-2-pune",
    ],
    insightSlugs: [
      "kohinoor-uptown-avenue-punawale-pune-buyer-guide-location-review",
      "punawale-wakad-corridor-guide-uptown-avenue-vs-avantara",
      "kohinoor-uptown-avenue-avantara-central-park-abhimaan-comparison-2026",
    ],
    faqs: [
      {
        q: "Which Kohinoor Group project is located in Punawale, Pune?",
        a: "Kohinoor Uptown Avenue is Kohinoor Group's flagship boulevard-style 2 & 3 BHK development in Punawale, starting at ₹78 L* with MahaRERA registration.",
      },
      {
        q: "How far is Punawale from Hinjewadi IT Park?",
        a: "Punawale connects to Hinjewadi Phase 1 and Phase 2 in roughly 10 to 15 minutes via the Wakad–Punawale road and Mumbai–Pune Expressway.",
      },
    ],
  },
  {
    slug: "wakad-downtown-pune-real-estate-kohinoor-projects",
    name: "Downtown Wakad, Pune",
    region: "West Pune",
    metaTitle: "Flats in Wakad Pune | Kohinoor Avantara, Courtyard One & Regalia Towers",
    metaDescription:
      "Explore Wakad Pune real estate & Kohinoor Group projects: Avantara (3 & 4 BHK), Courtyard One (Ready 2 & 3 BHK) & Regalia Towers near Hinjewadi & Metro.",
    headline: "Downtown Wakad Real Estate & Kohinoor Portfolio",
    summary:
      "Wakad is West Pune's established social and IT-residential hub, anchored by Phoenix Mall of the Millennium, top CBSE/IB schools, and immediate access to Hinjewadi and Baner.",
    priceBand: "₹8,600 – ₹10,800 / sq. ft. (Indicative)",
    rentalYield: "4.0% – 4.6% p.a.",
    keyCatalysts: [
      "Proximity to Wakad Chowk & Metro Line 3 feeder connectivity",
      "Phoenix Mall of the Millennium & Bhumkar Chowk social hub",
      "Direct arterial links to Baner, Balewadi High Street & Hinjewadi",
    ],
    employmentHubs: ["Hinjewadi Phase 1–3", "Baner Corporate Towers", "Balewadi IT Hub"],
    buyerProfile:
      "Upgrading IT families and NRI investors prioritizing mature social infrastructure, large 3 & 4 BHK homes, and ready-to-move options.",
    projectSlugs: [
      "kohinoor-avantara-downtown-wakad-pune",
      "kohinoor-courtyard-one-wakad-pune",
      "kohinoor-regalia-towers-wakad-pune",
    ],
    insightSlugs: [
      "kohinoor-avantara-downtown-wakad-pune-buyer-guide-location-review",
      "2-bhk-3-bhk-4-bhk-duplex-flats-hinjewadi-wakad-baner-pune",
      "ready-to-move-zero-gst-flats-in-pune-wakad-talegaon-kharadi",
    ],
    faqs: [
      {
        q: "What Kohinoor projects are available in Wakad?",
        a: "Kohinoor Group offers Kohinoor Avantara (3 & 4 BHK from ₹1.38 Cr*), Kohinoor Courtyard One (ready/nearing-possession 2 & 3 BHK), and Kohinoor Regalia Towers in Wakad.",
      },
      {
        q: "Why is Wakad a high-demand rental market in Pune?",
        a: "Wakad sits right next to Hinjewadi IT Park and Baner while offering established malls, hospitals, and schools, keeping 2 & 3 BHK occupancy consistently high.",
      },
    ],
  },
  {
    slug: "hinjewadi-phase-2-pune-real-estate-kohinoor-projects",
    name: "Hinjewadi Phase 1 & 2, Pune",
    region: "West Pune",
    metaTitle: "Flats in Hinjewadi Phase 2 Pune | Kohinoor Central Park, Famville & Royale",
    metaDescription:
      "Explore Hinjewadi Pune real estate & Kohinoor Group townships: Central Park (13.5-acre), Famville & Royale Towers near Metro Line 3 & Infosys/Wipro.",
    headline: "Hinjewadi IT Park Real Estate & Kohinoor Townships",
    summary:
      "Hinjewadi is Pune's largest technology employment engine (Rajiv Gandhi Infotech Park), where Metro Line 3 and integrated green townships drive strong 2 & 3 BHK end-user and rental demand.",
    priceBand: "₹7,800 – ₹9,600 / sq. ft. (Indicative)",
    rentalYield: "4.2% – 5.0% p.a.",
    keyCatalysts: [
      "23.3 km Hinjewadi–Shivajinagar Pune Metro Line 3 stations in Phase 1 & 2",
      "Walk-to-work ecosystem around Infosys, Wipro, TCS & Cognizant campuses",
      "Maangaon–Maan–Mahalunge IT corridor expansion",
    ],
    employmentHubs: ["Rajiv Gandhi Infotech Park Phase 1, 2 & 3", "Balewadi–Baner IT Belt"],
    buyerProfile:
      "Tech professionals, dual-income families, and rental-yield investors targeting 2 & 3 BHK and Sky Duplexes.",
    projectSlugs: [
      "kohinoor-central-park-hinjewadi-phase-2-pune",
      "kohinoor-famville-hinjewadi-phase-2-pune",
      "kohinoor-royale-towers-hinjewadi-pune",
    ],
    insightSlugs: [
      "kohinoor-central-park-hinjewadi-phase-2-pune-buyer-guide-location-review",
      "pune-metro-line-3-hinjewadi-baner-wakad-property-impact",
      "best-2-bhk-flats-in-pune-hinjewadi-wakad-punawale-kharadi-dhanori",
    ],
    faqs: [
      {
        q: "Which is Kohinoor's flagship township in Hinjewadi Phase 2?",
        a: "Kohinoor Central Park is a 13.5-acre integrated green township in Hinjewadi Phase 2 offering 2, 3 BHK & Duplexes starting at ₹84 L*.",
      },
      {
        q: "How will Pune Metro Line 3 impact Hinjewadi property prices?",
        a: "Metro Line 3 directly links Hinjewadi Phase 1–3 to Baner and Shivajinagar, reducing commute times and strengthening capital appreciation near station catchments.",
      },
    ],
  },
  {
    slug: "new-baner-mahalunge-pune-real-estate-kohinoor-projects",
    name: "New Baner & Mahalunge, Pune",
    region: "West Pune",
    metaTitle: "Luxury Flats in New Baner & Balewadi Pune | Satori by Kohinoor & KBT Baner",
    metaDescription:
      "Explore New Baner & Balewadi luxury real estate: Satori by Kohinoor (3, 4 & 4.5 BHK from ₹2.15 Cr*) and Kohinoor Business Tower Baner.",
    headline: "New Baner & Balewadi Luxury Market & Kohinoor Landmarks",
    summary:
      "New Baner–Mahalunge is West Pune's premier luxury and corporate corridor, anchored by Balewadi High Street, the Mahalunge–Maan Hi-Tech City, and Metro Line 3.",
    priceBand: "₹10,500 – ₹13,500 / sq. ft. (Indicative)",
    rentalYield: "3.6% – 4.3% p.a.",
    keyCatalysts: [
      "PMRDA Mahalunge–Maan Town Planning (TP) Scheme infrastructure",
      "5 minutes to Balewadi High Street, Jupiter Hospital & University Circle",
      "Metro Line 3 Balewadi Stadium & Baner corridor access",
    ],
    employmentHubs: ["Baner Road Grade-A Offices", "Balewadi High Street", "Hinjewadi Phase 1"],
    buyerProfile:
      "CXOs, business owners, and NRI families seeking low-density 3, 4 & 4.5 BHK signature residences and boutique Baner offices.",
    projectSlugs: [
      "kohinoor-satori-new-baner-mahalunge-pune",
      "kohinoor-business-tower-baner-pune",
    ],
    insightSlugs: [
      "kohinoor-satori-new-baner-mahalunge-pune-buyer-guide-location-review",
      "3-bhk-4-bhk-sky-duplex-luxury-flats-baner-wakad-hinjewadi-pune",
    ],
    faqs: [
      {
        q: "What configurations does Satori by Kohinoor offer in New Baner?",
        a: "Satori by Kohinoor offers low-density 3, 4 & 4.5 BHK luxury residences starting at ₹2.15 Cr* in New Baner–Mahalunge.",
      },
      {
        q: "Does Kohinoor have commercial offices in Baner?",
        a: "Yes, Kohinoor Business Tower (KBT) Baner offers Grade-A corporate office spaces on Baner's prime arterial corridor.",
      },
    ],
  },
  {
    slug: "kharadi-new-kharadi-pune-real-estate-kohinoor-projects",
    name: "Kharadi & New Kharadi, Pune",
    region: "East Pune",
    metaTitle: "Flats in Kharadi Pune Near EON IT Park | Kohinoor Kaleido & Riverdale",
    metaDescription:
      "Explore Kharadi East Pune real estate: Kohinoor Kaleido (New Kharadi 14-acre township) and Kohinoor Riverdale (Mula-Mutha riverside homes) near EON IT Park.",
    headline: "Kharadi & EON IT Park Real Estate Market",
    summary:
      "Kharadi is East Pune's #1 IT and global capability center (GCC) hub, home to EON IT Park, World Trade Center, and strong corporate leasing demand.",
    priceBand: "₹8,800 – ₹11,500 / sq. ft. (Indicative)",
    rentalYield: "4.1% – 4.8% p.a.",
    keyCatalysts: [
      "EON IT Park Phase 1 & 2, World Trade Center & Gera Commerzone",
      "Kharadi–Shivane riverside road & Pune International Airport (15–20 mins)",
      "Ramwadi Metro Station feeder connectivity via Nagar Road",
    ],
    employmentHubs: ["EON IT Park", "World Trade Center Kharadi", "Magarpatta Cybercity"],
    buyerProfile:
      "East Pune IT professionals, corporate expats, and rental-focused investors.",
    projectSlugs: [
      "kohinoor-kaleido-new-kharadi-pune",
      "kohinoor-riverdale-kharadi-riverside-pune",
    ],
    insightSlugs: [
      "kohinoor-kaleido-new-kharadi-pune-buyer-guide-location-review",
      "flats-near-viman-nagar-lohegaon-dhanori-eon-it-park-kharadi-pune",
    ],
    faqs: [
      {
        q: "Which Kohinoor residential projects are in Kharadi, Pune?",
        a: "Kohinoor Kaleido (14-acre township in New Kharadi) and Kohinoor Riverdale (riverside homes along Mula-Mutha) serve the Kharadi EON IT Park catchment.",
      },
    ],
  },
  {
    slug: "viman-nagar-dhanori-lohegaon-pune-real-estate-kohinoor-projects",
    name: "Viman Nagar, Dhanori & Lohegaon, Pune",
    region: "East Pune",
    metaTitle: "Flats Near Viman Nagar, Dhanori & Lohegaon | Kohinoor Viva City & Viva Pixel",
    metaDescription:
      "Explore East Pune homes near Viman Nagar & Airport: Kohinoor Viva City & Viva Pixel in Dhanori–Lohegaon offering smart 1, 2 & 3 BHK residences.",
    headline: "Viman Nagar, Dhanori & Lohegaon Residential Growth Belt",
    summary:
      "Dhanori and Lohegaon provide accessible residential options 10–15 minutes from Viman Nagar, Phoenix Marketcity, and Pune International Airport.",
    priceBand: "₹6,800 – ₹8,400 / sq. ft. (Indicative)",
    rentalYield: "3.9% – 4.5% p.a.",
    keyCatalysts: [
      "10–15 minutes to Pune International Airport & Viman Nagar IT Parks",
      "Porwal Road & Dhanori–Lohegaon arterial road upgrades",
      "Direct access to Kharadi EON IT Park & Yerwada Business Bay",
    ],
    employmentHubs: ["Viman Nagar Giga Space", "Yerwada Commerzone", "Kharadi EON IT Park"],
    buyerProfile:
      "Aviation, IT, and defense-corridor families seeking smart 1, 2 & 3 BHK homes near Viman Nagar.",
    projectSlugs: [
      "kohinoor-viva-city-dhanori-pune",
      "kohinoor-viva-pixel-dhanori-pune",
    ],
    insightSlugs: [
      "kohinoor-viva-city-dhanori-pune-buyer-guide-location-review",
      "luxury-homes-viman-nagar-lohegaon-dhanori-kharadi-pune",
      "flats-near-viman-nagar-lohegaon-dhanori-eon-it-park-kharadi-pune",
    ],
    faqs: [
      {
        q: "Are there Kohinoor flats near Viman Nagar and Pune Airport?",
        a: "Yes, Kohinoor Viva City and Kohinoor Viva Pixel in Dhanori–Lohegaon are located 10–15 minutes from Viman Nagar and Pune International Airport.",
      },
    ],
  },
  {
    slug: "talegaon-dabhade-pune-real-estate-kohinoor-abhimaan-homes",
    name: "Talegaon Dabhade, Pune",
    region: "North-West Pune",
    metaTitle: "Ready 1 & 2 BHK Flats in Talegaon Pune | Kohinoor Abhimaan Homes Zero GST",
    metaDescription:
      "Buy ready-to-move 1 & 2 BHK flats in Talegaon Dabhade starting ₹36 L* with Zero GST at Kohinoor Abhimaan Homes, 6 mins from Talegaon Railway Station.",
    headline: "Talegaon Dabhade Affordable & Ready-to-Move Market",
    summary:
      "Talegaon Dabhade along the Mumbai–Pune Expressway and NH-48 is Pune North-West's premier ready-possession first-home and industrial-corridor residential hub.",
    priceBand: "₹5,200 – ₹6,300 / sq. ft. (Indicative)",
    rentalYield: "4.0% – 4.7% p.a.",
    keyCatalysts: [
      "6 minutes to Talegaon Railway Station & Old Mumbai–Pune Highway",
      "12–20 minutes to Talegaon MIDC, Chakan Auto Cluster & Expressway",
      "Zero GST on ready-to-move OC-received homes",
    ],
    employmentHubs: ["Talegaon MIDC", "Chakan Industrial Belt", "Pimpri–Chinchwad"],
    buyerProfile:
      "First-time homebuyers, MIDC executives, and budget-conscious investors targeting ₹36 L*–₹55 L* ready homes.",
    projectSlugs: ["kohinoor-abhimaan-homes-talegaon-pune"],
    insightSlugs: [
      "kohinoor-abhimaan-homes-talegaon-pune-buyer-guide-location-review",
      "kohinoor-abhimaan-homes-talegaon-affordable-housing-guide",
      "ready-to-move-zero-gst-flats-in-pune-wakad-talegaon-kharadi",
    ],
    faqs: [
      {
        q: "What is the starting price of Kohinoor Abhimaan Homes Talegaon?",
        a: "Kohinoor Abhimaan Homes offers ready-to-move 1 BHK homes starting at ₹36 L* and 2 BHK homes starting at ₹48 L* with Zero GST.",
      },
    ],
  },
  {
    slug: "bavdhan-bhugaon-pune-real-estate-kohinoor-woodshire",
    name: "Bavdhan & Bhugaon, Pune",
    region: "West Pune",
    metaTitle: "Flats in Bavdhan & Bhugaon Pune | Kohinoor Woodshire 2 & 3 BHK Hill Homes",
    metaDescription:
      "Explore serene 2 & 3 BHK hill-view apartments at Kohinoor Woodshire in Bhugaon–Bavdhan, minutes from Chandni Chowk interchange & Kothrud.",
    headline: "Bavdhan & Bhugaon Green Hill Residential Market",
    summary:
      "Bhugaon and Bavdhan combine Sahyadri hill greenery with rapid access to Kothrud, Paud Road, and the Mumbai–Bengaluru Highway via the upgraded Chandni Chowk interchange.",
    priceBand: "₹7,600 – ₹9,200 / sq. ft. (Indicative)",
    rentalYield: "3.5% – 4.1% p.a.",
    keyCatalysts: [
      "Upgraded Chandni Chowk multi-level flyover & Paud Road connectivity",
      "10–15 minutes to Kothrud, Vanaz Metro Station & Warje",
      "Low-pollution hillside microclimate near NDA Forest belt",
    ],
    employmentHubs: ["Kothrud–Karve Road", "Bavdhan IT Offices", "Hinjewadi (via Bypass)"],
    buyerProfile:
      "End-user families upgrading from Kothrud/Bavdhan seeking quiet, green 2 & 3 BHK communities.",
    projectSlugs: ["kohinoor-woodshire-bhugaon-bavdhan-pune"],
    insightSlugs: [
      "kohinoor-woodshire-bhugaon-bavdhan-pune-buyer-guide-location-review",
      "bavdhan-bhugaon-hills-and-pimpri-pcmc-property-investment-guide",
    ],
    faqs: [
      {
        q: "Where is Kohinoor Woodshire located?",
        a: "Kohinoor Woodshire is located in the green Bhugaon–Bavdhan corridor of West Pune, offering convenient access to Chandni Chowk and Kothrud.",
      },
    ],
  },
  {
    slug: "koregaon-park-annexe-pune-commercial-kohinoor-projects",
    name: "Koregaon Park Annexe, Pune",
    region: "Central-East Pune",
    metaTitle: "Commercial Office Space in Koregaon Park Annexe Pune | KBT & World Towers",
    metaDescription:
      "Grade-A commercial offices and boutique retail in Koregaon Park Annexe, Pune: Kohinoor Business Tower & Kohinoor World Towers KP Annexe.",
    headline: "Koregaon Park Annexe Grade-A Commercial Corridor",
    summary:
      "Koregaon Park Annexe (Mundhwa–KP corridor) bridges Pune's ultra-prime Koregaon Park hospitality district with Magarpatta and Kharadi IT hubs.",
    priceBand: "Grade-A Commercial Strata & Leasing",
    rentalYield: "6.5% – 8.0% p.a. (Commercial)",
    keyCatalysts: [
      "Direct connectivity to Koregaon Park, Kalyani Nagar & Magarpatta",
      "High corporate occupier demand from tech, consulting & BFSI firms",
      "Boutique high-street F&B and retail catchment",
    ],
    employmentHubs: ["Koregaon Park", "Kalyani Nagar", "Magarpatta & Kharadi"],
    buyerProfile:
      "Business owners, family offices, and commercial yield investors.",
    projectSlugs: [
      "kohinoor-business-tower-kp-annexe-pune",
      "kohinoor-world-towers-kp-annexe-pune",
    ],
    insightSlugs: [
      "grade-a-commercial-offices-retail-pune-baner-kp-annexe-pimpri",
      "kohinoor-business-tower-kp-annexe-pune-buyer-guide-location-review",
    ],
    faqs: [
      {
        q: "What commercial projects does Kohinoor offer in Koregaon Park Annexe?",
        a: "Kohinoor Business Tower (KBT) KP Annexe and Kohinoor World Towers KP Annexe provide Grade-A corporate offices and retail spaces.",
      },
    ],
  },
  {
    slug: "pimpri-pcmc-pune-commercial-kohinoor-world-towers",
    name: "Pimpri PCMC, Pune",
    region: "PCMC",
    metaTitle: "Commercial Offices & Retail in Pimpri PCMC | Kohinoor World Towers",
    metaDescription:
      "Invest in IGBC-certified A+ offices and high-street retail at Kohinoor World Towers on Old Mumbai–Pune Highway, Pimpri PCMC.",
    headline: "Pimpri PCMC Commercial & Retail Powerhouse",
    summary:
      "Pimpri–Chinchwad (PCMC) along the Old Mumbai–Pune Highway and Pune Metro Purple Line is Maharashtra's premier industrial, automotive, and retail commercial hub.",
    priceBand: "Starting ₹1.10 Cr* (Grade-A Offices & Retail)",
    rentalYield: "6.5% – 8.5% p.a. (Commercial)",
    keyCatalysts: [
      "Direct frontage on Old Mumbai–Pune Highway near Pimpri Metro Station",
      "Massive PCMC automotive, manufacturing & healthcare corporate base",
      "IGBC-certified Grade-A architecture with high-street retail plaza",
    ],
    employmentHubs: ["Pimpri–Chinchwad MIDC", "Bhosari Industrial Estate", "Wakad–Hinjewadi"],
    buyerProfile:
      "Corporate enterprises, healthcare/diagnostic chains, retail brands, and commercial real estate investors.",
    projectSlugs: ["kohinoor-world-towers-pimpri-pcmc-pune"],
    insightSlugs: [
      "kohinoor-world-towers-pimpri-pcmc-pune-buyer-guide-location-review",
      "bavdhan-bhugaon-hills-and-pimpri-pcmc-property-investment-guide",
      "grade-a-commercial-offices-retail-pune-baner-kp-annexe-pimpri",
    ],
    faqs: [
      {
        q: "Why invest in Kohinoor World Towers Pimpri PCMC?",
        a: "Kohinoor World Towers offers IGBC-certified A+ office spaces and retail on the Old Mumbai–Pune Highway near Pimpri Metro, delivering strong commercial lease yields.",
      },
    ],
  },
];

export function getCorridorBySlug(slug: string): PuneCorridor | undefined {
  const clean = slug.replace(/\.html$/i, "").toLowerCase();
  return PUNE_CORRIDORS.find((c) => c.slug.toLowerCase() === clean);
}
