import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}", // /components
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}", // /app
    "./src/assets/**/*.{js,ts,jsx,tsx,mdx}", // /assets
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}", // /feature
    "./src/layout/**/*.{js,ts,jsx,tsx,mdx}", // /layout
    "./src/utils/**/*.{js,ts,jsx,tsx,mdx}", // / utils
  ],
  theme: {
    extend: {
      fontFamily: {
        DanaFanumRegular: ["DanaFanumRegular"],
      },
      colors: {
        primary: {
          DEFAULT: "var(--primary-delta)",
          100: "var(--primary-delta)",
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
    },
  },
  plugins: [],
};
export default config;
