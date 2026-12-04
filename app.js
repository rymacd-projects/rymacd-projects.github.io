/* Site engine. You normally don't need to edit this file: change projects.js instead. */
{
const SITE = window.SITE || { profile: {}, projects: [] };
const P = SITE.profile || {};
const $ = (s, r = document) => r.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeUrl = u => /^(https?:|mailto:|files\/|data\/|\.\/|[\w-]+\.\w+$)/i.test(String(u || "").trim()) ? String(u).trim() : "#";
const fmt = (n, d = 1) => Number(n).toLocaleString("en-US", { maximumFractionDigits: d });
const loaded = {};
function loadScript(src) {
  return loaded[src] ||= new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => no(new Error("Could not load " + src)); document.head.append(s); });
}
async function getFile(path, kind) {
  const r = await fetch(path);
  if (!r.ok) throw new Error(`Couldn't open ${path} (${r.status}).`);
  return kind === "json" ? r.json() : kind === "text" ? r.text() : r.arrayBuffer();
}
const fail = (el, e, file) => { el.innerHTML = `<div class="msg">${esc(e.message || e)}${file ? ` <a href="${esc(safeUrl(file))}">Open the file directly</a>.` : ""}</div>`; };

/* ---------- profile ---------- */
document.title = P.pageTitle || `${P.name || "Portfolio"} · Portfolio`;
$("#name").textContent = P.name || "";
if (P.photo) { const ph = $("#photo"); ph.src = safeUrl(P.photo); ph.alt = `Photo of ${P.name || ""}`; ph.closest(".pwrap").hidden = false; }
const roles = P.roles || (P.role ? [P.role] : []);
$("#role").innerHTML = roles.map(r => `<span>${esc(r)}</span>`).join(" ");
$("#intro").innerHTML = esc(P.intro || "").replace(/\*([^*]+)\*/g, "<em>$1</em>");
const contactHTML = SH.contactHTML(P);
$("#contact").innerHTML = contactHTML;
$("#contactdlg-list").innerHTML = contactHTML;
{
  const dlg = $("#contactdlg"), btn = $("#contactbtn");
  if (!contactHTML) btn.hidden = true;
  btn.addEventListener("click", () => { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); });
  $("#contactclose").addEventListener("click", () => dlg.close ? dlg.close() : dlg.removeAttribute("open"));
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => btn.focus());
}
const links = [P.linkedin && ["LinkedIn", P.linkedin], P.github && ["GitHub", P.github], P.resume && ["Résumé", P.resume]].filter(Boolean);
$("#links").innerHTML = links.map(([t, u]) => `<a class="btn solid" href="${esc(safeUrl(u))}">${esc(t)}</a>`).join("");
$("#links").hidden = !links.length;
const skills = (P.skills || []).map(k => typeof k === "string" ? { name: k } : k).sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
SH.tagList($("#skills"), skills);
$("#footnote").textContent = `© ${new Date().getFullYear()} ${P.name || ""}`;

