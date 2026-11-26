/* Statistics Indonesia — chart renderers.
   Every chart is an inline SVG rendered synchronously from BPS data
   (data.js) when this script runs at the end of the page. No fetch, no
   await, no network. One palette, shared by every page. */
"use strict";

const PALETTE = ["#0e5566", "#e8a33d", "#d96c4a", "#2e7d5b", "#4e8fa3", "#7a6a9b", "#9c8a4a"];
const NS = "http://www.w3.org/2000/svg";

function fmt(n, dp) {
  return Number(n).toLocaleString("en-US", {
    minimumFractionDigits: dp === undefined ? 0 : dp,
    maximumFractionDigits: dp === undefined ? 2 : dp
  });
}
function el(tag, attrs, parent) {
  const node = document.createElementNS(NS, tag);
  if (attrs) for (const k of Object.keys(attrs)) node.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(node);
  return node;
}
function text(parent, x, y, s, attrs) {
  const t = el("text", Object.assign({ x: x, y: y, "font-size": "12", fill: "#5c6b70" }, attrs || {}), parent);
  t.textContent = s;
  return t;
}
function svgRoot(w, h, label) {
  const s = document.createElementNS(NS, "svg");
  s.setAttribute("viewBox", "0 0 " + w + " " + h);
  s.setAttribute("role", "img");
  s.setAttribute("aria-label", label);
  const title = document.createElementNS(NS, "title");
  title.textContent = label;
  s.appendChild(title);
  return s;
}
function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}
function axes(svg, x0, y0, x1, y1, max, unit, ticks) {
  el("line", { x1: x0, y1: y0, x2: x1, y2: y0, stroke: "#ddd5c2", "stroke-width": "1" }, svg);
  el("line", { x1: x0, y1: y0, x2: x0, y2: y1, stroke: "#ddd5c2", "stroke-width": "1" }, svg);
  for (let i = 0; i <= ticks; i++) {
    const v = max * i / ticks;
    const y = y0 - (y0 - y1) * i / ticks;
    el("line", { x1: x0, y1: y, x2: x1, y2: y, stroke: "#eee9db", "stroke-width": "1" }, svg);
    text(svg, x0 - 6, y + 4, fmt(v), { "text-anchor": "end", "font-size": "11" });
  }
  if (unit) text(svg, x0, y1 - 6, unit, { "font-size": "11", "font-weight": "700", fill: "#0e5566" });
}

/* Line chart with points and value labels. points: [{year, value}] */
function renderLine(host, points, unit, label) {
  const W = 640, H = 300, L = 56, R = 18, T = 26, B = 34;
  const svg = svgRoot(W, H, label);
  const min = Math.min(0, Math.min.apply(null, points.map(function (p) { return p.value; })));
  const max = niceMax(Math.max.apply(null, points.map(function (p) { return p.value; })) * 1.08);
  const x0 = L, x1 = W - R, y0 = H - B, y1 = T;
  axes(svg, x0, y0, x1, y1, max, unit, 4);
  const xs = function (i) { return x0 + (x1 - x0) * i / (points.length - 1); };
  const ys = function (v) { return y0 - (y0 - y1) * (v - min) / (max - min); };
  if (min < 0) {
    const zy = ys(0);
    el("line", { x1: x0, y1: zy, x2: x1, y2: zy, stroke: "#d96c4a", "stroke-width": "1", "stroke-dasharray": "4 3" }, svg);
  }
  let d = "";
  points.forEach(function (p, i) { d += (i ? " L" : "M") + xs(i).toFixed(1) + " " + ys(p.value).toFixed(1); });
  el("path", { d: d, fill: "none", stroke: "#0e5566", "stroke-width": "3", "stroke-linejoin": "round" }, svg);
  points.forEach(function (p, i) {
    el("circle", { cx: xs(i), cy: ys(p.value), r: "5", fill: "#e8a33d", stroke: "#08303c", "stroke-width": "1.5" }, svg);
    text(svg, xs(i), ys(p.value) - 10, fmt(p.value, 2), { "text-anchor": "middle", "font-size": "12", "font-weight": "700", fill: "#08303c" });
    text(svg, xs(i), H - 12, String(p.year), { "text-anchor": "middle", "font-size": "11" });
  });
  host.appendChild(svg);
}

