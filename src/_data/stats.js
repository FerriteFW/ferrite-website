// The stats page's numbers (/stats/), fetched while the site builds, so they are in the page's HTML. The site is
// rebuilt nightly (.github/workflows/nightly.yml), so they're at most a day old.
//
// Sources, all public: GitHub's API (Console's release downloads, the .ffw downloads from the firmware's releases,
// the source repo's stars and closed issues, each with its date) and Discord's invite (its member count).
// GITHUB_TOKEN, if set, only raises GitHub's rate limit (the nightly build has one).
//
// Downloads count Console's installers and update packages (each carries that release's firmware) and the .ffw files
// from the firmware's releases. Never `latest.json`: Console fetches that on every update check.
//
// History: GitHub has no download or member history, so each build adds a day to /stats/history.json, read back from
// the live site first (the history lives only there). Stars and closed issues have their own dates, so their charts
// go back to the start; each build also writes them to /stats/series.json, which a build that GitHub refuses the
// full lists (the nightly job's token) continues from.
//
// A failed fetch uses the last good numbers (.cache/stats.json); a production build with neither fails, so the page
// never goes out empty. A production build that can't read the live history fails rather than start it again.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import site from "./site.js";

const CACHE = ".cache/stats.json";
const INVITE = site.discord.split("/").pop();

async function request(url, accept = "application/json") {
  const headers = { "User-Agent": "ferritefw.dev-build", Accept: accept };
  if (process.env.GITHUB_TOKEN && url.startsWith("https://api.github.com/")) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return fetch(url, { headers, signal: AbortSignal.timeout(20000) });
}

async function get(url, accept) {
  const r = await request(url, accept);
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return r.json();
}

// Every page of a GitHub list (its Link header's rel="next").
async function all(url, accept) {
  const out = [];
  for (let next = url; next; ) {
    const r = await request(next, accept);
    if (!r.ok) throw new Error(`${next}: HTTP ${r.status}`);
    out.push(...(await r.json()));
    next = /<([^>]+)>;\s*rel="next"/.exec(r.headers.get("link") || "")?.[1];
  }
  return out;
}

// Releases before 0.9 were never public (testers only): not counted anywhere on the page.
function isPublic(tag) {
  const m = /^v?(\d+)\.(\d+)/.exec(tag || "");
  return !!m && (Number(m[1]) > 0 || Number(m[2]) >= 9);
}

// What a Console release asset is: an installer or update package (counted, by platform), or not counted.
function platform(name) {
  if (/\.exe$/i.test(name)) return "Windows";
  if (/\.(dmg|app\.tar\.gz)$/i.test(name)) return "macOS";
  if (/\.(AppImage|rpm|deb)$/i.test(name)) return "Linux";
  return null; // latest.json, signatures, sums
}

// A running count by day from a list of dates: [{ x: "YYYY-MM-DD", y }], one point a day.
function cumulative(dates) {
  const byDay = new Map();
  for (const d of dates.map((s) => s.slice(0, 10)).sort()) byDay.set(d, (byDay.get(d) || 0) + 1);
  let n = 0;
  return [...byDay].map(([x, k]) => ({ x, y: (n += k) }));
}

// A file this build wrote last time, read back from the live site: `fallback` when it isn't there yet (404). Any
// other failure stops a production build rather than start the file again.
async function readLive(name, fallback) {
  const url = `${site.absolute.www}/stats/${name}`;
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(20000), cache: "no-store" });
    if (r.status === 404) return fallback;
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.json();
  } catch (e) {
    if (site.production) throw new Error(`${url}: ${e.message} (not starting it again)`);
    return fallback;
  }
}

// A dated series from GitHub's full list; if GitHub refuses the list (the nightly job's own token can't read
// another repo's star dates), last night's series from the live site with today's count added.
async function series(fetchAll, saved, today, count) {
  try {
    return cumulative(await fetchAll());
  } catch (e) {
    if (!saved || !saved.length) throw e;
    console.warn(`[stats] ${e.message}; continuing last night's series`);
    return [...saved.filter((p) => p.x !== today), { x: today, y: count }];
  }
}

