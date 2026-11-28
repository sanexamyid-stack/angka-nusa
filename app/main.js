import { YEARS, SERIES, KPI, SECTORS, PROVINCES, FACTS } from "./data.js";

const view = document.getElementById("view");
const PALETTE = ["#b3372c", "#1d6a5a", "#c98a1b", "#31597f", "#7a4a8c", "#4d7c0f", "#a15c07", "#0f766e", "#9d3b57", "#5b5ea6"];

const fmt = (n) => n.toLocaleString("en-US");

function lineChart(series, color, highlight = -1) {
  const w = 720, h = 300, padL = 46, padR = 14, padT = 16, padB = 34;
  const vals = series.values;
  const min = Math.min(...vals, 0), max = Math.max(...vals);
  const span = max - min || 1;
  const x = (i) => padL + (i * (w - padL - padR)) / (vals.length - 1);
  const y = (v) => padT + ((max - v) / span) * (h - padT - padB);
  const pts = vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const zeroY = min < 0 ? y(0) : null;
  let grid = "";
  for (let g = 0; g <= 4; g++) {
    const v = min + (span * g) / 4, gy = y(v);
    grid += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="#ddd5c3" stroke-width="1"/>` +
      `<text x="${padL - 7}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#43554e">${v.toFixed(1)}</text>`;
  }
  let dots = "", labels = "";
  vals.forEach((v, i) => {
    const big = i === highlight;
    dots += `<circle cx="${x(i)}" cy="${y(v)}" r="${big ? 7 : 4}" fill="${color}"${big ? ` stroke="#fffdf8" stroke-width="2.5"` : ""}><title>${YEARS[i]}: ${v}${series.unit.includes("%") ? "%" : ""}</title></circle>`;
    labels += `<text x="${x(i)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="#43554e">${YEARS[i]}</text>`;
  });
  const zero = zeroY === null ? "" : `<line x1="${padL}" y1="${zeroY}" x2="${w - padR}" y2="${zeroY}" stroke="#14201c" stroke-width="1.2"/>`;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${series.label} chart, ${series.unit}">${grid}${zero}` +
    `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>${dots}${labels}</svg>`;
}

function donut(sectors) {
  const size = 240, r = 100, cx = size / 2, cy = size / 2, ir = 58;
  let a0 = -Math.PI / 2, paths = "";
  sectors.forEach((s, i) => {
    const a1 = a0 + (s.share / 100) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const p = (rad, ang) => `${(cx + rad * Math.cos(ang)).toFixed(1)},${(cy + rad * Math.sin(ang)).toFixed(1)}`;
    paths += `<path d="M ${p(r, a0)} A ${r} ${r} 0 ${large} 1 ${p(r, a1)} L ${p(ir, a1)} A ${ir} ${ir} 0 ${large} 0 ${p(ir, a0)} Z" fill="${PALETTE[i % PALETTE.length]}"><title>${s.name}: ${s.share}%</title></path>`;
    a0 = a1;
  });
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="GDP by industry donut chart">${paths}` +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-family="Georgia, serif" font-size="19" fill="#14201c">GDP 2024</text>` +
    `<text x="${cx}" y="${cy + 17}" text-anchor="middle" font-size="11.5" fill="#43554e">by industry, % share</text></svg>`;
}

function explorerPanel() {
  const keys = Object.keys(SERIES);
  return `<section class="panel" aria-labelledby="exp-h">
    <h2 id="exp-h">Ten years in one chart</h2>
    <p class="panel-sub">Pick an indicator and slide through the years. All series: BPS, 2015-2024.</p>
    <div class="series-tabs" role="group" aria-label="Choose indicator">
      ${keys.map((k, i) => `<button type="button" data-series="${k}" aria-pressed="${i === 0}">${SERIES[k].label}</button>`).join("")}
    </div>
    <div class="chart-wrap" id="exp-chart"></div>
    <div class="readout">
      <span class="r-year" id="exp-year"></span>
      <span id="exp-value"></span>
      <input type="range" id="exp-range" min="0" max="${YEARS.length - 1}" step="1" value="${YEARS.length - 1}" aria-label="Year">
    </div>
    <p class="panel-sub" id="exp-note" style="margin-top:12px"></p>
    <div style="overflow-x:auto"><table class="data" id="exp-table" aria-label="Series values by year"></table></div>
  </section>`;
}