/* Vertical bar chart. points: [{year|label, value}] */
function renderBars(host, points, unit, label, dp) {
  const W = 640, H = 300, L = 56, R = 14, T = 26, B = 34;
  const svg = svgRoot(W, H, label);
  const max = niceMax(Math.max.apply(null, points.map(function (p) { return p.value; })) * 1.1);
  const x0 = L, x1 = W - R, y0 = H - B, y1 = T;
  axes(svg, x0, y0, x1, y1, max, unit, 4);
  const slot = (x1 - x0) / points.length;
  const bw = Math.min(64, slot * 0.62);
  points.forEach(function (p, i) {
    const cx = x0 + slot * (i + 0.5);
    const h = (y0 - y1) * p.value / max;
    const col = p.value < 0 ? "#d96c4a" : PALETTE[i % 2 ? 1 : 0];
    el("rect", { x: (cx - bw / 2).toFixed(1), y: (y0 - h).toFixed(1), width: bw.toFixed(1), height: h.toFixed(1), fill: col, rx: "3" }, svg);
    text(svg, cx, y0 - h - 6, fmt(p.value, dp === undefined ? 2 : dp), { "text-anchor": "middle", "font-size": "12", "font-weight": "700", fill: "#08303c" });
    text(svg, cx, H - 12, String(p.year !== undefined ? p.year : p.label), { "text-anchor": "middle", "font-size": "11" });
  });
  host.appendChild(svg);
}

/* Horizontal bars. rows: [{label, value}] */
function renderHBars(host, rows, unit, label, dp) {
  const W = 640, H = 44 + rows.length * 44, L = 190, R = 70, T = 12;
  const svg = svgRoot(W, H, label);
  const max = niceMax(Math.max.apply(null, rows.map(function (r) { return r.value; })) * 1.12);
  rows.forEach(function (r, i) {
    const y = T + i * 44;
    text(svg, L - 10, y + 20, r.label, { "text-anchor": "end", "font-size": "13", fill: "#12262b" });
    const w = (W - L - R) * r.value / max;
    el("rect", { x: L, y: y + 6, width: Math.max(2, w).toFixed(1), height: 20, fill: PALETTE[i % PALETTE.length], rx: "3" }, svg);
    text(svg, L + w + 8, y + 21, fmt(r.value, dp === undefined ? 1 : dp) + (unit ? " " + unit : ""), { "font-size": "13", "font-weight": "700", fill: "#08303c" });
  });
  host.appendChild(svg);
}

/* Donut with a legend list. parts: [{label, value}] */
function renderDonut(host, parts, label, unit) {
  const W = 640, H = 300;
  const svg = svgRoot(W, H, label);
  const total = parts.reduce(function (a, p) { return a + p.value; }, 0);
  const cx = 150, cy = 150, r = 105, ir = 62;
  let a0 = -Math.PI / 2;
  parts.forEach(function (p, i) {
    const a1 = a0 + (p.value / total) * Math.PI * 2;
    const large = (a1 - a0) > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
    el("path", {
      d: "M" + x0.toFixed(1) + " " + y0.toFixed(1) + " A" + r + " " + r + " 0 " + large + " 1 " + x1.toFixed(1) + " " + y1.toFixed(1) +
        " L" + xi1.toFixed(1) + " " + yi1.toFixed(1) + " A" + ir + " " + ir + " 0 " + large + " 0 " + xi0.toFixed(1) + " " + yi0.toFixed(1) + " Z",
      fill: PALETTE[i % PALETTE.length]
    }, svg);
    a0 = a1;
  });
  const t = text(svg, cx, cy - 4, fmt(total, 1) + (unit === "%" ? "%" : unit ? " " + unit : ""), { "text-anchor": "middle", "font-size": "20", "font-weight": "800", fill: "#08303c" });
  text(svg, cx, cy + 18, "total", { "text-anchor": "middle", "font-size": "12" });
  parts.forEach(function (p, i) {
    const y = 52 + i * 38;
    el("rect", { x: 300, y: y - 11, width: 14, height: 14, fill: PALETTE[i % PALETTE.length], rx: "3" }, svg);
    text(svg, 322, y + 1, p.label + " — " + fmt(p.value, 1) + (unit === "%" ? "%" : unit ? " " + unit : ""), { "font-size": "13.5", fill: "#12262b" });
  });
  host.appendChild(svg);
}

/* Population pyramid, broad bands. Male/female split uses the national
   2020 Census sex ratio (50.6% male, 49.4% female); bands are BPS groups. */
