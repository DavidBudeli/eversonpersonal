import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        graphite: "#171717",
        "deep-black": "#0B0B0B",
        champagne: "#C9A96A",
        porcelain: "#F4EFE7",
      },
    },
  },
};

export default config;
