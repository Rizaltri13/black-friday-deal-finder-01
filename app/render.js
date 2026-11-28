// HTML for the deal finder: the list view, the deal detail view, and the
// small pieces both share. Every value that comes from the data is escaped
// before it reaches the page, so a deal title can never break the markup.

import { checkTime, dealLine, money, percentOff, saved, verdictLabel } from "./format.js";
import { CATEGORIES, DISCOUNTS, SORTS, STORES, topPicks } from "./filters.js";

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function option(value, label, current) {
  const sel = value === current ? " selected" : "";
  return `<option value="${esc(value)}"${sel}>${esc(label)}</option>`;
}

export function controls(state) {
  return `<section class="controls" aria-label="Find a deal">
  <div class="search-row">
    <label class="search-label">Search deals
      <input id="q" type="search" placeholder="Try “airpods”, “TV”, “LEGO”…" value="${esc(state.q)}" autocomplete="off">
    </label>
  </div>
  <div class="filter-row">
    <label>Category
      <select id="category">${CATEGORIES.map((c) => option(c, c, state.category)).join("")}</select>
    </label>
    <label>Store
      <select id="store">${STORES.map((s) => option(s, s, state.store)).join("")}</select>
    </label>
    <label>Discount
      <select id="minoff">${DISCOUNTS.map((d) => option(d.min, d.label, state.minOff)).join("")}</select>
    </label>
    <label>Sort by
      <select id="sort">${SORTS.map((s) => option(s.id, s.label, state.sort)).join("")}</select>
    </label>
  </div>
</section>`;
}

function verdictChip(d) {
  return `<span class="verdict verdict-${esc(d.verdict)}">${esc(verdictLabel(d.verdict))}</span>`;
}

function storeBadge(store) {
  return `<span class="store store-${store.toLowerCase().replace(/[^a-z]/g, "")}">${esc(store)}</span>`;
}

export function dealCard(d) {
  return `<article class="card">
  <a class="card-link" href="#/deal/${esc(d.id)}">
    <div class="card-top">
      ${storeBadge(d.store)}
      ${verdictChip(d)}
    </div>
    <h2>${esc(d.title)}</h2>
    <p class="card-cat">${esc(d.category)}</p>
    <p class="card-price"><span class="now">${money(d.price)}</span>
      <s class="was">${money(d.was)}</s>
      <span class="off">${percentOff(d)}% off</span></p>
    <p class="card-save">${esc(dealLine(d))}</p>
    <p class="card-note">${esc(d.verdictNote)}</p>
    <p class="card-checked">Checked ${esc(checkTime(d.checked))} · Sale ends ${esc(d.ends)}</p>
  </a>
  <a class="buy" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} &rarr;</a>
</article>`;
}

function pickCard(d, rank) {
  return `<article class="pick">
  <span class="pick-rank">#${rank}</span>
  <a href="#/deal/${esc(d.id)}">${esc(d.title)}</a>
  <span class="pick-price">${money(d.price)} <s>${money(d.was)}</s> · ${percentOff(d)}% off · ${esc(d.store)}</span>
</article>`;
}

export function listView(all, shown, state) {
  const picks = topPicks(all);
  return `<section class="picks" aria-label="Best of the board">
  <h2>Best of the board</h2>
  <div class="pick-list">${picks.map((d, i) => pickCard(d, i + 1)).join("")}</div>
</section>
${controls(state)}
${resultsHtml(all, shown, state)}`;
}

// Just the count line + grid, so typing in the search box can refresh the
// results without rebuilding the controls (and without stealing focus).
export function resultsHtml(all, shown, state) {
  const countLine =
    shown.length === all.length
      ? `Showing all ${all.length} deals`
      : `Showing ${shown.length} of ${all.length} deals`;
  const grid =
    shown.length === 0
      ? `<p class="empty" id="grid">No deal matches those filters. Try clearing the search or lowering the discount.</p>`
      : `<div class="grid" id="grid">${shown.map(dealCard).join("")}</div>`;
  return `<p class="count" id="count-line" aria-live="polite">${esc(countLine)} · sorted by ${esc((SORTS.find((s) => s.id === state.sort) || SORTS[0]).label.toLowerCase())}</p>
${grid}`;
}

export function dealView(d, all) {
  const siblings = all.filter((x) => x.category === d.category && x.id !== d.id).slice(0, 3);
  const more =
    siblings.length === 0
      ? ""
      : `<section class="more"><h2>More ${esc(d.category)} deals</h2>
  <ul>${siblings.map((x) => `<li><a href="#/deal/${esc(x.id)}">${esc(x.title)}</a> — ${money(x.price)} <s>${money(x.was)}</s> (${percentOff(x)}% off, ${esc(x.store)})</li>`).join("")}</ul></section>`;
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="detail-top">${storeBadge(d.store)} ${verdictChip(d)}</div>
  <h1>${esc(d.title)}</h1>
  <p class="detail-cat">${esc(d.category)} · sold by ${esc(d.store)}</p>
  <p class="detail-price"><span class="now big">${money(d.price)}</span>
    <s class="was">${money(d.was)}</s>
    <span class="off big-off">${percentOff(d)}% off</span></p>
  <p class="detail-save">You save ${money(saved(d))} off the usual price of ${money(d.was)}.</p>
  <dl class="facts">
    <dt>Is it really a deal?</dt>
    <dd><strong>${esc(verdictLabel(d.verdict))}.</strong> ${esc(d.verdictNote)}</dd>
    <dt>Price checked</dt>
    <dd>${esc(checkTime(d.checked))}</dd>
    <dt>Where the price was read</dt>
    <dd>${esc(d.source)}</dd>
    <dt>Sale ends</dt>
    <dd>${esc(d.ends)}</dd>
  </dl>
  <p><a class="buy big-buy" href="${esc(d.url)}" target="_blank" rel="noopener">View this deal at ${esc(d.store)} &rarr;</a></p>
  <p class="detail-warn">Prices on Black Friday weekend move fast and stock runs out. The price above is what the source showed when it was checked — confirm it on the store page before you buy.</p>
</article>
${more}`;
}

export function missingView(id) {
  return `<h1>Deal not found</h1>
<p>There is no deal called “${esc(id)}” on this board. <a href="#/">See all deals</a>.</p>`;
}
