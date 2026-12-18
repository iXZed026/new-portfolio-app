import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

const fontDir = path.join(process.cwd(), "src", "assets", "og");

async function loadFonts() {
  const read = (file: string) => readFile(path.join(fontDir, file));
  const [bricolage800, bricolage500, vazir800, vazir500] = await Promise.all([
    read("bricolage-800.woff"),
    read("bricolage-500.woff"),
    read("vazirmatn-800.woff"),
    read("vazirmatn-500.woff"),
  ]);
  return [
    { name: "Bricolage", data: bricolage800, weight: 800 as const, style: "normal" as const },
    { name: "Bricolage", data: bricolage500, weight: 500 as const, style: "normal" as const },
    { name: "Vazirmatn", data: vazir800, weight: 800 as const, style: "normal" as const },
    { name: "Vazirmatn", data: vazir500, weight: 500 as const, style: "normal" as const },
  ];
}

/**
 * The image renderer shapes Arabic-script letters correctly but does not reorder words for right-to-left
 * text. So Persian is drawn word by word, with word order reversed (visual order), in a left-to-right row.
 */
const visualRtl = (text: string) => text.split(" ").reverse().join(" ");

const FA_ROLE = visualRtl("توسعه دهنده فول استک");

/** Generated at build time for each language; both names are drawn with self-hosted fonts. */
export async function renderOgImage(locale: Locale) {
  const dict = getDictionary(locale);
  const isFa = locale === "fa";
  const host = new URL(siteConfig.url).host;
  const fonts = await loadFonts();
  const [faFirst, faLast] = siteConfig.nameFa.split(" ");

  const persianWord = (word: string | undefined, size: number, color: string) => (
    <div style={{ display: "flex", fontFamily: "Vazirmatn", fontWeight: 800, fontSize: size, lineHeight: 1.15, color }}>
      {word}
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 80px",
          background: "#0c1010",
          color: "#e7eeed",
          fontFamily: "Bricolage",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: "#2dd4bf", display: "flex" }} />
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 500,
              color: "#a3b2af",
              fontFamily: isFa ? "Vazirmatn" : "Bricolage",
            }}
          >
            {isFa ? FA_ROLE : dict.hero.role}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          {isFa ? (
            <div style={{ display: "flex", flexDirection: "column" }}>
              {persianWord(faFirst, 122, "#e7eeed")}
              {persianWord(faLast, 122, "#e7eeed")}
            </div>
          ) : (
            <div style={{ display: "flex", fontSize: 176, fontWeight: 800, lineHeight: 1.05, letterSpacing: -6 }}>
              {siteConfig.name}
            </div>
          )}
          <div style={{ display: "flex", width: 160, height: 6, background: "#2dd4bf", margin: "18px 0 22px" }} />
          {isFa ? (
            <div style={{ display: "flex", fontSize: 56, fontWeight: 800, color: "#a3b2af" }}>{siteConfig.name}</div>
          ) : (
            <div style={{ display: "flex", flexDirection: "row", gap: 26 }}>
              {persianWord(faLast, 76, "#a3b2af")}
              {persianWord(faFirst, 76, "#a3b2af")}
            </div>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#81918e" }}>
          <div style={{ display: "flex" }}>Next.js · React · TypeScript · Go</div>
          <div style={{ display: "flex" }}>{host}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts },
  );
}