async function fetchStats(saved) {
  const today = new Date().toISOString().slice(0, 10);
  const releases = await get("https://api.github.com/repos/FerriteFW/console/releases?per_page=100");
  const byPlatform = { Windows: 0, macOS: 0, Linux: 0 };
  const perRelease = [];
  for (const rel of releases) {
    if (rel.draft || rel.prerelease || !isPublic(rel.tag_name)) continue;
    let n = 0;
    for (const a of rel.assets) {
      const p = platform(a.name);
      if (p) {
        byPlatform[p] += a.download_count;
        n += a.download_count;
      }
    }
    perRelease.push({ at: rel.published_at, date: rel.published_at.slice(0, 10), version: rel.tag_name.replace(/^v/, ""), downloads: n });
  }
  perRelease.sort((a, b) => a.at.localeCompare(b.at));

  const fw = await get("https://api.github.com/repos/FerriteFW/ferrite/releases?per_page=100");
  // The firmware files by flavour: ferrite-X.Y.Z.ffw the standard build, ferrite-xl-X.Y.Z.ffw Ferrite XL's.
  const ffwFiles = fw.filter((r) => !r.draft && !r.prerelease && isPublic(r.tag_name)).flatMap((r) => r.assets).filter((a) => /\.ffw$/i.test(a.name));
  const sum = (as) => as.reduce((s, a) => s + a.download_count, 0);
  const ffwXl = sum(ffwFiles.filter((a) => /^ferrite-xl-/i.test(a.name)));
  const ffw = sum(ffwFiles);

  const repo = await get("https://api.github.com/repos/FerriteFW/ferrite");
  const closedCount = (await get("https://api.github.com/search/issues?q=repo:FerriteFW/ferrite+is:issue+is:closed&per_page=1"))
    .total_count;
  const starsOverTime = await series(
    async () => (await all("https://api.github.com/repos/FerriteFW/ferrite/stargazers?per_page=100",
      "application/vnd.github.star+json")).map((g) => g.starred_at).filter(Boolean),
    saved?.stars, today, repo.stargazers_count);
  const closedOverTime = await series(
    async () => (await all("https://api.github.com/repos/FerriteFW/ferrite/issues?state=closed&per_page=100"))
      .filter((i) => !i.pull_request && i.closed_at).map((i) => i.closed_at),
    saved?.closed, today, closedCount);
  const invite = await get(`https://discord.com/api/v9/invites/${INVITE}?with_counts=true`);

  const consoleDownloads = Object.values(byPlatform).reduce((a, b) => a + b, 0);
  const s = {
    fetched: new Date().toISOString(),
    downloads: consoleDownloads + ffw,
    consoleDownloads,
    ffwDownloads: ffw,
    ffwXlDownloads: ffwXl,
    byPlatform,
    perRelease,
    releases: perRelease.length,
    firstRelease: perRelease[0]?.date,
    stars: repo.stargazers_count,
    starsOverTime,
    forks: repo.forks_count,
    issuesClosed: closedOverTime.length ? closedOverTime[closedOverTime.length - 1].y : closedCount,
    closedOverTime,
    discord: invite.approximate_member_count,
  };
  return s;
}

// The live history with these numbers' day added (a later fetch the same UTC day replaces it).
function withDay(history, s) {
  const date = s.fetched.slice(0, 10);
  const row = { date, downloads: s.downloads, discord: s.discord, stars: s.stars, issuesClosed: s.issuesClosed };
  return [...history.filter((r) => r.date !== date), row].sort((a, b) => a.date.localeCompare(b.date));
}

export default async function () {
  // Read first, and always from the live site: a cached copy could be older and drop nights from it.
  const history = await readLive("history.json", []);
  const saved = await readLive("series.json", null);
  let s;
  try {
    s = await fetchStats(saved);
    mkdirSync(".cache", { recursive: true });
    writeFileSync(CACHE, JSON.stringify(s, null, 1));
  } catch (e) {
    if (!existsSync(CACHE)) {
      if (site.production) throw new Error(`[stats] ${e.message}, and no ${CACHE} to fall back on`);
      console.warn(`[stats] ${e.message}; the stats page shows no numbers in this preview`);
      return null;
    }
    console.warn(`[stats] ${e.message}; using the last good numbers (${CACHE})`);
    s = JSON.parse(readFileSync(CACHE, "utf8"));
  }
  return { ...s, history: withDay(history, s) };
}
