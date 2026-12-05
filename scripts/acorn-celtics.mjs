// Daily: pick one video from the Celtics YouTube channel for The Daily Acorn's Video news.
// Prefers last night's game recap/highlights; skips Shorts. Writes acorn/content/celtics-video.json.
import { writeFileSync, readFileSync, existsSync } from "node:fs";
const CHANNEL = "UCMfT9dr6xC_RIWoA9hI0meQ"; // @Celtics
const OUT = new URL("../acorn/content/celtics-video.json", import.meta.url);
const xml = await (await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL}`)).text();
const unesc = s => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
  yt: (e.match(/<yt:videoId>(.*?)<\/yt:videoId>/) || [])[1],
  title: unesc((e.match(/<title>(.*?)<\/title>/) || [])[1] || ""),
  date: ((e.match(/<published>(.*?)<\/published>/) || [])[1] || "").slice(0, 10),
  link: (e.match(/<link rel="alternate" href="(.*?)"/) || [])[1] || "",
})).filter(v => v.yt && !/#shorts/i.test(v.title) && !/\/shorts\//.test(v.link));
if (!entries.length) { console.log("no videos found; leaving file unchanged"); process.exit(0); }
const ageDays = v => (Date.now() - new Date(v.date + "T12:00:00Z")) / 864e5;
const score = v => {
  let s = 0;
  if (/extended highlights|game highlights|highlights|recap/i.test(v.title)) s += 100;
  if (/\b(win|wins|beat|beats|fall|falls|loss|vs\.?|over)\b|\d{2,3}\s*[-–]\s*\d{2,3}/i.test(v.title)) s += 30;
  s -= ageDays(v) * 15;            // newer is better; yesterday's recap beats an older one
  return s;
};
const pick = entries.slice().sort((a, b) => score(b) - score(a))[0];
const out = { yt: pick.yt, title: pick.title.replace(/\s*\|\s*Extended Highlights/i, " — highlights"), source: "Boston Celtics", date: pick.date, tag: "Basketball", picked: new Date().toISOString().slice(0, 10) };
const prev = existsSync(OUT) ? readFileSync(OUT, "utf8") : "";
const next = JSON.stringify(out, null, 1) + "\n";
if (prev && JSON.parse(prev).yt === out.yt) console.log("same video as before:", out.title);
else { writeFileSync(OUT, next); console.log("picked:", out.title); }
