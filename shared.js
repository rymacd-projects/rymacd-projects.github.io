/* Shared by every page: contact details with copy icons, hover descriptions, and outside links in new tabs.
   You normally don't need to edit this file. */
const SH = (() => {
  /* a refresh always starts at the top of the page */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const navType = (performance.getEntriesByType?.("navigation")[0] || {}).type;
  if (navType === "reload") {
    if (location.hash && !["#resume", "#projects", "#apps", "#cv", "#music", "#certification"].includes(location.hash)) history.replaceState(null, "", location.pathname + location.search);
    const top = () => scrollTo(0, 0);
    top(); addEventListener("DOMContentLoaded", top); addEventListener("load", () => setTimeout(top, 0));
  }
  /* header tabs and "Back to top" scroll on this page without changing the web address */
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const id = a.getAttribute("href").slice(1);
    if (SH.onNav && SH.onNav(id, e)) return;
    const t = id ? document.getElementById(id) : null;
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  });
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const COPYICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;
  const CHECKICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  /* contact rows (Email, Phone, Location), each with a copy icon */
  function contactHTML(P) {
    const tel = String(P.phone || "").replace(/[^\d+]/g, "");
    return [
      P.email && ["Email", `<a href="mailto:${esc(P.email)}">${esc(P.email)}</a>`, P.email],
      P.phone && ["Phone", `<a href="tel:${esc(tel)}">${esc(P.phone)}</a>`, P.phone],
      P.location && ["Location", `<span>${esc(P.location)}</span>`, P.location],
    ].filter(Boolean).map(([k, v, raw]) => `<dt>${k}</dt><dd>${v}<button type="button" class="copybtn" data-copy="${esc(raw)}" aria-label="Copy ${k.toLowerCase()}" title="Copy">${COPYICON}</button></dd>`).join("");
  }

  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch {
      const ta = document.createElement("textarea"); ta.value = t; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0";
      document.body.append(ta); ta.select(); let ok = false; try { ok = document.execCommand("copy"); } catch {} ta.remove(); return ok;
    }
  }
  document.addEventListener("click", async e => {
    const b = e.target.closest(".copybtn"); if (!b) return;
    const ok = await copyText(b.dataset.copy);
    b.innerHTML = ok ? CHECKICON : COPYICON; b.classList.toggle("done", ok); b.title = ok ? "Copied" : "Press and hold the text to copy";
    clearTimeout(b._t); b._t = setTimeout(() => { b.innerHTML = COPYICON; b.classList.remove("done"); b.title = "Copy"; }, 1500);
  });

  /* glowing boxes with a short description on hover, focus or tap */
  const tip = document.createElement("div"); tip.className = "skilltip"; tip.setAttribute("role", "tooltip");
  let on = null;
  const show = li => {
    if (!li.dataset.about) return;
    if (!tip.isConnected) document.body.append(tip);
    on?.classList.remove("on"); on = li; li.classList.add("on");
    tip.textContent = li.dataset.about; tip.classList.add("show");
    const r = li.getBoundingClientRect(), w = Math.min(280, innerWidth - 24);
    tip.style.width = w + "px";
    const left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2));
    const above = r.top - tip.offsetHeight - 10 > 60;
    tip.style.left = left + "px"; tip.style.top = (above ? r.top - tip.offsetHeight - 10 : r.bottom + 10) + "px";
  };
  const hide = () => { on?.classList.remove("on"); on = null; tip.classList.remove("show"); };
  addEventListener("scroll", () => on && show(on), { passive: true });
  function tagList(box, items) {
    box.innerHTML = items.map(k => `<li tabindex="0" data-about="${esc(k.about || "")}" aria-label="${esc(k.name + (k.about ? ": " + k.about : ""))}">${esc(k.name)}</li>`).join("");
    box.addEventListener("pointerover", e => { const li = e.target.closest("li"); if (li) show(li); });
    box.addEventListener("pointerleave", hide);
    box.addEventListener("focusin", e => show(e.target));
    box.addEventListener("focusout", hide);
  }

  /* every link that leaves the site opens in a new tab */
  const mark = root => root.querySelectorAll?.('a[href^="http"]').forEach(a => {
    if (a.host !== location.host) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  });
  const startMarking = () => {
    mark(document);
    new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) { if (n.matches?.('a[href^="http"]')) mark(n.parentNode); else mark(n); } }))).observe(document.body, { childList: true, subtree: true });
  };
  if (document.body) startMarking(); else addEventListener("DOMContentLoaded", startMarking);

  return { esc, contactHTML, tagList, onNav: null };
})();