/* ---------- apps ---------- */
const APPS = SITE.apps || [];
$("#applist").innerHTML = APPS.map(a => `<article class="app">
  ${a.icon ? `<img src="${esc(safeUrl(a.icon))}" alt="${esc(a.name)} app icon">` : "<span></span>"}
  <div><h3>${esc(a.name)}</h3><p>${esc(a.summary || "")}</p>
  ${(a.features || []).length ? `<ul class="feat">${a.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
  <div class="row"><ul class="chips">${(a.tools || []).map(t => `<li>${esc(t)}</li>`).join("")}</ul>
  ${a.url ? `<a class="btn solid" href="${esc(safeUrl(a.url))}">${esc(a.linkLabel || "Open")} ↗</a>` : ""}</div></div>
  ${a.screenshot ? `<a class="shot" href="${esc(safeUrl(a.screenshot))}" target="_blank" rel="noopener" aria-label="Open the ${esc(a.name)} screenshot full size"><img src="${esc(safeUrl(a.screenshot))}" alt="${esc(a.name)} app screenshot: the Your Music library with the player bar" loading="lazy"></a>` : ""}</article>`).join("");
$("#apps").hidden = !APPS.length;

/* ---------- certification ---------- */
const C = SITE.certification;
const BADGE = `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 38 14 60l9-4 5 8 4-18z" fill="var(--ver)" opacity=".85"/><path d="M44 38l6 22-9-4-5 8-4-18z" fill="var(--ver)" opacity=".85"/><circle cx="32" cy="26" r="22" fill="var(--ver)"/><circle cx="32" cy="26" r="15.5" fill="none" stroke="#fff" stroke-width="2.5"/><path d="m24.5 26.5 5 5 10-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
if (C) $("#cert").innerHTML = $("#cert-home").innerHTML = `<div class="badge">${BADGE}<div><h3>${esc(C.title)}</h3></div><div class="iss">${esc(C.issuer || "")}</div>
  ${C.url ? `<a class="credlink" href="${esc(safeUrl(C.url))}">${BADGE}View verified credential ↗</a>` : ""}</div>
  ${C.description ? `<p class="desc">${esc(C.description)}</p>` : "<span></span>"}
  ${(C.criteria || []).length ? `<div class="critwrap"><h3 class="crit">Earning criteria</h3><div class="crits">${C.criteria.map(g => `<section><h4>${esc(g.group)}</h4><ul>${g.items.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>`).join("")}</div></div>` : ""}`;
else { $("#certification").hidden = true; $("#homecert").hidden = true; }

/* ---------- music ---------- */
const M = SITE.music || {};
const sp = String(M.spotify || "").match(/^https:\/\/open\.spotify\.com\/(?:embed\/)?(artist|album|track|playlist|show|episode)\/([A-Za-z0-9]+)/);
if (sp) {
  const plainIframe = `<iframe title="Spotify player" src="https://open.spotify.com/embed/${sp[1]}/${sp[2]}?utm_source=generator" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  $("#musicbox").innerHTML = `<div class="spot"><div id="spotify-embed"></div>
  <p><a href="https://open.spotify.com/${sp[1]}/${sp[2]}">Open in Spotify ↗</a></p></div>`;
  /* Floating Play/Pause button, shown once something starts playing */
  const fab = document.createElement("div");
  fab.className = "nowplaying"; fab.hidden = true;
  fab.innerHTML = `<button type="button" class="np-toggle" aria-label="Pause music"><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg></button>
    <a href="#music" class="np-label"><span class="np-state">Playing</span><span class="np-sub">on Spotify</span></a>
    <button type="button" class="np-close" aria-label="Hide music control" title="Hide">×</button>`;
  document.body.append(fab);
  let ctrl = null, paused = true, dismissed = false, closedAt = 0;
  const setState = isPaused => {
    paused = isPaused; fab.classList.toggle("paused", isPaused);
    fab.querySelector(".np-state").textContent = isPaused ? "Paused" : "Playing";
    fab.querySelector(".np-toggle").setAttribute("aria-label", isPaused ? "Play music" : "Pause music");
    if (!isPaused && !dismissed) fab.hidden = false;
  };
  fab.querySelector(".np-toggle").addEventListener("click", () => ctrl && ctrl.togglePlay());
  /* ×: close the control and stop the music right away */
  const stop = () => { if (!ctrl) return; try { ctrl.pause(); } catch {} };
  fab.querySelector(".np-close").addEventListener("click", () => {
    fab.hidden = true; dismissed = true; closedAt = Date.now();
    stop(); setTimeout(() => { if (!paused) stop(); }, 350); setTimeout(() => { if (!paused && ctrl) ctrl.togglePlay(); }, 900);
  });
  const fallback = () => { if (!ctrl) { const box = $("#spotify-embed"); if (box) box.outerHTML = plainIframe; } };
  window.onSpotifyIframeApiReady = api => {
    const el = $("#spotify-embed"); if (!el) return;
    api.createController(el, { uri: `spotify:${sp[1]}:${sp[2]}`, width: "100%", height: 352 }, c => {
      ctrl = c;
      c.addListener("playback_update", e => {
        const d = e.data || {}; if (typeof d.isPaused !== "boolean") return;
        const justClosed = Date.now() - closedAt < 1500;
        if (!d.isPaused && !justClosed) dismissed = false;   // a new play after closing brings the control back
        setState(d.isPaused);
      });
    });
  };
  const tag = document.createElement("script"); tag.src = "https://open.spotify.com/embed/iframe-api/v1"; tag.async = true; tag.onerror = fallback;
  document.body.append(tag);
  setTimeout(fallback, 8000);
} else $("#music").hidden = true;

/* ---------- nav: hide tabs with no content, mark the section in view ---------- */
document.querySelectorAll('.nav nav a[href^="#"]:not([href="#resume"])').forEach(a => { const t = document.querySelector(a.getAttribute("href")); if (t && t.hidden) a.hidden = true; });
{
  const navLinks = [...document.querySelectorAll('.nav nav a[href^="#"]')];
  const mark = () => {
    if (SH.resumeOpen && SH.resumeOpen()) return;
    const y = scrollY + 120;
    const live = navLinks.filter(a => { const t = document.querySelector(a.getAttribute("href")); return t && !a.hidden && !t.hidden && !t.classList.contains("offview"); });
    let cur = live[0];
    for (const a of live) { if (document.querySelector(a.getAttribute("href")).getBoundingClientRect().top + scrollY <= y) cur = a; }
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = live[live.length - 1];
    navLinks.forEach(a => a.setAttribute("aria-current", a === cur && a.getAttribute("href") !== "#top" && a.getAttribute("href") !== "#resume"));
  };
  addEventListener("scroll", mark, { passive: true }); mark();
}

/* ---------- cards + bands ---------- */
const projects = SITE.projects || [];
const usable = s => s && (s.type !== "tableau" || s.url);
$("#projectbands").innerHTML = projects.map((p, pi) => {
  const secs = (p.sections || []).filter(usable);
  return `<section class="band proj" id="${esc(p.id)}"><div class="wrap">
  ${pi === 0 ? `<h2 class="sectitle">Data Project</h2>` : ""}<div class="phead"><div>${p.kicker ? `<span class="kick">${esc(p.kicker)}</span>` : ""}<h2 class="ptitle">${esc(p.title)}</h2><p>${esc(p.summary || "")}</p></div>
  ${p.finding ? `<div class="finding">${esc(p.finding)}</div>` : ""}</div>
  ${(p.stats || []).length ? `<div class="stats">${p.stats.map(s => `<div><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("")}</div>` : ""}
  <div class="tabs" role="tablist">${secs.map((s, i) => `<button role="tab" id="t-${esc(p.id)}-${i}" aria-selected="${i === 0}" data-p="${esc(p.id)}" data-i="${i}">${esc(s.label || s.type)}</button>`).join("")}</div>
  ${secs.map((s, i) => `<div class="panel" role="tabpanel" id="pn-${esc(p.id)}-${i}" aria-labelledby="t-${esc(p.id)}-${i}" ${i ? "hidden" : ""}></div>`).join("")}
  ${(p.downloads || []).length ? `<div class="dl"><strong>Download the files</strong>${p.downloads.map(d => `<a href="${esc(safeUrl(d.file))}" download>${esc(d.label)}</a>`).join("")}</div>` : ""}
  </div></section>`;
}).join("");

function openTab(pid, i) {
  const p = projects.find(x => x.id === pid); if (!p) return;
  const secs = (p.sections || []).filter(usable);
  document.querySelectorAll(`[data-p="${CSS.escape(pid)}"]`).forEach(b => b.setAttribute("aria-selected", b.dataset.i == i));
  secs.forEach((_, j) => { $(`#pn-${CSS.escape(pid)}-${j}`).hidden = j != i; });
  const el = $(`#pn-${CSS.escape(pid)}-${i}`);
  if (!el.dataset.done) { el.dataset.done = 1; render(secs[i], el); }
}
document.addEventListener("click", e => { const b = e.target.closest(".tabs button"); if (b) openTab(b.dataset.p, +b.dataset.i); });
document.addEventListener("keydown", e => {
  const b = e.target.closest?.(".tabs button"); if (!b || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
  const all = [...b.parentNode.children], n = all[(all.indexOf(b) + (e.key === "ArrowRight" ? 1 : all.length - 1)) % all.length];
  n.focus(); n.click();
});

function render(s, el) {
  const r = { "heat-story": heatStory, excel: sheetView, csv: sheetView, notebook: notebook, pdf: pdfView, tableau: tableau, image: image, text: textView }[s.type];
  if (r) r(s, el); else el.innerHTML = `<div class="msg">Unknown section type “${esc(s.type)}”.</div>`;
}

/* ---------- mini markdown ---------- */
function md(src) {
  const inline = t => esc(t).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, a, u) => `<a href="${esc(safeUrl(u.replace(/&amp;/g, "&")))}">${a}</a>`).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  let out = "", list = false;
  for (const raw of String(src || "").split("\n")) {
    const l = raw.trim();
    if (/^[-*] /.test(l)) { if (!list) { out += "<ul>"; list = true; } out += `<li>${inline(l.slice(2))}</li>`; continue; }
    if (list) { out += "</ul>"; list = false; }
    if (!l) continue;
    const h = l.match(/^(#{1,3}) (.*)/);
    out += h ? `<h3>${inline(h[2])}</h3>` : `<p>${inline(l)}</p>`;
  }
  return out + (list ? "</ul>" : "");
}

/* ---------- text / image / tableau ---------- */
function textView(s, el) {
  el.innerHTML = `<div class="doc">${md(s.text)}</div>` + (s.pdf ? `<details><summary>View the original PDF</summary><div class="pdfpages"></div></details>` : "");
  const d = $("details", el);
  if (d) d.addEventListener("toggle", () => { if (d.open && !d.dataset.done) { d.dataset.done = 1; drawPdf(s.pdf, $(".pdfpages", d)); } });
}
function image(s, el) { el.innerHTML = `<figure><img src="${esc(safeUrl(s.file))}" alt="${esc(s.caption || s.label || "")}" loading="lazy">${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ""}</figure>`; }
function tableau(s, el) {
  let u = String(s.url).trim();
  if (!/^https:\/\/public\.tableau\.com\//.test(u)) return fail(el, new Error("The Tableau link should start with https://public.tableau.com/"));
  const base = u.split("?")[0];
  el.innerHTML = `<div class="tableau"><iframe title="${esc(s.label || "Tableau visualization")}" src="${esc(base)}?:showVizHome=no&:embed=true&:toolbar=yes" loading="lazy" allowfullscreen></iframe>
  <p class="small"><a href="${esc(base)}">Open on Tableau Public ↗</a></p></div>`;
}

/* ---------- PDF ---------- */
const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
function pdfView(s, el) { el.innerHTML = `<div class="pdfpages" style="padding:0"></div>`; drawPdf(s.file, el.firstChild); }
async function drawPdf(file, box) {
  box.innerHTML = `<div class="msg">Loading PDF…</div>`;
  try {
    await loadScript(PDFJS + "pdf.min.js");
    const lib = window.pdfjsLib; lib.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.js";
    const doc = await lib.getDocument({ data: new Uint8Array(await getFile(file)) }).promise;
    box.innerHTML = "";
    for (let n = 1; n <= doc.numPages; n++) {
      const page = await doc.getPage(n), w = Math.max(box.clientWidth, 320) * Math.min(devicePixelRatio || 1, 2);
      const vp = page.getViewport({ scale: w / page.getViewport({ scale: 1 }).width });
      const c = document.createElement("canvas"); c.width = vp.width; c.height = vp.height; c.setAttribute("aria-label", `Page ${n}`);
      box.append(c); await page.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
    }
  } catch (e) { fail(box, e, file); }
}

/* ---------- Excel / CSV table ---------- */
const SHEETJS = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
function parseCSV(t) {
  const rows = []; let row = [], f = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; row.push(f); rows.push(row); row = []; f = ""; }
    else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows.map(r => r.map(v => v !== "" && !isNaN(v) ? +v : v));
}
async function sheetView(s, el) {
  el.innerHTML = `<div class="msg">Opening ${esc(s.file)}…</div>`;
  try {
    let sheets;
    if (/\.json$/i.test(s.file)) sheets = (await getFile(s.file, "json")).sheets;
    else if (s.type === "csv") sheets = [{ name: s.label || "Data", rows: parseCSV(await getFile(s.file, "text")) }];
    else {
      await loadScript(SHEETJS);
      const wb = XLSX.read(await getFile(s.file), { type: "array" });
      sheets = wb.SheetNames.map(n => ({ name: n, rows: XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: "" }) }));
    }
    sheets = sheets.map(sh => ({ ...sh, rows: sh.rows.filter(r => r.some(v => v !== "")) })).filter(sh => sh.rows.length);
    el.innerHTML = `${sheets.length > 1 ? `<div class="sheettabs" role="group" aria-label="Sheets">${sheets.map((sh, i) => `<button aria-pressed="${!i}" data-i="${i}">${esc(sh.name)}</button>`).join("")}</div>` : ""}<div class="tv"></div>`;
    const show = i => { el.querySelectorAll(".sheettabs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.i == i)); table($(".tv", el), sheets[i]); };
    el.addEventListener("click", e => { const b = e.target.closest(".sheettabs button"); if (b) show(+b.dataset.i); });
    show(sheets.length > 1 ? sheets.reduce((m, sh, i) => sh.rows.length > sheets[m].rows.length ? i : m, 0) : 0);
  } catch (e) { fail(el, e, s.file); }
}
function table(box, sh) {
  const head = sh.rows[0].map((h, i) => String(h || `Column ${i + 1}`)), body = sh.rows.slice(1);
  const num = head.map((_, i) => body.length && body.every(r => r[i] === "" || typeof r[i] === "number"));
  const st = { q: "", col: -1, dir: 1, page: 0 }, per = 25;
  box.innerHTML = `<div class="tbar"><input type="search" placeholder="Search ${esc(sh.name)}…" aria-label="Search table"><span class="count"></span></div>
    <div class="tablebox"><table class="data"><thead><tr>${head.map((h, i) => `<th class="${num[i] ? "n" : ""}" aria-sort="none"><button data-c="${i}">${esc(h)}</button></th>`).join("")}</tr></thead><tbody></tbody></table></div>
    <div class="pg"><button data-d="-1">Previous</button><span class="pi"></span><button data-d="1">Next</button></div>`;
  const cell = (v, i) => num[i] && v !== "" ? fmt(v, Math.abs(v) < 1 ? 5 : 2) : esc(v);
  const draw = () => {
    const q = st.q.toLowerCase();
    let rows = q ? body.filter(r => r.some(v => String(v).toLowerCase().includes(q))) : body.slice();
    if (st.col >= 0) rows.sort((a, b) => { const x = a[st.col], y = b[st.col]; return (num[st.col] ? (x === "" ? -Infinity : x) - (y === "" ? -Infinity : y) : String(x).localeCompare(String(y))) * st.dir; });
    const pages = Math.max(1, Math.ceil(rows.length / per)); st.page = Math.min(st.page, pages - 1);
    const slice = rows.slice(st.page * per, st.page * per + per);
    $("tbody", box).innerHTML = slice.map(r => `<tr>${head.map((_, i) => `<td class="${num[i] ? "n" : ""}">${cell(r[i] ?? "", i)}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="${head.length}">No matching rows.</td></tr>`;
    $(".count", box).textContent = `${rows.length ? fmt(st.page * per + 1, 0) : 0}–${fmt(st.page * per + slice.length, 0)} of ${fmt(rows.length, 0)} rows`;
    $(".pi", box).textContent = `Page ${st.page + 1} of ${pages}`;
    const [pv, nx] = box.querySelectorAll(".pg button"); pv.disabled = st.page === 0; nx.disabled = st.page >= pages - 1;
    box.querySelectorAll("th").forEach((th, i) => th.setAttribute("aria-sort", i === st.col ? (st.dir > 0 ? "ascending" : "descending") : "none"));
    box.querySelectorAll("th button").forEach((b, i) => b.textContent = head[i] + (i === st.col ? (st.dir > 0 ? " ↑" : " ↓") : ""));
  };
  $("input", box).addEventListener("input", e => { st.q = e.target.value; st.page = 0; draw(); });
  box.addEventListener("click", e => {
    const h = e.target.closest("th button"); if (h) { const c = +h.dataset.c; st.dir = st.col === c ? -st.dir : (num[c] ? -1 : 1); st.col = c; st.page = 0; draw(); }
    const p = e.target.closest(".pg button"); if (p) { st.page += +p.dataset.d; draw(); $(".tablebox", box).scrollTop = 0; }
  });
  draw();
}

/* ---------- Jupyter notebook ---------- */
const KW = /\b(import|from|as|def|return|for|in|if|elif|else|while|with|class|lambda|True|False|None|and|or|not|print)\b/g;
function hiPy(src) {
  return src.split("\n").map(line => {
    const parts = line.split(/("[^"]*"|'[^']*'|#.*$)/);
    return parts.map(p => p.startsWith("#") ? `<span class="cm">${esc(p)}</span>` : /^["']/.test(p) ? `<span class="s">${esc(p)}</span>` : esc(p).replace(KW, '<span class="k">$1</span>')).join("");
  }).join("\n");
}
function cleanHTML(html) {
  const d = new DOMParser().parseFromString(html, "text/html");
  d.querySelectorAll("script,style,iframe,object,embed,link,meta,form").forEach(n => n.remove());
  d.querySelectorAll("*").forEach(n => [...n.attributes].forEach(a => { if (/^on/i.test(a.name) || /javascript:/i.test(a.value) || a.name === "style") n.removeAttribute(a.name); }));
  return d.body.innerHTML;
}
const joinSrc = s => Array.isArray(s) ? s.join("") : String(s || "");
async function notebook(s, el) {
  el.innerHTML = `<div class="msg">Opening notebook…</div>`;
  try {
    const nb = await getFile(s.file, "json");
    const out = o => {
      const d = o.data || {};
      if (o.output_type === "stream") return `<pre class="outp">${esc(joinSrc(o.text))}</pre>`;
      if (o.output_type === "error") return `<pre class="outp">${esc((o.traceback || []).join("\n").replace(/\x1b\[[\d;]*m/g, ""))}</pre>`;
      if (d["image/png"]) return `<div class="outp"><img alt="Notebook output chart" src="data:image/png;base64,${esc(joinSrc(d["image/png"]).replace(/\s/g, ""))}"></div>`;
      if (d["text/html"]) return `<div class="outp">${cleanHTML(joinSrc(d["text/html"]))}</div>`;
      if (d["text/plain"]) return `<pre class="outp">${esc(joinSrc(d["text/plain"]))}</pre>`;
      return "";
    };
    el.innerHTML = `<div class="nb">${(nb.cells || []).map(c => {
      const src = joinSrc(c.source);
      if (c.cell_type === "markdown") return `<div class="cell"><div class="p"></div><div class="doc">${md(src)}</div></div>`;
      if (!src.trim()) return "";
      const n = c.execution_count ?? " ";
      return `<div class="cell"><div class="p">In [${n}]</div><pre class="code"><code>${hiPy(src)}</code></pre></div>` +
        (c.outputs || []).map(o => `<div class="cell"><div class="p out">${o.output_type === "execute_result" ? `Out [${n}]` : ""}</div>${out(o)}</div>`).join("");
    }).join("")}</div>`;
  } catch (e) { fail(el, e, s.file); }
}

/* ---------- capstone: heat story ---------- */
// Sequential ramps for a dark page: dim = less, bright = more. Heat = orange/red, cold = Ensemble blue, death rate = purple.
const RAMP = { heat: ["#3d1208", "#ff4a1c", "#ffc27a"], cold: ["#0d2250", "#1f6bff", "#8ff0ff"], death: ["#22123f", "#8a4dff", "#e3d0ff"] };
const LABEL = { heat: "Excess heat", cold: "Excess cold", death: "Death rate" };
const UNIT = { heat: "excess heat (high estimate)", cold: "excess cold (high estimate)", death: "deaths per 1,000" };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function ramp(m, t) {
  t = Math.max(0, Math.min(1, t)); const r = RAMP[m], k = t < .5 ? 0 : 1, u = t < .5 ? t * 2 : (t - .5) * 2;
  const a = hex(r[k]), b = hex(r[k + 1]); return `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * u)).join(",")})`;
}
let DATA;
const dataP = path => DATA ||= getFile(path, "json").then(j => ({
  ages: j.ages, rows: j.rows.map(r => ({ city: r[0], country: r[1], region: r[2], lon: r[3], lat: r[4], pop: r[5], death: r[6], heat: r[7], cold: r[8] })),
}));
const val = (c, m, a) => a === "all" ? c[m].reduce((x, y) => x + y, 0) / c[m].length : c[m][a];
const REGIONS = ["Northern", "Western", "Southern", "Eastern"];
function project(rows, W, H, pad = 10) {
  const k = Math.cos(50 * Math.PI / 180), xs = rows.map(r => r.lon * k), ys = rows.map(r => -r.lat);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const s = Math.min((W - 2 * pad) / (x1 - x0), (H - 2 * pad) / (y1 - y0));
  const ox = (W - (x1 - x0) * s) / 2, oy = (H - (y1 - y0) * s) / 2;
  return r => [ox + (r.lon * k - x0) * s, oy + (-r.lat - y0) * s];
}

/* cover picture */
{
  const hs = projects.flatMap(p => p.sections || []).find(s => s.type === "heat-story");
  const svg = $("#coverfig");
  if (!hs) $(".cover").hidden = true;
  else dataP(hs.data).then(d => {
    const maxPop = Math.max(...d.rows.map(r => r.pop)), maxH = Math.sqrt(Math.max(...d.rows.map(r => val(r, "heat", "all"))));
    const draw = () => {
      const W = svg.clientWidth, H = svg.clientHeight; if (!W) return;
      const pr = project(d.rows, W, H - 46, Math.max(12, H * 0.05)), sc = Math.min(W, H) / 460;
      svg.innerHTML = [...d.rows].sort((a, b) => b.pop - a.pop).map(r => {
        const [x, y] = pr(r), t = Math.sqrt(val(r, "heat", "all")) / maxH;
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${((1.6 + Math.sqrt(r.pop / maxPop) * 16) * sc).toFixed(1)}" fill="${ramp("heat", 0.35 + t * 0.65)}" fill-opacity="${(0.45 + t * 0.55).toFixed(2)}" stroke="#040508" stroke-width="0.8"/>`;
      }).join("");
    };
    new ResizeObserver(draw).observe(svg);
  }).catch(() => { $(".cover").hidden = true; });
}