function renderPyramid(host, bands, total, label) {
  const W = 640, H = 300, CX = 320, T = 30;
  const svg = svgRoot(W, H, label);
  text(svg, CX - 8, 18, "Male", { "text-anchor": "end", "font-size": "12", "font-weight": "700", fill: "#0e5566" });
  text(svg, CX + 8, 18, "Female", { "font-size": "12", "font-weight": "700", fill: "#d96c4a" });
  const rowH = 62, maxShare = Math.max.apply(null, bands.map(function (b) { return b.share; }));
  bands.forEach(function (b, i) {
    const y = T + 8 + i * rowH;
    const male = b.share * 0.506, female = b.share * 0.494;
    const mw = (CX - 70) * male / (maxShare * 0.55);
    const fw = (CX - 70) * female / (maxShare * 0.55);
    el("rect", { x: (CX - mw).toFixed(1), y: y, width: mw.toFixed(1), height: 40, fill: "#0e5566", rx: "3" }, svg);
    el("rect", { x: CX, y: y, width: fw.toFixed(1), height: 40, fill: "#d96c4a", rx: "3" }, svg);
    text(svg, CX - mw - 8, y + 25, fmt(male, 1) + "%", { "text-anchor": "end", "font-size": "12", "font-weight": "700", fill: "#08303c" });
    text(svg, CX + fw + 8, y + 25, fmt(female, 1) + "%", { "font-size": "12", "font-weight": "700", fill: "#08303c" });
    text(svg, CX, y + 58, b.band + " — " + fmt(b.share, 1) + "% of " + fmt(total, 1) + " million", { "text-anchor": "middle", "font-size": "12.5", fill: "#12262b" });
  });
  host.appendChild(svg);
}

/* Stylised choropleth of Indonesia by island group (2020 Census shares).
   Simplified shapes, labelled as stylised and not to scale. */
function renderChoropleth(host, groups, label) {
  const W = 640, H = 330;
  const svg = svgRoot(W, H, label);
  const max = Math.max.apply(null, groups.map(function (g) { return g.share; }));
  const shapes = {
    "Sumatra": "M78,58 L118,26 L158,44 L168,104 L148,196 L118,238 L88,206 L62,138 Z",
    "Java": "M168,252 L330,238 L392,246 L388,262 L172,272 Z",
    "Kalimantan": "M236,84 L316,58 L372,88 L364,168 L316,206 L252,188 L228,128 Z",
    "Sulawesi": "M404,66 L436,52 L452,92 L486,74 L478,112 L448,128 L446,168 L424,196 L412,150 L396,118 Z",
    "Bali and Nusa Tenggara": "M398,276 L470,268 L540,276 L536,290 L402,292 Z",
    "Maluku and Papua": "M508,96 L596,66 L622,110 L596,176 L536,196 L500,152 Z"
  };
  const spots = { "Sumatra": [118, 130], "Java": [404, 246], "Kalimantan": [300, 130], "Sulawesi": [440, 120], "Bali and Nusa Tenggara": [560, 258], "Maluku and Papua": [560, 130] };
  const anchors = { "Java": "start" };
  const outsideLabel = { "Java": true, "Bali and Nusa Tenggara": true };
  groups.forEach(function (g) {
    const t = g.share / max;
    const fill = t > 0.8 ? "#08303c" : t > 0.35 ? "#0e5566" : t > 0.15 ? "#4e8fa3" : "#9fc3cd";
    el("path", { d: shapes[g.region], fill: fill, stroke: "#ffffff", "stroke-width": "2" }, svg);
    const s = spots[g.region];
    const anchor = anchors[g.region] || "middle";
    const ink = outsideLabel[g.region] || fill === "#9fc3cd" || fill === "#4e8fa3" ? "#08303c" : "#ffffff";
    const halo = ink === "#ffffff" ? { stroke: "none" } : { stroke: "#ffffff", "stroke-width": "3", "paint-order": "stroke" };
    text(svg, s[0], s[1] - 4, g.region, Object.assign({ "text-anchor": anchor, "font-size": "11.5", "font-weight": "700", fill: ink }, halo));
    text(svg, s[0], s[1] + 12, fmt(g.share, 1) + "%", Object.assign({ "text-anchor": anchor, "font-size": "12.5", "font-weight": "800", fill: ink }, halo));
  });
  const legend = [["Over 50% of people", "#08303c"], ["20-50%", "#0e5566"], ["5-20%", "#4e8fa3"], ["Under 5%", "#9fc3cd"]];
  legend.forEach(function (item, i) {
    const x = 30 + i * 150;
    el("rect", { x: x, y: 306, width: 13, height: 13, fill: item[1], rx: "3" }, svg);
    text(svg, x + 18, 317, item[0], { "font-size": "11.5" });
  });
  host.appendChild(svg);
}

