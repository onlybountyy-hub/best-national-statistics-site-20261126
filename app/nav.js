/* Statistics Indonesia — shared navigation and footer.
   Runs synchronously during page parse, so every page shows the same
   navigation before first paint. No fetch, no network. */
"use strict";

const NAV_PAGES = [
  ["index.html", "Overview"],
  ["population.html", "Population"],
  ["economy.html", "Economy"],
  ["labour.html", "Labour"],
  ["poverty.html", "Poverty"],
  ["trade.html", "Trade"],
  ["regions.html", "Regions"],
  ["education.html", "Education"],
  ["health.html", "Health"],
  ["energy.html", "Energy"],
  ["environment.html", "Environment"],
  ["tourism.html", "Tourism"],
  ["about.html", "About"]
];

(function buildNav() {
  const nav = document.getElementById("site-nav");
  if (!nav) return;
  const current = nav.getAttribute("data-page") || "index.html";
  const ul = document.createElement("ul");
  NAV_PAGES.forEach(function (page) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = page[0];
    a.textContent = page[1];
    if (page[0] === current) a.setAttribute("aria-current", "page");
    li.appendChild(a);
    ul.appendChild(li);
  });
  nav.appendChild(ul);
})();

(function buildFooter() {
  const foot = document.getElementById("site-foot");
  if (!foot) return;
  foot.innerHTML =
    "<h2>About this site</h2>" +
    "<p>Statistics Indonesia is an independent reader's guide to the country's official numbers. " +
    "Every figure names its source and year; the main source is BPS — Statistics Indonesia. " +
    "Figures are shown exactly as published, with the vintage stated on each chart.</p>" +
    "<p>Browse the sections above, or start from the <a href=\"index.html\">overview dashboard</a>. " +
    "Read <a href=\"about.html\">how the figures are chosen and checked</a>.</p>" +
    "<p>Statistics Indonesia · National Statistical Overview · 2026 edition · Data: BPS — Statistics Indonesia, World Bank, Ministry of Energy and Mineral Resources, Ember.</p>";
})();
