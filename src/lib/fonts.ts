import localFont from "next/font/local";

/** Latin: Bricolage Grotesque (variable weight 200-800 and width 75-100). Self-hosted, SIL OFL. */
export const bricolage = localFont({
  src: "../fonts/bricolage-grotesque-latin-wdth.woff2",
  variable: "--font-bricolage",
  display: "swap",
  weight: "200 800",
  style: "normal",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
  fallback: ["system-ui", "Arial", "sans-serif"],
});

/** Persian: Vazirmatn (variable weight 100-900, Arabic-script subset). Self-hosted, SIL OFL. */
export const vazirmatn = localFont({
  src: "../fonts/vazirmatn-arabic-wght.woff2",
  variable: "--font-vazir",
  display: "swap",
  weight: "100 900",
  style: "normal",
  fallback: ["Tahoma", "system-ui", "sans-serif"],
});
