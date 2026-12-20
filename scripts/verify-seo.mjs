#!/usr/bin/env node
/**
 * Dependency-free SEO smoke test.
 *   npm run build && npm start            (in one terminal)
 *   npm run verify:seo                    (checks http://localhost:3000)
 *   npm run verify:seo -- https://your-domain.com
 *
 * Checks status codes, language attributes, heading structure, canonical + hreflang, Open Graph,
 * JSON-LD validity and consistency, robots.txt, sitemap.xml and 404 behaviour.
 */
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/+$/, "");
const locales = ["en", "fa"];
let failures = 0;
const ok = (msg) => console.log(`  ok   ${msg}`);
const fail = (msg) => {
  failures += 1;
  console.log(`  FAIL ${msg}`);
};
const check = (cond, msg) => (cond ? ok(msg) : fail(msg));

async function get(path, init) {
  const res = await fetch(base + path, { redirect: "manual", ...init });
  return { res, text: await res.text() };
}
const tag = (html, re) => (html.match(re) ?? [])[1];
const all = (html, re) => [...html.matchAll(re)].map((m) => m[1]);

console.log(`Verifying ${base}\n`);

console.log("Root and redirects");
{
  const { res } = await get("/");
  check([301, 302, 307, 308].includes(res.status) && (res.headers.get("location") ?? "").endsWith("/en"), `/ redirects to /en (${res.status})`);
  const crawler = await get("/", { headers: { "user-agent": "Googlebot/2.1", "accept-language": "fa" } });
  check((crawler.res.headers.get("location") ?? "").endsWith("/en"), "redirect ignores Accept-Language / crawler user agent");
}

const origins = new Set();
for (const locale of locales) {
  console.log(`\n/${locale}`);
  const { res, text: html } = await get(`/${locale}`);
  check(res.status === 200, "returns 200");
  const dir = locale === "fa" ? "rtl" : "ltr";
  check(new RegExp(`<html[^>]*lang="${locale}"`).test(html) && new RegExp(`<html[^>]*dir="${dir}"`).test(html), `<html lang="${locale}" dir="${dir}">`);
  check(!/noindex/i.test(tag(html, /<meta name="robots" content="([^"]*)"/) ?? ""), "robots meta does not contain noindex");
  const title = tag(html, /<title>([^<]*)<\/title>/);
  check(Boolean(title) && title.length >= 20 && title.length <= 80, `title present (${title?.length} chars)`);
  const desc = tag(html, /<meta name="description" content="([^"]*)"/);
  check(Boolean(desc) && desc.length >= 70 && desc.length <= 200, `meta description present (${desc?.length} chars)`);
  check((html.match(/<h1[\s>]/g) ?? []).length === 1, "exactly one <h1>");
  check(/Danyal|دانیال/.test(tag(html, /<h1[^>]*>([\s\S]*?)<\/h1>/) ?? ""), "<h1> contains the name");

  const canonical = tag(html, /<link rel="canonical" href="([^"]*)"/);
  check(Boolean(canonical) && canonical.endsWith(`/${locale}`) && /^https?:\/\//.test(canonical), `canonical is absolute and self-referencing (${canonical})`);
  if (canonical) origins.add(new URL(canonical).origin);
  const hreflangs = Object.fromEntries(all(html, /<link rel="alternate" hrefLang="([^"]*)" href="[^"]*"/gi).map((l, i) => [l, all(html, /<link rel="alternate" hrefLang="[^"]*" href="([^"]*)"/gi)[i]]));
  check(hreflangs.en?.endsWith("/en") && hreflangs.fa?.endsWith("/fa") && hreflangs["x-default"]?.endsWith("/en"), `hreflang en / fa / x-default (${Object.keys(hreflangs).join(", ")})`);
  check(/<meta property="og:locale" content="(en_US|fa_IR)"/.test(html), "og:locale set");
  check(/<meta property="og:image" content="https?:\/\//.test(html), "og:image is absolute");
  const ogImage = tag(html, /<meta property="og:image" content="([^"]*)"/);
  check(ogImage?.endsWith(`/images/open_graph_${locale}.png`), `og:image uses the ${locale} image (${ogImage})`);
  check(/<meta name="twitter:card" content="summary_large_image"/.test(html), "twitter:card summary_large_image");

  const blocks = all(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
  check(blocks.length === 1, "one JSON-LD block");
  try {
    const graph = JSON.parse(blocks[0])["@graph"];
    const types = graph.map((n) => n["@type"]);
    check(["Person", "WebSite", "ProfilePage"].every((t) => types.includes(t)), `JSON-LD types: ${types.join(", ")}`);
    const person = graph.find((n) => n["@type"] === "Person");
    check(person.name === "Danyal Lotfi" && person.alternateName.includes("دانیال لطفی"), "Person name + Persian alternateName");
    check(Array.isArray(person.sameAs) && person.sameAs.every((u) => /^https:\/\//.test(u)), `sameAs has ${person.sameAs.length} https URLs`);
    const ids = graph.map((n) => n["@id"]);
    check(new Set(ids).size === ids.length, "JSON-LD @id values are unique");
  } catch (error) {
    fail(`JSON-LD parses (${error.message})`);
  }
  const internal = all(html, /<a [^>]*href="(#[a-z]+)"/g);
  check(new Set(internal).size >= 6, `crawlable in-page links (${new Set(internal).size} unique anchors)`);
  check(/<a [^>]*hrefLang="(en|fa)"[^>]*href="\/(en|fa)"|<a [^>]*href="\/(en|fa)"[^>]*hrefLang/i.test(html), "language switcher is a crawlable <a href>");
}
check(origins.size === 1, `canonical origin is consistent: ${[...origins].join(", ")}`);

console.log("\nrobots.txt");
{
  const { res, text } = await get("/robots.txt");
  check(res.status === 200, "returns 200");
  check(/User-Agent: \*/i.test(text) && /Allow: \//i.test(text) && !/Disallow: \/\s*$/im.test(text), "allows crawling");
  check(/Sitemap: https?:\/\/\S+\/sitemap\.xml/i.test(text), "declares sitemap");
}

console.log("\nsitemap.xml");
{
  const { res, text } = await get("/sitemap.xml");
  check(res.status === 200 && /xml/.test(res.headers.get("content-type") ?? ""), "returns 200 XML");
  for (const locale of locales) check(new RegExp(`<loc>[^<]*/${locale}</loc>`).test(text), `lists /${locale}`);
  check((text.match(/xhtml:link/g) ?? []).length >= 6, "includes hreflang alternates");
}

console.log("\n404 handling");
for (const path of ["/does-not-exist", "/en/does-not-exist", "/fa/a/b"]) {
  const { res } = await get(path);
  check(res.status === 404, `${path} returns 404 (${res.status})`);
}

console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
