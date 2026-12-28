import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import pluginRss from "@11ty/eleventy-plugin-rss";
import site from "./src/_data/site.js";
import { columns, line, spark } from "./scripts/charts.mjs";

export default function (eleventyConfig) {
  // Drafts (`draft: true`) are in the local preview, never in a production build.
  eleventyConfig.addPreprocessor("drafts", "*", (data) => {
    if (data.draft && site.production) return false;
  });

  eleventyConfig.addPassthroughCopy({
    "src/img": "img",
    "src/video": "video",
    "src/loops": "loops",
    "src/assets": "assets",
    "src/favicon.ico": "favicon.ico",
    "src/favicon.svg": "favicon.svg",
    "src/apple-touch-icon.png": "apple-touch-icon.png",
    "src/dev/flash-map.html": "dev/flash-map.html", // the SPI flash map, a page of its own (docs/tools/mkdev.py)
    "src/manual": "manual", // the user guide and its three sheets, as docs/tools/mkguide.py makes them
    // Ferrite Pocket's share links (/s#...) open the app: Apple's app-site association, JSON with no extension
    "src/.well-known": ".well-known",
    // Console's update feed (UPD-25): latest.json and the .ffw it names, from console/tools/release-files.mjs
    "src/releases": "releases",
  });
  eleventyConfig.ignores.add("src/dev/flash-map.html");
  eleventyConfig.ignores.add("src/manual/**");
  eleventyConfig.addWatchTarget("src/assets/");
  // The stylesheet's address carries its content's hash (`/assets/site.css?v=...`): a deploy is never hidden behind a
  // browser's cached copy (GitHub Pages lets them keep it 10 minutes).
  eleventyConfig.addGlobalData("cssVersion", () =>
    createHash("sha256").update(readFileSync("src/assets/site.css")).digest("hex").slice(0, 10));

  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/blog/posts/*.md").sort((a, b) => b.date - a.date),
  );

  // A blog page's address on whichever site serves the blog: /blog/x/ locally, blog.ferritefw.dev/x/ in production.
  eleventyConfig.addFilter("blogUrl", (url) => site.urls.blog + String(url).replace(/^\/blog/, ""));
  // A main-site page's address: relative locally, ferritefw.dev in production (so the blog's links work too).
  eleventyConfig.addFilter("wwwUrl", (url) => site.urls.www + url);

  const fmt = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  eleventyConfig.addFilter("readableDate", (d) => fmt.format(d));
  eleventyConfig.addFilter("isoDate", (d) => d.toISOString().slice(0, 10));
  // The stats page (src/_data/stats.js): 12,345, and a date string or Date as "December 1, 2026".
  const numFmt = new Intl.NumberFormat("en-CA");
  eleventyConfig.addFilter("num", (n) => numFmt.format(n));
  eleventyConfig.addFilter("dayDate", (d) => fmt.format(new Date(d)));
  const stampFmt = new Intl.DateTimeFormat("en-CA", { dateStyle: "long", timeStyle: "short", timeZone: "America/Vancouver" });
  eleventyConfig.addFilter("stamp", (d) => `${stampFmt.format(new Date(d))} Pacific`);
  // Inline SVG charts (scripts/charts.mjs): {% lineChart points, "label" %}, {% columnChart bars, "label" %}.
  eleventyConfig.addShortcode("lineChart", (points, label) => line(points || [], { label }));
  eleventyConfig.addShortcode("columnChart", (bars, label) => columns(bars || [], { label }));
  eleventyConfig.addShortcode("sparkLine", (points, label) => spark(points || [], { label }));

  // The Atom feed is src/blog/feed.njk; the plugin gives it its date and absolute-URL filters.
  eleventyConfig.addPlugin(pluginRss);
  eleventyConfig.addFilter("blogAbs", (url) => site.absolute.blog + String(url).replace(/^\/blog/, ""));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["njk", "md"],
  };
}
