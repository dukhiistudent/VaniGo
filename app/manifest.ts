import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "VaniGo: Learn Sanskrit",
    short_name: "VaniGo",
    description: "Learn Sanskrit through the Ramayana, one short lesson at a time.",
    start_url: "/learn",
    display: "standalone",
    background_color: "#ffc94d",
    theme_color: "#2b2670",
    categories: ["education"],
    icons: [
      { src: "/app/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/app/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/app/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
