/*
 * Timeline network of documents.
 * Reads window.NETWORK_CONFIG (data/config.js) and window.NETWORK_DATA (data/data.js).
 * No libraries, no build step.
 */
(function () {
  "use strict";
  const C = window.NETWORK_CONFIG || {};
  const D = window.NETWORK_DATA;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  if (!D || !Array.isArray(D.documents)) {
    $("panel").innerHTML = "<h2>No data loaded</h2><p>data/data.js is missing or broken.</p>";
    return;
  }

  // ---------- data ----------
  const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || "");
  const docs = D.documents.filter((d) => d.id && isDate(d.date)).sort((a, b) => a.date.localeCompare(b.date));
  const byId = Object.fromEntries(docs.map((d) => [d.id, d]));
  const byNum = Object.fromEntries(docs.filter((d) => d.n).map((d) => [d.n, d]));
  const links = (D.links || []).filter((l) => byId[l.from] && byId[l.to]);
  const laneOf = (d) => d.lane || d.use;

  const lanes = (C.lanes || []).slice();
  docs.forEach((d) => { if (!lanes.includes(laneOf(d))) lanes.push(laneOf(d)); });
  const usedLanes = lanes.filter((l) => docs.some((d) => laneOf(d) === l));

  const stages = (C.stages || []).slice();
  docs.forEach((d) => { if (!stages.some((s) => s.name === d.stage)) stages.push({ name: d.stage, color: "#888888" }); });
  const stageColor = Object.fromEntries(stages.map((s) => [s.name, s.color]));

  const ltypes = (C.linkTypes || []).slice();
  links.forEach((l) => { if (!ltypes.some((t) => t.name === l.type)) ltypes.push({ name: l.type, color: "#888888", dash: "" }); });
  const lt = Object.fromEntries(ltypes.map((t, i) => [t.name, { ...t, i, stroke: t.color === "ink" ? "currentColor" : t.color }]));

  const nudge = (C.layout && C.layout.nudge) || {};
  const bends = (C.layout && C.layout.bend) || {};

  // ---------- geometry ----------
  const LEFT = 210, RIGHT = 975, TOP = 60, R = 12;
  const GAP = (C.layout && C.layout.laneGap) || 75;
  const H = TOP + (usedLanes.length - 1) * GAP + 75;
  const yf = (s) => { const [y, m, d] = s.split("-").map(Number); return y + (m - 1) / 12 + (d - 1) / 365; };
  const y0 = Math.floor(yf(docs[0].date));
  const y1 = Math.max(y0 + 1, Math.ceil(yf(docs[docs.length - 1].date) + 0.4));
  const X = (s) => LEFT + ((yf(s) - y0) / (y1 - y0)) * (RIGHT - LEFT);
  const laneY = Object.fromEntries(usedLanes.map((l, i) => [l, TOP + i * GAP]));

  const pos = {};
  usedLanes.forEach((lane) => {
    let prev = null;
    docs.filter((d) => laneOf(d) === lane).forEach((d) => {
      const x = X(d.date);
      let off = 0;
      if (prev && x - prev.x < 2 * R + 6) off = prev.off <= 0 ? R + 9 : -(R + 9);
      if (nudge[d.id] !== undefined) off = nudge[d.id];
      pos[d.id] = { x, y: laneY[lane] + off, off };
      prev = { x, off };
    });
  });

  // ---------- draw ----------
  const svg = $("net");
  svg.setAttribute("viewBox", `0 0 1000 ${H}`);
  let h = "";

  usedLanes.forEach((l) => {
    const y = laneY[l];
    h += `<line class="lane" x1="${LEFT - 14}" y1="${y}" x2="${RIGHT + 10}" y2="${y}"/><text class="lt" x="14" y="${y + 4}">${esc(l)}</text>`;
  });
  const span = y1 - y0, step = span <= 8 ? 1 : span <= 18 ? 3 : 5;
  for (let yr = y0; yr <= y1; yr += step) {
    const x = X(`${yr}-01-01`);
    h += `<line class="lane" x1="${x}" y1="${H - 45}" x2="${x}" y2="${H - 39}"/><text class="yr" x="${x}" y="${H - 22}" text-anchor="middle">${yr}</text>`;
  }

  const unit = (ax, ay, bx, by) => { const L = Math.hypot(bx - ax, by - ay) || 1; return [(bx - ax) / L, (by - ay) / L]; };
  links.forEach((l, k) => {
    const p = pos[l.from], q = pos[l.to], s = lt[l.type];
    const key = `${l.from}>${l.to}`;
    const sameLane = Math.abs(p.y - q.y) < 30 && laneOf(byId[l.from]) === laneOf(byId[l.to]);
    const bend = bends[key] !== undefined ? bends[key] : sameLane ? -Math.min(70, 14 + Math.abs(q.x - p.x) * 0.18) : 0;
    // bend pushes the curve sideways from the straight line: positive = towards the bottom (or right), negative = top (or left)
    const L = Math.hypot(q.x - p.x, q.y - p.y) || 1;
    let nx = (q.y - p.y) / L, ny = -(q.x - p.x) / L;
    if (ny < 0 || (ny === 0 && nx < 0)) { nx = -nx; ny = -ny; }
    const mx = (p.x + q.x) / 2 + nx * bend, my = (p.y + q.y) / 2 + ny * bend;
    const [ux, uy] = unit(mx, my, q.x, q.y), [vx, vy] = unit(p.x, p.y, mx, my);
    const sx = p.x + vx * (R + 1), sy = p.y + vy * (R + 1), ex = q.x - ux * (R + 1), ey = q.y - uy * (R + 1);
    h += `<path class="lk" data-k="${k}" d="M${sx.toFixed(1)} ${sy.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${esc(s.stroke)}" stroke-width="${l.type === "challenges" ? 2.6 : 1.8}" stroke-dasharray="${esc(s.dash || "")}"><title>${esc(`${byId[l.from].name} ${l.type} ${byId[l.to].name}${l.why ? ": " + l.why : ""}`)}</title></path>`;
  });

  const label = (d) => d.n || d.id.slice(0, 3);
  docs.forEach((d) => {
    const p = pos[d.id];
    h += `<g class="nd" tabindex="0" role="button" data-id="${esc(d.id)}" aria-label="${esc(`${label(d)} ${d.name}, ${d.date}`)}"><circle cx="${p.x.toFixed(1)}" cy="${p.y}" r="${R}" fill="${esc(stageColor[d.stage])}"/><text x="${p.x.toFixed(1)}" y="${p.y + 3.8}" text-anchor="middle">${esc(label(d))}</text><title>${esc(`${label(d)} · ${d.name} · ${d.date}`)}</title></g>`;
  });
  svg.innerHTML = h;
  const nodeEls = [...svg.querySelectorAll(".nd")];
  const linkEls = [...svg.querySelectorAll(".lk")];

  // ---------- header and legend ----------
  if (C.title) { $("title").textContent = C.title; document.title = C.title; }
  if (C.subtitle) $("subtitle").textContent = C.subtitle; else $("subtitle").remove();
  $("counts").textContent = `${docs.length} documents · ${links.length} links`;

  const hiddenStages = new Set(), hiddenTypes = new Set();
  $("stageKey").innerHTML = stages.filter((s) => docs.some((d) => d.stage === s.name)).map((s) =>
    `<button type="button" aria-pressed="true" data-stage="${esc(s.name)}"><i class="dot" style="background:${esc(s.color)}"></i>${esc(s.name)}</button>`).join("");
  $("linkKey").innerHTML = ltypes.filter((t) => links.some((l) => l.type === t.name)).map((t) => {
    const s = lt[t.name], style = t.dash ? (t.dash.startsWith("2") ? "dotted" : "dashed") : "solid";
    return `<button type="button" aria-pressed="true" data-type="${esc(t.name)}" title="${esc(t.meaning || "")}"><i class="sw" style="border-color:${s.stroke === "currentColor" ? "var(--ink)" : esc(s.stroke)};border-top-style:${style}"></i>${esc(t.name)}</button>`;
  }).join("");

  // ---------- state ----------
  let selected = null;

  function apply() {
    const visible = (d) => !hiddenStages.has(d.stage);
    const neighbours = new Set();
    links.forEach((l, k) => {
      const show = !hiddenTypes.has(l.type) && visible(byId[l.from]) && visible(byId[l.to]);
      const hit = selected && (l.from === selected || l.to === selected);
      if (show && hit) { neighbours.add(l.from); neighbours.add(l.to); }
      linkEls[k].classList.toggle("gone", !show);
      linkEls[k].classList.toggle("dim", show && !!selected && !hit);
    });
    nodeEls.forEach((g) => {
      const d = byId[g.dataset.id];
      g.classList.toggle("gone", !visible(d));
      g.classList.toggle("on", d.id === selected);
      g.classList.toggle("dim", !!selected && d.id !== selected && !neighbours.has(d.id));
    });
  }

  const PASSIVE = { "builds on": "built on by", extends: "extended by", confirms: "confirmed by", updates: "updated by", challenges: "challenged by" };
  const swatch = (type) => {
    const s = lt[type] || {}, style = s.dash ? (s.dash.startsWith("2") ? "dotted" : "dashed") : "solid";
    return `<i class="sw" style="border-color:${s.stroke === "currentColor" ? "var(--ink)" : esc(s.stroke || "#888")};border-top-style:${style}"></i>`;
  };
  const safeUrl = (u) => (/^https?:\/\//i.test(u || "") ? u : "");

  function panelFor(d) {
    const rows = [
      ["Document ID", `<code>${esc(d.id)}</code>`],
      ["Title", esc(d.title)],
      ["Date", esc(d.date) + (d.dateNote ? ` <span class="mute">(${esc(d.dateNote)})</span>` : "")],
      ["Document type", esc(d.type)],
      ["Stage", `<i class="dot" style="background:${esc(stageColor[d.stage])}"></i>${esc(d.stage)}`],
      ["Clinical use", esc(d.use)],
      ["Trial", esc(d.trial)],
      ["Timeline milestone", esc(d.milestone)]
    ].filter((r) => r[1] && !/^<code><\/code>$/.test(r[1]));
    const meta = `<table class="kv"><caption class="sr">Document details</caption><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("")}</tbody></table>`;

    const rel = links.filter((l) => l.from === d.id || l.to === d.id).map((l) => {
      const out = l.from === d.id, other = byId[out ? l.to : l.from];
      return { other, type: l.type, verb: out ? l.type : (PASSIVE[l.type] || `${l.type} (from)`), why: l.why };
    }).sort((a, b) => a.other.date.localeCompare(b.other.date));
    const relTable = rel.length ? `<table class="lt"><thead><tr><th scope="col">Document ID</th><th scope="col">Author year</th><th scope="col">Description of link</th></tr></thead><tbody>${rel.map((r) =>
      `<tr><td><button type="button" class="go" data-go="${esc(r.other.id)}" aria-label="Open ${esc(r.other.name)}">${esc(r.other.id)}</button></td><td>${esc(r.other.author || r.other.name)}</td><td><span class="tag">${swatch(r.type)}${esc(r.verb)}</span> ${esc(r.why || "")}</td></tr>`).join("")}</tbody></table>`
      : `<p class="mute">No linked documents yet.</p>`;

    const src = (d.sources || []).map((s) => {
      const [label, value, url] = Array.isArray(s) ? s : [s.label, s.value, s.url];
      const u = safeUrl(url), text = `${esc(label)} ${esc(value)}`;
      return u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${text}</a>` : text;
    }).join(" · ");

    return `<h2>${d.n ? esc(d.n) + " · " : ""}${esc(d.name)}</h2>
      ${meta}
      <h3>Summary findings</h3>
      <p class="sum">${esc(d.summary || "No summary recorded yet.")}</p>
      <h3>Linked documents</h3>
      <p class="hint mute">Read each row as: this document, then the link, then the listed document.</p>
      <div class="tscroll">${relTable}</div>
      ${src ? `<footer class="src"><span class="lbl">Source</span> ${src}</footer>` : ""}`;
  }

  function select(id, focus) {
    if (!byId[id]) return;
    selected = id;
    $("panel").innerHTML = panelFor(byId[id]);
    apply();
    try { history.replaceState(null, "", "#" + id); } catch (e) { /* ignore */ }
    if (focus) { const g = nodeEls.find((n) => n.dataset.id === id); if (g) g.focus(); }
  }

  function clearAll() {
    selected = null; hiddenStages.clear(); hiddenTypes.clear();
    document.querySelectorAll(".keys button").forEach((b) => b.setAttribute("aria-pressed", "true"));
    $("panel").innerHTML = '<p class="mute">Click a circle to see the document details.</p>';
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* ignore */ }
    apply();
  }

  // ---------- events ----------
  svg.addEventListener("click", (e) => { const g = e.target.closest(".nd"); if (g) select(g.dataset.id); });
  svg.addEventListener("keydown", (e) => {
    const g = e.target.closest(".nd");
    if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); select(g.dataset.id); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea") || !selected || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    const shown = docs.filter((d) => !hiddenStages.has(d.stage));
    const i = shown.findIndex((d) => d.id === selected);
    const next = shown[i + (e.key === "ArrowRight" ? 1 : -1)];
    if (next) { e.preventDefault(); select(next.id, true); }
  });
  $("panel").addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) select(b.dataset.go, true); });
  $("stageKey").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const on = b.getAttribute("aria-pressed") === "true";
    b.setAttribute("aria-pressed", String(!on));
    on ? hiddenStages.add(b.dataset.stage) : hiddenStages.delete(b.dataset.stage);
    if (selected && hiddenStages.has(byId[selected].stage)) {
      selected = null;
      $("panel").innerHTML = '<p class="mute">Click a circle to see the document details.</p>';
    }
    apply();
  });
  $("linkKey").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const on = b.getAttribute("aria-pressed") === "true";
    b.setAttribute("aria-pressed", String(!on));
    on ? hiddenTypes.add(b.dataset.type) : hiddenTypes.delete(b.dataset.type);
    apply();
  });
  $("reset").addEventListener("click", clearAll);

  const q = $("q"), hits = $("hits");
  const matches = (s) => {
    s = s.trim().toLowerCase();
    if (!s) return [];
    const exact = (d) => (d.n === s || d.n === s.padStart(2, "0") || d.id.toLowerCase() === s ? 0 : 1);
    return docs.filter((d) => [d.n, d.id, d.name, d.author, d.title].some((v) => String(v || "").toLowerCase().includes(s)))
      .sort((a, b) => exact(a) - exact(b)).slice(0, 6);
  };
  q.addEventListener("input", () => {
    const m = matches(q.value);
    hits.innerHTML = m.map((d) => `<button type="button" role="option" data-go="${esc(d.id)}">${esc(d.n || "")} · ${esc(d.name)} <span class="mute">${esc(d.id)}</span></button>`).join("");
    hits.classList.toggle("open", m.length > 0);
  });
  q.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { const m = matches(q.value); if (m[0]) { select(m[0].id, true); hits.classList.remove("open"); } }
    if (e.key === "Escape") hits.classList.remove("open");
  });
  hits.addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) { select(b.dataset.go, true); hits.classList.remove("open"); } });
  document.addEventListener("click", (e) => { if (!e.target.closest(".search")) hits.classList.remove("open"); });

  const fromHashId = () => { const h = decodeURIComponent(location.hash.slice(1)); return byId[h] ? h : byNum[h] ? byNum[h].id : null; };
  window.addEventListener("hashchange", () => { const id = fromHashId(); if (id && id !== selected) select(id); });

  // ---------- start ----------
  const fromHash = fromHashId();
  if (fromHash) select(fromHash);
  else if (byId[C.startWith]) select(C.startWith);
  else clearAll();
})();
