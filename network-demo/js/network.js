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
    $("panel").innerHTML = "<h2>No data loaded</h2><p>data/data.js is missing or broken. Rebuild it with tools/xlsx_to_data.py.</p>";
    return;
  }

  // ---------- data ----------
  const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || "");
  const docs = D.documents.filter((d) => d.id && isDate(d.date)).sort((a, b) => a.date.localeCompare(b.date));
  const byId = Object.fromEntries(docs.map((d) => [d.id, d]));
  const findings = (D.findings || []).filter((f) => byId[f.doc]);
  const links = (D.links || []).filter((l) => byId[l.from] && byId[l.to]);

  const lanes = (C.lanes || []).slice();
  docs.forEach((d) => { if (!lanes.includes(d.use)) lanes.push(d.use); });
  const usedLanes = lanes.filter((l) => docs.some((d) => d.use === l));

  const stages = (C.stages || []).slice();
  docs.forEach((d) => { if (!stages.some((s) => s.name === d.stage)) stages.push({ name: d.stage, color: "#888888" }); });
  const stageColor = Object.fromEntries(stages.map((s) => [s.name, s.color]));

  const ltypes = (C.linkTypes || []).slice();
  links.forEach((l) => { if (!ltypes.some((t) => t.name === l.type)) ltypes.push({ name: l.type, color: "#888888", dash: "" }); });
  const lt = Object.fromEntries(ltypes.map((t, i) => [t.name, { ...t, i, stroke: t.color === "ink" ? "currentColor" : t.color }]));

  const nudge = (C.layout && C.layout.nudge) || {};
  const bends = (C.layout && C.layout.bend) || {};

  // ---------- geometry ----------
  const LEFT = 210, RIGHT = 975, TOP = 60, GAP = 75, R = 12;
  const H = TOP + (usedLanes.length - 1) * GAP + 75;
  const yf = (s) => { const [y, m, d] = s.split("-").map(Number); return y + (m - 1) / 12 + (d - 1) / 365; };
  const y0 = Math.floor(yf(docs[0].date));
  const y1 = Math.max(y0 + 1, Math.ceil(yf(docs[docs.length - 1].date) + 0.4));
  const X = (s) => LEFT + ((yf(s) - y0) / (y1 - y0)) * (RIGHT - LEFT);
  const laneY = Object.fromEntries(usedLanes.map((l, i) => [l, TOP + i * GAP]));

  const pos = {};
  usedLanes.forEach((lane) => {
    let prev = null;
    docs.filter((d) => d.use === lane).forEach((d) => {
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
    const sameLane = Math.abs(p.y - q.y) < 30 && byId[l.from].use === byId[l.to].use;
    const bend = bends[key] !== undefined ? bends[key] : sameLane ? -Math.min(70, 14 + Math.abs(q.x - p.x) * 0.18) : 0;
    const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2 + bend;
    const [ux, uy] = unit(mx, my, q.x, q.y), [vx, vy] = unit(p.x, p.y, mx, my);
    const sx = p.x + vx * (R + 1), sy = p.y + vy * (R + 1), ex = q.x - ux * (R + 1), ey = q.y - uy * (R + 1);
    h += `<path class="lk" data-k="${k}" d="M${sx.toFixed(1)} ${sy.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${esc(s.stroke)}" stroke-width="${l.type === "challenges" ? 2.6 : 1.8}" stroke-dasharray="${esc(s.dash || "")}"><title>${esc(`${l.from} ${l.type} ${l.to}${l.why ? ": " + l.why : ""}`)}</title></path>`;
  });

  const label = (id) => { const m = id.match(/\d+/); return m ? m[0] : id.slice(0, 3); };
  docs.forEach((d) => {
    const p = pos[d.id];
    h += `<g class="nd" tabindex="0" role="button" data-id="${esc(d.id)}" aria-label="${esc(`${d.id}: ${d.name}, ${d.date}`)}"><circle cx="${p.x.toFixed(1)}" cy="${p.y}" r="${R}" fill="${esc(stageColor[d.stage])}"/><text x="${p.x.toFixed(1)}" y="${p.y + 3.8}" text-anchor="middle">${esc(label(d.id))}</text><title>${esc(`${d.id} · ${d.name} · ${d.date}`)}</title></g>`;
  });
  svg.innerHTML = h;
  const nodeEls = [...svg.querySelectorAll(".nd")];
  const linkEls = [...svg.querySelectorAll(".lk")];

  // ---------- header and legend ----------
  if (C.title) { $("title").textContent = C.title; document.title = C.title; }
  if (C.subtitle) $("subtitle").textContent = C.subtitle; else $("subtitle").remove();
  $("counts").textContent = `${docs.length} documents · ${findings.length} findings · ${links.length} links`;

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

  function panelFor(d) {
    const fs = findings.filter((f) => f.doc === d.id);
    const name = (id) => byId[id] ? byId[id].name : id;
    const btn = (id) => `<button type="button" data-go="${esc(id)}">${esc(id)}</button>`;
    const out = links.filter((l) => l.from === d.id).map((l) => `<div>This ${esc(l.type)} ${btn(l.to)} ${esc(name(l.to))}${l.why ? ` — ${esc(l.why)}` : ""}</div>`);
    const inn = links.filter((l) => l.to === d.id).map((l) => `<div>${btn(l.from)} ${esc(name(l.from))} ${esc(l.type)} this${l.why ? ` — ${esc(l.why)}` : ""}</div>`);
    const meta = [d.date, d.type, d.stage, d.use, d.trial, d.event].filter(Boolean).map(esc).join(" · ");
    const real = (s) => s && !/^PASTE/i.test(s);
    return `<h2>${esc(d.id)} · ${esc(d.name)}</h2><div class="meta">${meta}</div>
      <div class="fd">${fs.map((f) => `<div><b>${esc(f.id)} · ${esc(f.type)}${f.number && f.number !== "—" ? " · " + esc(f.number) : ""}${f.inWhom ? " · " + esc(f.inWhom) : ""}</b>${esc(f.plain)}${real(f.sentence) ? `<q>${esc(f.sentence)}</q>` : ""}</div>`).join("") || "<div>No findings recorded yet.</div>"}</div>
      ${out.length || inn.length ? `<div class="rel">${out.join("")}${inn.join("")}</div>` : ""}
      ${d.source ? `<p class="small mute">Source: ${esc(d.source)}</p>` : ""}${d.notes ? `<p class="small mute">Notes: ${esc(d.notes)}</p>` : ""}`;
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
    $("panel").innerHTML = '<p class="mute">Click a circle to see the findings inside it.</p>';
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
      $("panel").innerHTML = '<p class="mute">Click a circle to see the findings inside it.</p>';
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
  const matches = (s) => { s = s.trim().toLowerCase(); return s ? docs.filter((d) => d.id.toLowerCase().includes(s) || d.name.toLowerCase().includes(s)).slice(0, 6) : []; };
  q.addEventListener("input", () => {
    const m = matches(q.value);
    hits.innerHTML = m.map((d) => `<button type="button" role="option" data-go="${esc(d.id)}">${esc(d.id)} · ${esc(d.name)} <span class="mute">(${esc(d.date.slice(0, 4))})</span></button>`).join("");
    hits.classList.toggle("open", m.length > 0);
  });
  q.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { const m = matches(q.value); if (m[0]) { select(m[0].id, true); hits.classList.remove("open"); } }
    if (e.key === "Escape") hits.classList.remove("open");
  });
  hits.addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) { select(b.dataset.go, true); hits.classList.remove("open"); } });
  document.addEventListener("click", (e) => { if (!e.target.closest(".search")) hits.classList.remove("open"); });

  window.addEventListener("hashchange", () => { const id = decodeURIComponent(location.hash.slice(1)); if (byId[id] && id !== selected) select(id); });

  // ---------- start ----------
  const fromHash = decodeURIComponent(location.hash.slice(1));
  if (byId[fromHash]) select(fromHash);
  else if (byId[C.startWith]) select(C.startWith);
  else clearAll();
})();
