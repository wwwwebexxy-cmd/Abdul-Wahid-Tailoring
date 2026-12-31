import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Abdul Wahid Tailoring & Embroidery",
    short_name: "AW Collection",
    description: "Abdul Wahid Tailoring & Embroidery in Al Nahda, Sharjah.",
    start_url: "/",
    display: "standalone",
    background_color: "#F9EDDF",
    theme_color: "#FBF8EE",
    icons: [
      {
        src: "/assets/final-brand-logo.png",
        sizes: "2172x724",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
