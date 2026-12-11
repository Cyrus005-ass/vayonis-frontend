import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VAYONIS",
    short_name: "VAYONIS",
    start_url: "/",
    display: "standalone",
    background_color: "#F8F7FC",
    theme_color: "#6C45D9",
    icons: [
      { src: "/favicon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-touch-icon-180.png", sizes: "180x180", type: "image/png" },
    ],
  };
}