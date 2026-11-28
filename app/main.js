// Deal Beacon: boot the finder, wire the controls, and route between the
// list and a deal's own page on hash routes. The site needs no network to
// run: the deals live in deals.js and every control works on the data in
// the page.
//
//   #/            the deal list, with search + filters
//   #/deal/<id>   one deal, with its verdict and source
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./deals.js";
import { applyFilters, defaultState, readState } from "./filters.js";
import { dealView, listView, missingView, resultsHtml } from "./render.js";

const app = document.getElementById("app");
const count = document.getElementById("deal-count");
let state = defaultState();

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const id = decodeURIComponent(match[1]);
    const found = deals.find((d) => d.id === id);
    document.title = `${found ? found.title : "Deal not found"} | Deal Beacon`;
    app.innerHTML = found ? dealView(found, deals) : missingView(id);
  } else {
    document.title = "Deal Beacon — Black Friday 2026 deal finder";
    const shown = applyFilters(deals, state);
    app.innerHTML = listView(deals, shown, state);
    wireControls();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireControls() {
  const q = document.getElementById("q");
  const rerender = () => {
    state = readState(document);
    render();
  };
  // Typing refreshes only the count + grid, never the controls themselves,
  // so the search box keeps focus and the caret never jumps.
  q.addEventListener("input", () => {
    state = readState(document);
    const shown = applyFilters(deals, state);
    const frag = document.createElement("div");
    frag.innerHTML = resultsHtml(deals, shown, state);
    document.getElementById("count-line").replaceWith(frag.querySelector("#count-line"));
    document.getElementById("grid").replaceWith(frag.querySelector("#grid"));
  });
  for (const id of ["category", "store", "minoff", "sort"]) {
    document.getElementById(id).addEventListener("change", rerender);
  }
}

count.textContent = `${deals.length} verified deals`;
window.addEventListener("hashchange", render);
render();
