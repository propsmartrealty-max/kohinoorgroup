import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kohinoor Group Pune | Sada Sukhi Raho",
    short_name: "Kohinoor Pune",
    description:
      "Official portfolio of Kohinoor Group Pune residential townships and Grade-A commercial towers across Wakad, Hinjewadi, Punawale, Baner, Kharadi, Dhanori, Bavdhan, Talegaon & Pimpri.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F1EA",
    theme_color: "#C8232C",
    lang: "en-IN",
    icons: [
      {
        src: "/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  };
}
