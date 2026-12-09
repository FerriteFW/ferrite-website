// The stats page's charts: inline SVG made at build time (no client JavaScript; the site's rule), one series each,
// in the site's blue on its dark panel. Colours are also set on the elements, so a chart still shows under an
// older cached stylesheet. Hover: each point or bar has a hit area with a <title>, the browser's own
// tooltip. Each chart sits above a table of the same numbers (the page's), so nothing is colour or hover alone.
//
//   line(points, { label })     points: [{ x: Date | "YYYY-MM-DD", y: number }], in time order; a step line for counts
//   columns(bars, { label })    bars: [{ label: string, y: number }], left to right

const W = 640;
const H = 220;
const PAD = { l: 48, r: 56, t: 14, b: 28 };
const num = new Intl.NumberFormat("en-CA");
const day = new Intl.DateTimeFormat("en-CA", { month: "short", day: "numeric", timeZone: "UTC" });

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Round gridline steps: 1, 2 or 5 times a power of ten, about four lines.
function ticks(max) {
  if (max <= 0) return [0, 1];
  const raw = max / 4;
  const p = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((m) => m * p).find((s) => s >= raw);
  const out = [];
  for (let v = 0; v <= max + step * 0.001; v += step) out.push(v);
  if (out[out.length - 1] < max) out.push(out[out.length - 1] + step);
  return out;
}

function frame(yTicks, label, body, xLabels) {
  const top = yTicks[yTicks.length - 1];
  const y = (v) => PAD.t + (H - PAD.t - PAD.b) * (1 - v / top);
  const grid = yTicks
    .map((v) => `<line class="ch-grid" stroke="#1a1f26" x1="${PAD.l}" x2="${W - PAD.r}" y1="${y(v)}" y2="${y(v)}"/>` +
      `<text class="ch-tick" fill="#6b7480" font-size="11" x="${PAD.l - 8}" y="${y(v) + 4}" text-anchor="end">${num.format(v)}</text>`)
    .join("");
  const xs = xLabels
    .map(([x, t, anchor]) => `<text class="ch-tick" fill="#6b7480" font-size="11" x="${x}" y="${H - 8}" text-anchor="${anchor}">${esc(t)}</text>`)
    .join("");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">${grid}${body}${xs}</svg>`;
}

export function line(points, { label }) {
  const pts = points.map((p) => ({ t: new Date(p.x).getTime(), y: p.y, x: p.x }));
  if (pts.length < 2) return "";
  const t0 = pts[0].t;
  const t1 = pts[pts.length - 1].t || t0 + 1;
  const yTicks = ticks(Math.max(...pts.map((p) => p.y)));
  const top = yTicks[yTicks.length - 1];
  const X = (t) => PAD.l + (W - PAD.l - PAD.r) * ((t - t0) / (t1 - t0 || 1));
  const Y = (v) => PAD.t + (H - PAD.t - PAD.b) * (1 - v / top);
  // A step line: a count holds until it changes.
  let d = `M${X(pts[0].t)},${Y(pts[0].y)}`;
  for (let i = 1; i < pts.length; i++) d += `H${X(pts[i].t)}V${Y(pts[i].y)}`;
  const last = pts[pts.length - 1];
  const hits = pts
    .map((p) => `<circle class="ch-hit" fill="transparent" cx="${X(p.t)}" cy="${Y(p.y)}" r="9"><title>${day.format(new Date(p.t))}: ${num.format(p.y)}</title></circle>`)
    .join("");
  const body =
    `<path class="ch-line" fill="none" stroke="#4da3ff" stroke-width="2" d="${d}"/>` +
    `<circle class="ch-dot" fill="#4da3ff" cx="${X(last.t)}" cy="${Y(last.y)}" r="4"/>` +
    `<text class="ch-end" fill="#e6e8eb" font-size="12" x="${X(last.t) + 8}" y="${Y(last.y) + 4}">${num.format(last.y)}</text>` +
    hits;
  const xLabels = [
    [X(t0), day.format(new Date(t0)), "start"],
    [X(t1), day.format(new Date(t1)), "end"],
  ];
  return frame(yTicks, label, body, xLabels);
}

export function columns(bars, { label }) {
  if (!bars.length) return "";
  const yTicks = ticks(Math.max(...bars.map((b) => b.y)));
  const top = yTicks[yTicks.length - 1];
  const Y = (v) => PAD.t + (H - PAD.t - PAD.b) * (1 - v / top);
  const base = Y(0);
  const slot = (W - PAD.l - PAD.r) / bars.length;
  const bw = Math.max(2, Math.min(36, slot - 2)); // a 2px gap between bars
  const body = bars
    .map((b, i) => {
      const x = PAD.l + slot * i + (slot - bw) / 2;
      const h = Math.max(1, base - Y(b.y));
      const r = Math.min(4, bw / 2, h);
      // rounded at the data end, square on the baseline
      const path = `M${x},${base}V${base - h + r}Q${x},${base - h} ${x + r},${base - h}H${x + bw - r}Q${x + bw},${base - h} ${x + bw},${base - h + r}V${base}Z`;
      return `<path class="ch-bar" fill="#4da3ff" d="${path}"/>` +
        `<rect class="ch-hit" fill="transparent" x="${PAD.l + slot * i}" y="${PAD.t}" width="${slot}" height="${base - PAD.t}"><title>${esc(b.label)}: ${num.format(b.y)}</title></rect>`;
    })
    .join("");
  const xLabels = [
    [PAD.l + slot / 2, bars[0].label, "start"],
    [PAD.l + slot * (bars.length - 0.5), bars[bars.length - 1].label, "end"],
  ];
  return frame(yTicks, label, body, xLabels);
}

// A trend line for a stat card: no axes, the line only (the card's number is the latest value).
export function spark(points, { label }) {
  if (!points || points.length < 2) return "";
  const w = 200, h = 40, pad = 3;
  const ts = points.map((p) => new Date(p.x).getTime());
  const ys = points.map((p) => p.y);
  const t0 = ts[0], t1 = ts[ts.length - 1] || t0 + 1;
  const lo = Math.min(...ys), hi = Math.max(...ys);
  const X = (t) => pad + (w - 2 * pad) * ((t - t0) / (t1 - t0 || 1));
  const Y = (v) => pad + (h - 2 * pad) * (1 - (v - lo) / (hi - lo || 1));
  let d = `M${X(ts[0])},${Y(ys[0])}`;
  for (let i = 1; i < ts.length; i++) d += `H${X(ts[i])}V${Y(ys[i])}`;
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-label="${esc(label)}">` +
    `<path d="${d}" fill="none" stroke="#4da3ff" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`;
}
