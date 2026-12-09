// Site-wide settings and the URL map between the subdomains.
//
// `npm run build` sets ELEVENTY_ENV=production: links between sites are absolute subdomain URLs.
// `npm run serve` is the local preview: the main site and the blog share one server (the blog under /blog/).
// The console and the manual always point at their real addresses (they are built elsewhere).

const production = process.env.ELEVENTY_ENV === "production";

export default {
  production,
  name: "Ferrite",
  description: "Free firmware for the Radtel RT-950 Pro, and radios built on the same hardware, with its source public.",

  // Where each site lives. `www` and `blog` are prefixes: "" means the root of this server.
  urls: {
    www: production ? "https://ferritefw.dev" : "",
    blog: production ? "https://blog.ferritefw.dev" : "/blog",
    console: "https://console.ferritefw.dev",
    // The user guide is part of this site (docs/tools/mkguide.py copies it into src/manual/): the radio's QR code
    // points at ferritefw.dev/manual (HELP-2).
    manual: production ? "https://ferritefw.dev/manual" : "/manual",
  },
  // Absolute addresses, for the feed and social tags.
  absolute: {
    www: "https://ferritefw.dev",
    blog: production ? "https://blog.ferritefw.dev" : "http://localhost:8080/blog",
  },

  // The card shown when a page is shared (og:image), 1200 x 630; a page or post's `image` replaces it.
  shareImage: "/img/share.png",

  discord: "https://discord.gg/fYygBVD2Kx",
  // Ferrite Console's desktop downloads: the latest GitHub release.
  consoleReleases: "https://github.com/FerriteFW/console/releases/latest",
  // The source, in the header and the footer (public since 0.9).
  SOURCE_URL: "https://github.com/FerriteFW/ferrite",
  // The radio, through Ferrite's Radtel affiliate link everywhere. Called an affiliate link only on the Bench &
  // support page, where buying through it is offered as a way to support the project.
  radio: "https://www.radtels.com/products/radtel-rt-950-pro-27mhz-tx-rx-10w-walkie-talkie-am-fm-usb-lsb-cw-receive-gps-aprs-wireless-bluetooth-phone-programming-noaa-two-way-radio?ref=FERRITEFW&variant=44669996794064",
  // Radtel's coupon for Ferrite (Nov 11, 2026): code ALEXHARVEY, 2% off; this link applies it and keeps the ref.
  // Offered on the Bench & support page only, beside the affiliate link.
  radioCoupon: { code: "ALEXHARVEY", off: "2%", url: "https://www.radtels.com/discount/ALEXHARVEY?ref=FERRITEFW" },
  licence: {
    name: "PolyForm Noncommercial License 1.0.0",
    url: "https://polyformproject.org/licenses/noncommercial/1.0.0/",
    holder: "Alex Harvey",
  },

  // Bench & support switches. Each section or line stays hidden until its value is set.
  SUPPORT_URL: "https://buymeacoffee.com/infamy", // Buy Me a Coffee (Alex, Dec 7, 2026); the donation lines show once it is set
  CONTACT: "", // the manufacturers' contact (an email address)

  // Visit counts: the GoatCounter code (CODE.goatcounter.com). Empty: no counting script. Cookieless, nothing
  // personal kept; the counts (per page, blog posts included) are in GoatCounter's dashboard, not on the site.
  goatcounter: "ferritefw",

  // Releases. Set `released` once the first release is out; until then the download page says "Coming soon."
  // (No version numbers on public pages.)
  release: {
    released: true,
  },
  minisign: {
    id: "5B2C47F45817851B",
    key: "RWQbhRdY9EcsW+Has6GdiIJMPCVPZltho1Lv4lkOpBYls0fxgxZ6Tvai",
  },
};
