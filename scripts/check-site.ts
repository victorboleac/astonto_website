/**
 * Crawls a running copy of the site and fails on broken links, missing anchors, banned words, or a price that is not in the offer.
 * Usage: npm run check:site -- http://localhost:3000
 */
import { retired } from "../next.config.mjs";
import { publishedPaths } from "../src/app/sitemap";
import { landingPages } from "../content/pages";

const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const banned = [/stack shrinker/i, /ai spend audit/i, /testimonial/i, /clients include/i, /guaranteed/i, /february/i, /trusted by/i, /implementation studio/i, /ai search visibility/i, /\bpulse\b/i, /answer ?signal/i, /softgenix/i, /groportune/i];
const prices = new Set(["£500", "£1,000", "£1,500"]);
const problems: string[] = [];

const decode = (s: string) => s.replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&pound;/g, "£");

async function main() {
  const queue = [...publishedPaths.map((p) => p.path || "/"), "/thanks", "/llms.txt", "/sitemap.xml", "/robots.txt", "/manifest.webmanifest"];
  const seen = new Set(queue);
  const anchors: { from: string; path: string; id: string }[] = [];
  const html = new Map<string, string>();
  const titles = new Map<string, string>();
  // Browsers and Google also ask for these by name.
  const icons = new Set(["/favicon.ico", "/apple-touch-icon.png", "/icon-192.png", "/icon-512.png", "/icon-maskable-512.png"]);

  for (const path of queue) {
    const res = await fetch(base + path, { redirect: "manual" });
    if (res.status !== 200) {
      problems.push(`${path}: status ${res.status}`);
      continue;
    }
    const raw = decode(await res.text());
    html.set(path, raw);
    for (const word of banned) if (word.test(raw)) problems.push(`${path}: contains ${word}`);
    // Next writes markers like "$5" into its own inline scripts. Everything else counts, structured data included.
    const readable = raw.replace(/<script>[\s\S]*?<\/script>/g, "");
    for (const m of readable.match(/[£$€]\s?\d[\d,.]*\d|[£$€]\s?\d/g) || []) if (!prices.has(m)) problems.push(`${path}: price ${m}`);
    if (!(res.headers.get("content-type") || "").includes("text/html")) continue;

    // Performance claims need real figures behind them, and there are none yet.
    const text = raw.replace(/<(script|style)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, " ");
    for (const m of text.match(/\d\s?%|\d+x (faster|cheaper|more)/gi) || []) problems.push(`${path}: claim ${m}`);

    const h1 = (raw.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) problems.push(`${path}: ${h1} h1 headings`);
    const title = raw.match(/<title>([^<]*)/)?.[1] || "";
    if (titles.has(title)) problems.push(`${path}: same title as ${titles.get(title)}`);
    titles.set(title, path);
    const canonical = raw.match(/rel="canonical" href="([^"]*)"/)?.[1];
    if (canonical?.replace(/^https:\/\/astonto\.com/, "").replace(/^$/, "/") !== path) problems.push(`${path}: canonical is ${canonical}`);
    for (const m of raw.matchAll(/<link rel="(?:icon|apple-touch-icon)" href="([^"]+)"/g)) icons.add(m[1]);
    const share = raw.match(/property="og:image" content="([^"?]*)/)?.[1];
    if (!share) problems.push(`${path}: no share image`);
    if (landingPages.some((p) => p.path === path && p.niche) && !share?.includes(path)) problems.push(`${path}: shares another page's image`);
    if (!/name="description" content="[^"]{30,}/.test(raw)) problems.push(`${path}: no description`);
    const description = raw.match(/name="description" content="([^"]*)"/)?.[1] || "";
    if (title.length > 60) problems.push(`${path}: title is ${title.length} characters, search results cut it at about 60`);
    if (description.length > 160) problems.push(`${path}: description is ${description.length} characters, search results cut it at about 160`);

    for (const [, href] of raw.matchAll(/<a [^>]*href="([^"]+)"/g)) {
      if (/^(tel:|mailto:|https?:)/.test(href)) continue;
      const [p, id] = href.split("#");
      const target = p || path;
      if (id) anchors.push({ from: path, path: target, id });
      if (!seen.has(target)) {
        seen.add(target);
        queue.push(target);
      }
    }
  }
  for (const a of anchors) if (!html.get(a.path)?.includes(`id="${a.id}"`)) problems.push(`${a.from}: no #${a.id} on ${a.path}`);

  for (const icon of icons) {
    const res = await fetch(base + icon);
    if (res.status !== 200 || !/^image\//.test(res.headers.get("content-type") || "")) problems.push(`icon ${icon}: status ${res.status}`);
  }

  for (const [from, to] of Object.entries(retired) as [string, string][]) {
    const path = from.replace(/:path[*+]/, "some-old-page");
    const res = await fetch(`${base}${path}?utm_source=check`, { redirect: "manual" });
    const want = new URL(to, base);
    const got = new URL(res.headers.get("location") || "/nowhere", base);
    if (res.status !== 301 || got.pathname !== want.pathname || got.hash !== want.hash) problems.push(`${path}: ${res.status} to ${got.pathname}${got.hash}, expected ${to}`);
    if (got.searchParams.get("utm_source") !== "check") problems.push(`${path}: campaign tag lost`);
  }

  console.log(`Checked ${html.size} pages and files, ${anchors.length} in-page links, ${Object.keys(retired).length} redirects.`);
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  console.log("No problems found.");
}

main();
