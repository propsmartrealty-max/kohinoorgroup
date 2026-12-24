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
  "Kohinoor Avantara Downtown Wakad",
  "Kohinoor Central Park Hinjewadi Phase 2",
  "Kohinoor Abhimaan Homes Talegaon",
  "Satori by Kohinoor New Baner",
  "Kohinoor Kaleido New Kharadi",
  "Kohinoor Riverdale Kharadi",
  "Kohinoor Famville Hinjewadi",
  "Kohinoor Courtyard One Wakad",
  "Kohinoor Royale Towers Hinjewadi",
  "Kohinoor Regalia Towers Wakad",
  "Kohinoor Woodshire Bhugaon Bavdhan",
  "Kohinoor Viva City Dhanori",
  "Kohinoor Viva Pixel Dhanori Lohegaon",
  "Kohinoor Business Tower Baner",
  "Kohinoor Business Tower KP Annexe",
  "Kohinoor World Towers Pimpri PCMC",
  "Kohinoor World Towers KP Annexe",
  "2 BHK in Hinjewadi Pune",
  "3 BHK in Wakad Pune",
  "3 BHK Sky Duplex in Wakad",
  "2 BHK in Punawale Pune",
  "4 BHK Luxury Flats in Baner Pune",
  "Flats near Viman Nagar & Lohegaon",
  "Flats in Kharadi near EON IT Park",
  "Ready to move flats in Pune Zero GST",
  "Grade A Commercial Office Space Pune",
  "NRI Property Investment in Pune Dubai USA UK Singapore",
  "MahaRERA Registered Projects Pune",
];

export const PUNE_KEYWORD_DIRECTORY: KeywordCluster[] = [
  {
    category: "Top Priority Kohinoor Homes",
    links: [
      { label: "2 & 3 BHK in Punawale — Uptown Avenue", href: "/projects/kohinoor-uptown-avenue-punawale-pune.html" },
      { label: "2, 3 BHK & Duplex in Wakad — Avantara", href: "/projects/kohinoor-avantara-downtown-wakad-pune.html" },
      { label: "2, 3 BHK & Duplex in Hinjewadi — Central Park", href: "/projects/kohinoor-central-park-hinjewadi-phase-2-pune.html" },
      { label: "1 & 2 BHK Ready Homes Talegaon — Abhimaan", href: "/projects/kohinoor-abhimaan-homes-talegaon-pune.html" },
    ],
  },
  {
    category: "West Pune IT & Luxury Belt",
    links: [
      { label: "3, 4 & 4.5 BHK in New Baner — Satori", href: "/projects/kohinoor-satori-new-baner-mahalunge-pune.html" },
      { label: "2 & 3 BHK Hinjewadi Phase 2 — Famville", href: "/projects/kohinoor-famville-hinjewadi-phase-2-pune.html" },
      { label: "2 & 3 BHK Ready in Wakad — Courtyard One", href: "/projects/kohinoor-courtyard-one-wakad-pune.html" },
      { label: "2 & 3 BHK Bhugaon Bavdhan — Woodshire", href: "/projects/kohinoor-woodshire-bhugaon-bavdhan-pune.html" },
    ],
  },
  {
    category: "East Pune: Viman Nagar, Dhanori & Kharadi",
    links: [
      { label: "1, 2 & 3 BHK New Kharadi — Kaleido", href: "/projects/kohinoor-kaleido-new-kharadi-pune.html" },
      { label: "Riverside 2 & 3 BHK Kharadi — Riverdale", href: "/projects/kohinoor-riverdale-kharadi-riverside-pune.html" },
      { label: "2 & 3 BHK near Viman Nagar — Viva City", href: "/projects/kohinoor-viva-city-dhanori-pune.html" },
      { label: "1 & 2 BHK Lohegaon Dhanori — Viva Pixel", href: "/projects/kohinoor-viva-pixel-dhanori-pune.html" },
    ],
  },
  {
    category: "Commercial Hubs & NRI Advisory",
    links: [
      { label: "Grade-A Offices in Baner — KBT Baner", href: "/projects/kohinoor-business-tower-baner-pune.html" },
      { label: "A+ Offices & Retail Pimpri — World Towers", href: "/projects/kohinoor-world-towers-pimpri-pcmc-pune.html" },
      { label: "Offices in Koregaon Park Annexe — KBT & KWT", href: "/projects/kohinoor-business-tower-kp-annexe-pune.html" },
      { label: "NRI Pune Investment (Dubai, USA, UK, SG)", href: "/insights/nri-property-investment-pune-dubai-usa-uk-singapore.html" },
    ],
  },
];