/* Tiny sparkline for KPI cards. */
function renderSpark(host, values, label) {
  const W = 150, H = 36;
  const svg = svgRoot(W, H, label);
  const min = Math.min.apply(null, values), max = Math.max.apply(null, values);
  let d = "";
  values.forEach(function (v, i) {
    const x = 4 + (W - 8) * i / (values.length - 1);
    const y = 32 - 26 * (v - min) / Math.max(0.01, max - min);
    d += (i ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
  });
  el("path", { d: d, fill: "none", stroke: "#0e5566", "stroke-width": "2" }, svg);
  host.appendChild(svg);
}

const CHARTS = {
  gdpGrowth: function (h) { renderLine(h, BPS.economy.growth, "% change, year on year", "GDP growth 2020 to 2025, percent per year"); },
  gdpLevel: function (h) { renderBars(h, BPS.economy.gdpLevel, "US$ billion, current prices", "Nominal GDP 2020 to 2024, US dollars billion", 0); },
  sectors: function (h) { renderDonut(h, BPS.economy.sectors2025.map(function (s) { return { label: s.sector, value: s.share }; }), "Share of GDP by sector, 2025, percent", "%"); },
  broadSectors: function (h) { renderHBars(h, BPS.economy.broad2024.map(function (s) { return { label: s.sector, value: s.share }; }), "% of GDP", "Broad sector shares of GDP, 2024", 1); },
  inflation: function (h) { renderLine(h, BPS.economy.inflation, "% change, year on year", "Consumer price inflation 2020 to 2026, percent per year. 2026 is September year on year."); },
  population: function (h) { renderLine(h, BPS.population.trend, "million people", "Population 2020 to 2026, million people. 2025 and 2026 are estimates."); },
  pyramid: function (h) { renderPyramid(h, BPS.population.ageBands, BPS.population.total2024.value, "Population by broad age band, 2024"); },
  islandShare: function (h) { renderHBars(h, BPS.population.islandShare2020.map(function (g) { return { label: g.region, value: g.share }; }), "% of population", "Share of population by island group, 2020 Census", 1); },
  choropleth: function (h) { renderChoropleth(h, BPS.population.islandShare2020, "Stylised map of Indonesia: share of population by island group, 2020 Census"); },
  unemployment: function (h) { renderLine(h, BPS.labour.unemployment, "% of labour force", "Open unemployment rate 2020 to 2025, percent of labour force"); },
  employmentSector: function (h) { renderDonut(h, BPS.labour.employmentBySector.map(function (s) { return { label: s.sector, value: s.share }; }), "Employment by broad sector, percent of workers", "%"); },
  poverty: function (h) { renderLine(h, BPS.poverty.trend, "% of population", "Poverty rate 2018 to 2026, percent of population. 2026 is March."); },
  povertyBars: function (h) { renderBars(h, BPS.poverty.trend, "% of population", "Poverty rate by year, percent of population", 2); },
  hdi: function (h) {
    renderHBars(h, [
      { label: "Human Development Index 2025", value: BPS.development.hdi2025.value },
      { label: "Human Development Index 2024", value: BPS.development.hdi2024.value },
      { label: "Human Development Index 2023", value: BPS.development.hdi2023.value }
    ], "HDI points", "Human Development Index, 2023 to 2025", 2);
  },
  schooling: function (h) {
    renderHBars(h, [
      { label: "Expected years of schooling, 2025", value: BPS.development.expectedSchooling2025.value },
      { label: "Expected years of schooling, 2024", value: BPS.development.expectedSchooling2024.value },
      { label: "Mean years of schooling, 2025", value: BPS.development.meanSchooling2025.value },
      { label: "Mean years of schooling, 2024", value: BPS.development.meanSchooling2024.value }
    ], "years", "Years of schooling, 2024 and 2025", 2);
  },
  lifeExpectancy: function (h) {
    renderHBars(h, [
      { label: "Life expectancy at birth, 2025", value: BPS.development.lifeExpectancy2025.value },
      { label: "Life expectancy at birth, 2024", value: BPS.development.lifeExpectancy2024.value }
    ], "years", "Life expectancy at birth, 2024 and 2025", 2);
  },
  povertyShare: function (h) { renderDonut(h, [{ label: "Below the poverty line", value: 8.57 }, { label: "Above the poverty line", value: 91.43 }], "Share of the population below and above the poverty line, March 2026", "%"); },
  schoolingLevels: function (h) { renderDonut(h, [{ label: "Primary school, 6 years", value: 6.00 }, { label: "Junior secondary, 3 years", value: 3.00 }, { label: "Senior secondary, 3 years", value: 3.00 }, { label: "Further education, 1.30 years", value: 1.30 }], "Expected 13.30 years of schooling by level, 2025", "years"); },
  baliShare: function (h) { renderDonut(h, [{ label: "Bali", value: 6.3 }, { label: "Rest of Indonesia", value: 7.6 }], "Foreign visitor arrivals: Bali against the rest of Indonesia, 2024", "million visits"); },
  tradeSeries: function (h) {
    const W = 640, H = 300, L = 56, R = 18, T = 26, B = 34;
    const svg = svgRoot(W, H, "Goods exports and imports 2020 to 2024, US dollars billion");
    const max = niceMax(300);
    const x0 = L, x1 = W - R, y0 = H - B, y1 = T;
    axes(svg, x0, y0, x1, y1, max, "US$ billion", 4);
    const rows = BPS.trade.series;
    const slot = (x1 - x0) / rows.length, bw = 26;
    rows.forEach(function (r, i) {
      const cx = x0 + slot * (i + 0.5);
      const he = (y0 - y1) * r.exports / max, hi = (y0 - y1) * r.imports / max;
      el("rect", { x: (cx - bw - 3).toFixed(1), y: (y0 - he).toFixed(1), width: bw, height: he.toFixed(1), fill: "#0e5566", rx: "3" }, svg);
      el("rect", { x: (cx + 3).toFixed(1), y: (y0 - hi).toFixed(1), width: bw, height: hi.toFixed(1), fill: "#e8a33d", rx: "3" }, svg);
      text(svg, cx, y0 - he - 6, fmt(r.exports, 0), { "text-anchor": "middle", "font-size": "11.5", "font-weight": "700", fill: "#08303c" });
      text(svg, cx, H - 12, String(r.year), { "text-anchor": "middle", "font-size": "11" });
    });
    el("rect", { x: L, y: 4, width: 13, height: 13, fill: "#0e5566", rx: "3" }, svg);
    text(svg, L + 18, 15, "Exports", { "font-size": "12" });
    el("rect", { x: L + 90, y: 4, width: 13, height: 13, fill: "#e8a33d", rx: "3" }, svg);
    text(svg, L + 108, 15, "Imports", { "font-size": "12" });
    h.appendChild(svg);
  },
  topExports: function (h) { renderHBars(h, BPS.trade.topExports2024.map(function (g) { return { label: g.group, value: g.share }; }), "% of exports", "Largest export product groups, 2024", 1); },
  topImports: function (h) { renderHBars(h, BPS.trade.topImports2024.map(function (g) { return { label: g.group, value: g.share }; }), "% of imports", "Largest import product groups, 2024", 1); },
  arrivals: function (h) { renderBars(h, BPS.tourism.arrivals, "million visits", "International visitor arrivals 2019 to 2025, million visits. 2025 is provisional.", 2); },
  arrivalsLine: function (h) { renderLine(h, BPS.tourism.arrivals, "million visits", "International visitor arrivals 2019 to 2025, million visits"); },
  generationMix: function (h) { renderDonut(h, BPS.energy.generationMix2024.map(function (s) { return { label: s.source, value: s.share }; }), "Electricity generation by source, 2024, percent", "%"); },
  primaryMix: function (h) { renderHBars(h, BPS.energy.primaryMix2024.map(function (s) { return { label: s.source, value: s.share }; }), "% of primary energy", "Primary energy supply by source, 2024", 1); },
  electrification: function (h) { renderLine(h, BPS.energy.electrificationTrend, "% of households", "Electrification ratio 2019 to 2024, percent of households"); },
  co2: function (h) {
    renderHBars(h, [
      { label: "Indonesia, 2024", value: BPS.energy.co2PerKwh2024.value },
      { label: "World average, 2024", value: BPS.energy.co2World2024.value }
    ], "gCO2 per kWh", "Carbon intensity of electricity, 2024", 0);
  },
  plnGap: function (h) {
    renderHBars(h, [
      { label: "National electrification ratio, 2024", value: BPS.energy.electrification2024.value },
      { label: "Central Papua households on PLN, 2024", value: 35.67 },
      { label: "Highland Papua households on PLN, 2024", value: 20.78 }
    ], "%", "Electricity access: national ratio against PLN use in Papua, 2024", 2);
  }
};

document.querySelectorAll("[data-chart]").forEach(function (host) {
  const fn = CHARTS[host.getAttribute("data-chart")];
  if (fn) fn(host);
});
document.querySelectorAll("[data-spark]").forEach(function (host) {
  const key = host.getAttribute("data-spark");
  const series = {
    population: BPS.population.trend.map(function (p) { return p.value; }),
    growth: BPS.economy.growth.map(function (p) { return p.value; }),
    poverty: BPS.poverty.trend.map(function (p) { return p.value; }),
    arrivals: BPS.tourism.arrivals.map(function (p) { return p.value; })
  }[key];
  if (series) renderSpark(host, series, "Trend sparkline: " + key);
});