function wireExplorer() {
  const chart = document.getElementById("exp-chart");
  if (!chart) return;
  const range = document.getElementById("exp-range");
  const yearEl = document.getElementById("exp-year");
  const valEl = document.getElementById("exp-value");
  const noteEl = document.getElementById("exp-note");
  let key = "growth";
  const colors = { growth: "#b3372c", inflation: "#c98a1b", poverty: "#31597f", unemployment: "#7a4a8c", population: "#1d6a5a" };
  function render() {
    const s = SERIES[key];
    const i = Number(range.value);
    chart.innerHTML = lineChart(s, colors[key], i);
    yearEl.textContent = YEARS[i];
    valEl.textContent = `${s.label}: ${s.values[i]}${s.unit.startsWith("%") ? "%" : ""} (${s.unit})`;
    noteEl.textContent = s.note;
    const t = document.getElementById("exp-table");
    if (t) {
      t.innerHTML = `<thead><tr><th>Year</th>${YEARS.map((y) => `<th class="num">${y}</th>`).join("")}</tr></thead>` +
        `<tbody><tr><td>${s.label}</td>${s.values.map((v, j) =>
          `<td class="num"${j === i ? ` style="font-weight:700;color:var(--accent)"` : ""}>${v}</td>`).join("")}</tr></tbody>`;
    }
  }
  document.querySelectorAll("[data-series]").forEach((b) =>
    b.addEventListener("click", () => {
      key = b.dataset.series;
      document.querySelectorAll("[data-series]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      render();
    }));
  range.addEventListener("input", render);
  render();
}

function kpiGrid() {
  return `<div class="kpi-grid">${KPI.map((k) =>
    `<div class="kpi"><div class="k-label">${k.label}</div><div class="k-value">${k.value}</div><div class="k-sub">${k.sub}</div></div>`).join("")}</div>`;
}

function factGrid() {
  return `<div class="fact-grid">${FACTS.map((f) =>
    `<article class="fact"><h3>${f.title}</h3><p>${f.body}</p></article>`).join("")}</div>`;
}

function vOverview() {
  return `<section class="hero">
      <p class="kicker">National statistics · Indonesia</p>
      <h1>A country of 281 million, told in numbers.</h1>
      <p class="lede">AngkaNusa gathers Indonesia's headline statistics — the economy, its people and its
      largest provinces — into one readable page, with every figure labelled by year and source.</p>
    </section>
    ${kpiGrid()}
    ${explorerPanel()}
    <section class="panel"><h2>What the numbers say</h2>
      <p class="panel-sub">Four readings from the figures above and below.</p>${factGrid()}</section>`;
}

function vEconomy() {
  const legend = SECTORS.map((s, i) =>
    `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${s.name}<span class="lg-val">${s.share.toFixed(2)}%</span></li>`).join("");
  return `<section class="hero">
      <p class="kicker">Economy</p>
      <h1>What Indonesia makes, grows and sells.</h1>
      <p class="lede">Manufacturing is still the largest single industry, but trade, farming, construction
      and mining together outweigh it. Shares of GDP at current prices, 2024 (BPS).</p>
    </section>
    <section class="panel"><h2>GDP by industry, 2024</h2>
      <p class="panel-sub">Hover a slice for its exact share.</p>
      <div class="donut-flex">${donut(SECTORS)}<ul class="legend">${legend}</ul></div>
    </section>
    ${explorerPanel()}`;
}

function vPeople() {
  const max = Math.max(...PROVINCES.map((p) => p.population));
  const bars = PROVINCES.map((p, i) =>
    `<div class="bar-row"><span class="bar-name">${p.name}</span>
     <span class="bar-track"><span class="bar-fill" style="display:block;width:${(p.population / max * 100).toFixed(1)}%;background:${PALETTE[i % PALETTE.length]}"></span></span>
     <span class="bar-val">${(p.population / 1e6).toFixed(1)} M</span></div>`).join("");
  return `<section class="hero">
      <p class="kicker">People</p>
      <h1>281.6 million people, unevenly spread.</h1>
      <p class="lede">Indonesia's population keeps growing by roughly three million a year, while poverty
      and unemployment have fallen to the lowest readings in these series.</p>
    </section>
    ${explorerPanel()}
    <section class="panel"><h2>Largest provinces, 2020 census</h2>
      <p class="panel-sub">Population of the ten largest of Indonesia's 38 provinces (BPS census, 2020).</p>
      ${bars}
      <p class="panel-sub" style="margin-top:10px">West Java alone holds 48.3 million people — more than Spain. See the <a href="#/provinces">Provinces page</a> for capitals, area and density.</p>
    </section>`;
}

function density(p) { return Math.round(p.population / p.area); }

function vProvinces() {
  const rows = PROVINCES.map((p) =>
    `<tr><td>${p.name}</td><td>${p.capital}</td><td class="num">${fmt(p.population)}</td><td class="num">${fmt(p.area)}</td><td class="num">${fmt(density(p))}</td></tr>`).join("");
  return `<section class="hero">
      <p class="kicker">Provinces</p>
      <h1>The ten largest provinces.</h1>
      <p class="lede">Population from the 2020 census (BPS), with provincial capitals, land area in
      square kilometres and people per square kilometre. Search the table or sort any column.</p>
    </section>
    <section class="panel">
      <div class="search-row">
        <input type="search" id="prov-q" placeholder="Search province or capital…" aria-label="Search provinces">
        <span class="count" id="prov-count"></span>
      </div>
      <div style="overflow-x:auto">
      <table class="data" id="prov-table">
        <thead><tr>
          <th><button type="button" data-sort="name">Province</button></th>
          <th><button type="button" data-sort="capital">Capital</button></th>
          <th class="num"><button type="button" data-sort="population">Population 2020</button></th>
          <th class="num"><button type="button" data-sort="area">Area (km²)</button></th>
          <th class="num"><button type="button" data-sort="density">Density (/km²)</button></th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
      </div>
      <p class="panel-sub" style="margin-top:12px">Jakarta is the densest by far at roughly 15,900 people per km² —
      about 150 times the density of Riau. The full census covers all 38 provinces; this page shows the ten largest.</p>
    </section>`;
}

function wireProvinces() {
  const q = document.getElementById("prov-q");
  if (!q) return;
  const tbody = document.querySelector("#prov-table tbody");
  const count = document.getElementById("prov-count");
  let sortKey = "population", dir = -1;
  function render() {
    const needle = q.value.trim().toLowerCase();
    let rows = PROVINCES.filter((p) => !needle || p.name.toLowerCase().includes(needle) || p.capital.toLowerCase().includes(needle));
    rows = rows.slice().sort((a, b) => {
      const av = sortKey === "density" ? density(a) : a[sortKey];
      const bv = sortKey === "density" ? density(b) : b[sortKey];
      return (typeof av === "string" ? av.localeCompare(bv) : av - bv) * dir;
    });
    tbody.innerHTML = rows.map((p) =>
      `<tr><td>${p.name}</td><td>${p.capital}</td><td class="num">${fmt(p.population)}</td><td class="num">${fmt(p.area)}</td><td class="num">${fmt(density(p))}</td></tr>`).join("");
    count.textContent = `${rows.length} of ${PROVINCES.length} provinces`;
  }
  q.addEventListener("input", render);
  document.querySelectorAll("[data-sort]").forEach((b) =>
    b.addEventListener("click", () => {
      const k = b.dataset.sort;
      if (k === sortKey) dir = -dir; else { sortKey = k; dir = k === "name" || k === "capital" ? 1 : -1; }
      render();
    }));
  render();
}

const ROUTES = {
  overview: { render: vOverview, wire: wireExplorer },
  economy: { render: vEconomy, wire: wireExplorer },
  people: { render: vPeople, wire: wireExplorer },
  provinces: { render: vProvinces, wire: wireProvinces },
};

function route() {
  const name = (location.hash.replace(/^#\//, "") || "overview").split("?")[0];
  const r = ROUTES[name] || ROUTES.overview;
  view.innerHTML = r.render();
  r.wire();
  document.querySelectorAll(".site-nav a").forEach((a) =>
    a.classList.toggle("active", a.dataset.route === (ROUTES[name] ? name : "overview")));
  view.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
