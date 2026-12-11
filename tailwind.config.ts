import type { Config } from "tailwindcss";
import medialanePreset from "@medialane/ui/preset";
import tailwindcssAnimate from "tailwindcss-animate";

/** Theme, colors and the display font come from the shared Medialane preset, as on the portal and medialane.io. */
const config = {
  presets: [medialanePreset],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@medialane/ui/dist/**/*.{js,cjs}",
  ],
  plugins: [tailwindcssAnimate],
} satisfies Config;

export default config;