function heatStory(s, el) {
  const steps = s.steps || [];
  el.innerHTML = `<div class="story">
    <div><div class="steps" role="list">${steps.map((st, i) => `<button role="listitem" data-s="${i}">${esc(st.title)}</button>`).join("")}</div>
      <p class="cap" aria-live="polite"></p>
      <div class="pager"><button class="btn" data-m="-1">Previous</button><button class="btn solid" data-m="1">Next</button></div></div>
    <div><div class="ctrl">
      <div class="seg" role="group" aria-label="Measure">${["heat", "cold", "death"].map(m => `<button data-metric="${m}">${LABEL[m]}</button>`).join("")}</div>
      <select aria-label="Age group"><option value="all">All age groups (average)</option></select>
    </div><div class="stage"></div><div class="tip" role="tooltip"></div></div></div>`;
  const stage = $(".stage", el), tip = $(".tip", el), sel = $("select", el), wrap = $(".story", el);
  const st = { i: 0, view: "map", metric: "heat", age: "all" };
  stage.innerHTML = `<div class="msg">Loading 854 cities…</div>`;
  let d; let ro;
  const showTip = (e, html) => {
    const b = wrap.getBoundingClientRect(); tip.innerHTML = html; tip.style.opacity = 1;
    let x = e.clientX - b.left + 14, y = e.clientY - b.top + 14;
    if (x + 250 > b.width) x -= 270; tip.style.left = x + "px"; tip.style.top = y + "px";
  };
  const hide = () => tip.style.opacity = 0;
  const cityTip = c => `<b>${esc(c.city)}</b>, ${esc(c.country)}<br>${esc(c.region)} · pop. ${fmt(c.pop / 1e6, 2)}M<br>${LABEL[st.metric]}: ${fmt(val(c, st.metric, st.age), 2)}<br><span style="opacity:.75">${st.age === "all" ? "average of age groups" : "ages " + esc(d.ages[st.age])}</span>`;
  const legend = (m, max) => `<div class="legend"><span>0</span><i style="background:linear-gradient(90deg,${[0, .25, .5, .75, 1].map(t => ramp(m, t)).join(",")})"></i><span>${fmt(max, 1)}</span><span>${UNIT[m]}${st.age === "all" ? ", average of age groups" : ", ages " + esc(d.ages[st.age])}</span></div>`;

  const views = {
    regions() {
      const maxPop = Math.max(...d.rows.map(r => r.pop)), vs = d.rows.map(r => val(r, st.metric, st.age)), vmax = Math.max(...vs);
      stage.innerHTML = `<div class="multi">${REGIONS.map(R => { const rs = d.rows.filter(r => r.region === R); return `<div><h4>${R}</h4><small>${rs.length} cities · ${fmt(rs.reduce((a, r) => a + r.pop, 0) / 1e6, 1)}M people</small><div class="fig"><svg data-r="${R}"></svg></div></div>`; }).join("")}</div>${legend(st.metric, vmax)}`;
      const draw = () => stage.querySelectorAll("svg").forEach(svg => {
        const W = svg.clientWidth, H = svg.clientHeight, pr = project(d.rows, W, H, 6), R = svg.dataset.r, sc = Math.min(W, H) / 300;
        svg.innerHTML = [...d.rows].sort((a, b) => (a.region === R) - (b.region === R) || b.pop - a.pop).map(r => {
          const [x, y] = pr(r), on = r.region === R;
          return `<circle data-k="${d.rows.indexOf(r)}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${((on ? 1.6 : 1.2) + (on ? Math.sqrt(r.pop / maxPop) * 11 * sc : 0)).toFixed(1)}" fill="${on ? ramp(st.metric, 0.3 + 0.7 * Math.sqrt(vs[d.rows.indexOf(r)] / vmax)) : "#232833"}" fill-opacity="${on ? .9 : 1}" stroke="var(--bg)" stroke-width="${on ? 1 : 0}"/>`;
        }).join("");
      });
      ro = new ResizeObserver(draw); ro.observe(stage); draw();
    },
    map() {
      const vs = d.rows.map(r => val(r, st.metric, st.age)), max = Math.max(...vs), maxPop = Math.max(...d.rows.map(r => r.pop));
      stage.innerHTML = `<div class="fig"><svg role="img" aria-label="${LABEL[st.metric]} by city"></svg></div>${legend(st.metric, max)}`;
      const svg = $("svg", stage);
      const draw = () => {
        const W = svg.clientWidth, H = svg.clientHeight, pr = project(d.rows, W, H), sc = Math.min(W, H) / 460;
        svg.innerHTML = d.rows.map((r, k) => [r, k]).sort((a, b) => b[0].pop - a[0].pop).map(([r, k]) => {
          const [x, y] = pr(r); return `<circle data-k="${k}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${((2 + Math.sqrt(r.pop / maxPop) * 18) * sc).toFixed(1)}" fill="${ramp(st.metric, Math.sqrt(vs[k] / max))}" stroke="var(--bg)" stroke-width="1"/>`;
        }).join("");
      };
      ro = new ResizeObserver(draw); ro.observe(svg); draw();
    },
    regionbars() {
      const avg = (R, a) => { const rs = d.rows.filter(r => r.region === R); return rs.reduce((x, r) => x + r[st.metric][a], 0) / rs.length; };
      const all = REGIONS.flatMap(R => d.ages.map((_, a) => avg(R, a))), max = Math.max(...all);
      stage.innerHTML = REGIONS.map(R => `<div class="rgroup"><h4>${R}</h4><div class="bars">${d.ages.map((ag, a) => { const v = avg(R, a); return `<div class="brow" data-tip="${esc(`<b>${R}</b>, ages ${esc(ag)}<br>${LABEL[st.metric]}: ${fmt(v, 3)} per city on average`)}"><span class="lab">Ages ${esc(ag)}</span><div class="track"><div class="bar" style="width:${(v / max * 100).toFixed(1)}%;background:${ramp(st.metric, .25 + a * .17)}"></div></div><span class="num">${fmt(v, v < 10 ? 2 : 1)}</span></div>`; }).join("")}</div></div>`).join("") +
        `<p class="small">Average ${UNIT[st.metric]} per city, by region and age group. Age filter does not apply to this view.</p>`;
    },
    topcities() {
      const top = d.rows.map(r => ({ r, v: val(r, st.metric, st.age) })).sort((a, b) => b.v - a.v).slice(0, 15), max = top[0].v;
      stage.innerHTML = `<div class="bars">${top.map(({ r, v }) => `<div class="brow" data-k="${d.rows.indexOf(r)}"><span class="lab">${esc(r.city)} <small>${esc(r.country)}</small></span><div class="track"><div class="bar" style="width:${(v / max * 100).toFixed(1)}%;background:${ramp(st.metric, .55)}"></div></div><span class="num">${fmt(v, 1)}</span></div>`).join("")}</div>
        <p class="small">Top 15 of 854 cities by ${UNIT[st.metric]}, ${st.age === "all" ? "average of age groups" : "ages " + esc(d.ages[st.age])}.</p>`;
    },
    grid() {
      const top = d.rows.map(r => ({ r, v: val(r, st.metric, "all") })).sort((a, b) => b.v - a.v).slice(0, 12), max = Math.max(...top.flatMap(t => t.r[st.metric]));
      stage.innerHTML = `<div class="scroll"><table class="grid"><thead><tr><th>City</th>${d.ages.map(a => `<th style="text-align:right">${esc(a)}</th>`).join("")}</tr></thead><tbody>${top.map(({ r }) => `<tr><td class="c">${esc(r.city)} <span class="small">${esc(r.country)}</span></td>${r[st.metric].map((v, a) => { const t = Math.sqrt(v / max); return `<td data-tip="${esc(`<b>${esc(r.city)}</b>, ages ${esc(d.ages[a])}<br>${LABEL[st.metric]}: ${fmt(v, 2)}`)}" style="background:${ramp(st.metric, t)};color:${t > .7 ? "#000" : "#fff"}">${fmt(v, v < 10 ? 2 : 0)}</td>`; }).join("")}</tr>`).join("")}</tbody></table></div>
        <p class="small">The 12 cities with the most ${UNIT[st.metric]}, split by age group. Brighter cells mean more.</p>`;
    },
  };
  const paint = () => {
    ro?.disconnect(); hide();
    el.querySelectorAll("[data-metric]").forEach(b => b.setAttribute("aria-pressed", b.dataset.metric === st.metric));
    el.querySelectorAll("[data-s]").forEach(b => +b.dataset.s === st.i ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"));
    $(".cap", el).textContent = steps[st.i]?.caption || "";
    sel.disabled = ["regionbars", "grid"].includes(st.view);
    const [pv, nx] = el.querySelectorAll(".pager button"); pv.disabled = st.i === 0; nx.disabled = st.i === steps.length - 1;
    views[st.view]();
  };
  const go = i => { st.i = i; const sp = steps[i]; st.view = sp.view; st.metric = sp.metric || "heat"; paint(); };
  el.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b || !d) return;
    if (b.dataset.s) go(+b.dataset.s);
    else if (b.dataset.m) go(Math.max(0, Math.min(steps.length - 1, st.i + +b.dataset.m)));
    else if (b.dataset.metric) { st.metric = b.dataset.metric; paint(); }
  });
  sel.addEventListener("change", () => { st.age = sel.value === "all" ? "all" : +sel.value; paint(); });
  stage.addEventListener("pointermove", e => {
    const t = e.target.closest("[data-k],[data-tip]"); if (!t) return hide();
    showTip(e, t.dataset.tip || cityTip(d.rows[+t.dataset.k]));
  });
  stage.addEventListener("pointerleave", hide);
  dataP(s.data).then(x => { d = x; sel.innerHTML += d.ages.map((a, i) => `<option value="${i}">Ages ${esc(a)}</option>`).join(""); go(0); }).catch(e => fail(stage, e, s.data));
}

/* open first tab of each project; honour #project links */
projects.forEach(p => { if ((p.sections || []).filter(usable).length) openTab(p.id, 0); });
/* ---------- Views: Home (intro, skills, certification), Data Project, Curriculum Vitae (résumé + certification), Apps, Music ----------
   Everything stays on one page, so the Spotify player keeps playing when you switch. */
{
  const main = $("main"), resumeEl = $("#resume");
  const VIEWS = {
    home: [$(".hero"), $("#homecert")],
    projects: [$(".banner"), $("#projects")],
    cv: [$("#cv")],
    apps: [$("#apps")],
    music: [$("#music")],
  };
  const ALIAS = { resume: "cv", certification: "cv" };   // older links still work
  const all = [...main.children];
  let current = "home", resumeLoaded = false;
  async function loadResume() {
    if (resumeLoaded) return; resumeLoaded = true;
    try {
      const html = await fetch("resume.html", { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); });
      const doc = new DOMParser().parseFromString(html, "text/html");
      doc.querySelectorAll("script").forEach(n => n.remove());
      resumeEl.innerHTML = doc.querySelector("main").innerHTML;
      const R = SITE.resume || {};
      SH.tagList($("#tools-list", resumeEl), R.tools || []);
      SH.tagList($("#core-list", resumeEl), R.core || []);
      $("#rcontact", resumeEl).innerHTML = SH.contactHTML(P);
      if (P.photo) $("#rphoto", resumeEl).src = P.photo;
    } catch (e) { resumeLoaded = false; resumeEl.innerHTML = `<div class="band"><div class="wrap"><div class="msg">Couldn't load the résumé. <a href="${esc(SITE.resume?.pdf || "#")}">Open the PDF</a>.</div></div></div>`; }
  }
  const navLinksAll = [...document.querySelectorAll(".nav nav a")];
  function markNav() {
    if (current === "home") { dispatchEvent(new Event("scroll")); return; }
    navLinksAll.forEach(l => l.setAttribute("aria-current", l.getAttribute("href") === "#" + current));
  }
  async function show(name, push) {
    name = ALIAS[name] || name;
    if (!VIEWS[name]) name = "home";
    if (name === "cv") await loadResume();
    const on = new Set(VIEWS[name]);
    all.forEach(el => {
      const vis = on.has(el);
      el.classList.toggle("offview", !vis);
      if (vis) { el.removeAttribute("inert"); el.removeAttribute("aria-hidden"); } else { el.setAttribute("inert", ""); el.setAttribute("aria-hidden", "true"); }
    });
    current = name;
    const want = name === "home" ? "" : "#" + name;
    if (push && location.hash !== want) history.pushState(null, "", want || location.pathname + location.search);
    markNav();
  }
  SH.view = () => current;
  SH.resumeOpen = () => current !== "home";   // nav highlighting by scroll only applies on Home
  SH.onNav = (id, e) => {
    if (e.target.closest(".totop")) { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); return true; }
    id = ALIAS[id] || id;
    if (VIEWS[id] && id !== "home") { e.preventDefault(); show(id, true).then(() => scrollTo(0, 0)); return true; }
    if (current !== "home") {
      e.preventDefault(); show("home", true);
      const go = () => { const t = id && document.getElementById(id); if (t && id !== "top") t.scrollIntoView({ block: "start" }); else scrollTo(0, 0); };
      requestAnimationFrame(go); setTimeout(go, 250); setTimeout(go, 600);   // again once the layout settles
      return true;
    }
    return false;   // already on Home: normal smooth scroll to the section
  };
  const route = async () => {
    const raw = location.hash.slice(1), name = ALIAS[raw] || raw;
    if (name !== raw && VIEWS[name]) history.replaceState(null, "", "#" + name);
    await show(name || "home", false);
    if (raw === "certification") { const go = () => $("#certification").scrollIntoView({ block: "start" }); setTimeout(go, 300); setTimeout(go, 900); }
  };
  addEventListener("popstate", route);
  route();
}

/* re-land on #section links once charts above have loaded and changed the page height */
const reland = () => { const t = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (t && !["resume", "projects", "apps", "cv", "music", "certification"].includes(t.id) && !t.closest(".proj .panel")) t.scrollIntoView({ behavior: "instant", block: "start" }); };
if (location.hash.length > 1) { addEventListener("load", () => setTimeout(reland, 150)); Promise.resolve(DATA).finally(() => setTimeout(reland, 300)); }
}
