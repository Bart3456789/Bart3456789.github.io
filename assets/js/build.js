// =====================================================================
//  THE BUILD CREW
//  Three cursors fly in from the left, draw a box over every part that has
//  data-b, drag every image with data-place into its spot (with pink centre
//  guides), type the text, then fly out to the left.
//  Each page is built once per visit (sessionStorage); after that it just shows.
//  app.js calls Crew.go() when the page content is on the page.
// =====================================================================
(() => {
const KEY = "built:" + (location.pathname.split("/").pop() || "index.html");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;
const crew = [["Layout", "#9B111E"], ["Type", "#DC143C"], ["Style", "#F2A0A9"]];
const GUIDE = "#F2A0A9";

let cv, ctx, W, H, dock, label, els = [], total = 0, done = 0, running = false, queue = [];
const queued = new Set(), guides = [];
const dpr = Math.min(devicePixelRatio || 1, 2);
const cur = crew.map(([name, col], i) => ({ name, col, x: -70, y: 200 + i * 120, job: null, parked: true }));

function setup() {
    cv = document.createElement("canvas"); cv.id = "crew"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv); ctx = cv.getContext("2d");
    const rs = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    rs(); addEventListener("resize", rs);
    cur.forEach((p, i) => p.y = H * (.25 + i * .2));

    dock = document.createElement("div"); dock.className = "dock";
    dock.innerHTML = `<span class="dots">${crew.map(c => `<i style="background:${c[1]}"></i>`).join("")}</span><span data-l></span><button type="button">Rebuild</button>`;
    document.body.appendChild(dock);
    label = dock.querySelector("[data-l]");
    dock.querySelector("button").addEventListener("click", rebuild);
}

/* ---------- parts and their text ---------- */
const isPart = e => e.hasAttribute("data-b") || e.hasAttribute("data-place");
const parentPart = e => { let a = e.parentElement; while (a && !isPart(a)) a = a.parentElement; return a; };
const textOf = e => {
    if (!e._t) {
        const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, { acceptNode: n => n.data.trim() && ownerPart(n.parentElement) === e ? 1 : 3 });
        e._t = []; let n; while ((n = w.nextNode())) e._t.push([n, n.data]);
    }
    return e._t;
};
const ownerPart = el => { while (el && !isPart(el)) el = el.parentElement; return el; };
const fullText = e => e._t && e._t.forEach(p => p[0].data = p[1]);

function count() {
    label.textContent = done >= total ? "Built ✓" : `Building ${Math.round(done / total * 100)}%`;
    dock.classList.toggle("done", done >= total);
    if (done >= total && total) { try { sessionStorage.setItem(KEY, "1"); } catch (e) {} root.classList.remove("building"); }
}
const show = e => { if (e.classList.contains("built")) return; e.classList.add("built"); done++; count(); };
function finish(e) { const a = parentPart(e); if (a && !a.classList.contains("built")) finish(a); if (e._job) e._job.cancel = true; fullText(e); show(e); }

/* only parts that are on screen wait in line */
const io = new IntersectionObserver(es => {
    for (const x of es) {
        const e = x.target; if (e.classList.contains("built")) continue;
        if (x.isIntersecting) { if (!queued.has(e)) { queued.add(e); queue.push(e); } }
        else if (queued.has(e) && !e._job) { queued.delete(e); const i = queue.indexOf(e); if (i >= 0) queue.splice(i, 1); }
    }
    queue.sort((a, b) => els.indexOf(a) - els.indexOf(b));
}, { threshold: 0, rootMargin: "-4% 0px -4% 0px" });

function collect() {
    els = [...document.querySelectorAll("[data-b],[data-place]")];
    els.forEach(e => { e._t = null; textOf(e); });
    total = els.length; done = els.filter(e => e.classList.contains("built")).length;
}

function go() {
    if (!cv) setup();
    collect();
    if (still || !root.classList.contains("building")) { els.forEach(e => e.classList.add("built")); done = total; count(); return; }
    queue = []; queued.clear();
    els.forEach(e => { io.unobserve(e); if (!e.classList.contains("built")) io.observe(e); });
    count();
    if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
}

function rebuild(scope) {
    if (scope && !(scope instanceof Element)) scope = null;   // a click event, from the Rebuild button
    for (const p of cur) { if (p.job) { p.job.cancel = true; if (p.job.c) p.job.c.remove(); } p.job = null; p.tgt = null; p.x = -70; p.parked = true; }
    guides.length = 0;
    root.classList.add("building");
    els.forEach(e => { if (scope && !scope.contains(e)) return; e._job = null; fullText(e); e.classList.remove("built"); e.style.transform = ""; e.style.transition = ""; e.style.boxShadow = ""; });
    scrollTo({ top: 0, behavior: "instant" });
    go();
}

/* ---------- movement ---------- */
function fly(p, tgt, dur) { p.f = [p.x, p.y]; p.tgt = tgt; p.t = 0; const [x, y] = tgt(); p.d = dur || Math.min(650, Math.max(220, Math.hypot(x - p.x, y - p.y) * .75)); p.arc = (Math.random() - .5) * .35; }
function step(p, dt) {
    if (!p.tgt) return true;
    p.t += dt; const k = Math.min(1, p.t / p.d), e = k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2, [tx, ty] = p.tgt(), dx = tx - p.f[0], dy = ty - p.f[1], o = Math.sin(k * Math.PI) * p.arc;
    p.x = p.f[0] + dx * e - dy * o; p.y = p.f[1] + dy * e + dx * o;
    if (k >= 1) { p.tgt = null; return true; } return false;
}
const caretEl = () => { const c = document.createElement("span"); c.className = "caret"; c.setAttribute("aria-hidden", "true"); return c; };
const caretAt = c => { const r = c.getBoundingClientRect(); return r.width || r.height ? [r.right + 1, r.bottom - 3] : null; };

function nextJob() {
    for (let i = 0; i < queue.length; i++) { const e = queue[i], a = parentPart(e); if (!a || a.classList.contains("built")) { queue.splice(i, 1); return e; } }
    return null;
}
const slot = j => { const r = j.e.getBoundingClientRect(), ox = j.ox || 0, oy = j.oy || 0, sc = j.sc || 1, w = r.width / sc, h = r.height / sc, cx = r.left + r.width / 2 - ox, cy = r.top + r.height / 2 - oy; return { left: cx - w / 2, top: cy - h / 2, width: w, height: h, cx, cy, right: cx + w / 2, bottom: cy + h / 2 }; };
function start(p, e) {
    const j = { e, ph: "fly", k: 0, cancel: false, place: e.hasAttribute("data-place") }; e._job = j; p.job = j; p.parked = false;
    if (j.place) {
        const s = slot(j); j.dx = (s.cx > W / 2 ? -1 : 1) * Math.min(180, W * .16); j.dy = s.cy < H / 2 ? 90 : -90;
        fly(p, () => { const s = slot(j); return [s.cx + j.dx + 18, s.cy + j.dy + 12]; });
    } else fly(p, () => { const r = e.getBoundingClientRect(); return [r.left, r.top]; });
}
const setOff = (e, x, y, sc) => { e.style.transform = `translate(${x}px,${y}px) scale(${sc})`; };
function end(p, j) {
    if (j.c) j.c.remove(); fullText(j.e); j.e._job = null;
    if (j.place) { j.e.style.transform = ""; j.e.style.transition = ""; j.e.style.boxShadow = ""; }
    p.job = null;
}

/* ---------- drawing ---------- */
const onCol = c => c === "#F2A0A9" ? "#141414" : "#F4F1EC";   // dark text on blush
function pill(x, y, w, h, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, 4) : ctx.rect(x, y, w, h); ctx.fill(); }
function sbox(x, y, w, h, a, col, txt) {
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1.25;
    ctx.strokeRect(Math.round(x) + .5, Math.round(y) + .5, Math.round(w), Math.round(h));
    ctx.fillStyle = "#fff"; for (const [hx, hy] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) { ctx.fillRect(hx - 2.5, hy - 2.5, 6, 6); ctx.strokeRect(hx - 2.5, hy - 2.5, 6, 6); }
    if (txt && w > 50) { ctx.font = "600 10.5px Inter,sans-serif"; const tw = ctx.measureText(txt).width + 12, lx = x + w / 2 - tw / 2, ly = y + h + 7; pill(lx, ly, tw, 16, col); ctx.fillStyle = onCol(col); ctx.fillText(txt, lx + 6, ly + 11.5); }
    ctx.restore();
}
function drawGuides(s, a, lab) {
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = GUIDE; ctx.lineWidth = 1;
    const ext = 44, cx = Math.round(s.cx) + .5, cy = Math.round(s.cy) + .5;
    ctx.beginPath(); ctx.moveTo(cx, s.top - ext); ctx.lineTo(cx, s.bottom + ext); ctx.moveTo(s.left - ext, cy); ctx.lineTo(s.right + ext, cy); ctx.stroke();
    const xm = (x, y) => { ctx.beginPath(); ctx.moveTo(x - 3, y - 3); ctx.lineTo(x + 3, y + 3); ctx.moveTo(x + 3, y - 3); ctx.lineTo(x - 3, y + 3); ctx.stroke(); };
    ctx.lineWidth = 1.4; [[s.cx, s.top - ext], [s.cx, s.bottom + ext], [s.left - ext, s.cy], [s.right + ext, s.cy]].forEach(([x, y]) => xm(x, y));
    if (lab) { ctx.font = "600 10.5px Inter,sans-serif"; const t = "Centered", tw = ctx.measureText(t).width + 12; pill(s.cx - tw / 2, s.top - ext - 22, tw, 16, GUIDE); ctx.fillStyle = onCol(GUIDE); ctx.fillText(t, s.cx - tw / 2 + 6, s.top - ext - 10.5); }
    ctx.restore();
}
function drawCursor(p) {
    if (p.x < -30) return;
    ctx.save(); ctx.translate(Math.round(p.x), Math.round(p.y));
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 17); ctx.lineTo(4.6, 12.8); ctx.lineTo(7.8, 19.6); ctx.lineTo(10.6, 18.4); ctx.lineTo(7.5, 11.7); ctx.lineTo(13.4, 11.7); ctx.closePath();
    ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; ctx.fillStyle = p.col; ctx.fill();
    ctx.shadowColor = "transparent"; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.4; ctx.lineJoin = "round"; ctx.stroke();
    ctx.font = "600 11px Inter,sans-serif"; const tw = ctx.measureText(p.name).width + 14;
    pill(12, 19, tw, 19, p.col); ctx.fillStyle = onCol(p.col); ctx.fillText(p.name, 19, 32);
    ctx.restore();
}

/* ---------- the loop ---------- */
let last = 0;
function frame(now) {
    const dt = Math.min(50, now - last); last = now;
    const sp = 1 + Math.min(2.4, queue.length / 4), jdt = dt * sp;   // faster when a lot is waiting
    let busy = false;

    for (const p of cur) {
        let j = p.job;
        if (j && j.cancel) { if (j.c) j.c.remove(); p.job = j = null; }
        if (!j) { const e = nextJob(); if (e) { start(p, e); j = p.job; } }
        if (!j) {   // nothing to build: leave to the left
            if (!p.parked && !p.leaving) { p.leaving = true; const y = p.y; fly(p, () => [-70, y], 500); }
            if (p.leaving && step(p, dt)) { p.leaving = false; p.parked = true; }
            if (!p.parked) busy = true;
            continue;
        }
        busy = true; p.leaving = false;
        const r = j.e.getBoundingClientRect();
        if ((r.bottom < -40 || r.top > H + 40) && j.ph == "fly") { j.e._job = null; queued.delete(j.e); p.job = null; p.tgt = null; continue; }

        if (j.ph == "fly" && j.place) {
            if (step(p, jdt)) {
                j.parts = textOf(j.e); j.parts.forEach(q => q[0].data = "");
                j.e.style.transition = "none"; j.ox = j.dx; j.oy = j.dy; j.sc = .9; setOff(j.e, j.ox, j.oy, j.sc);
                j.e.style.boxShadow = "0 40px 90px -20px rgba(0,0,0,.8)"; show(j.e); j.ph = "carry"; j.k = 0; j.d = 1000;
            }
        } else if (j.ph == "carry") {
            j.k = Math.min(1, j.k + jdt / j.d); const k = j.k, e = k < .75 ? 1 - (1 - k / .75) ** 3 : 1;
            const back = k < .75 ? 0 : Math.sin((k - .75) / .25 * Math.PI) * -.05;
            j.ox = j.dx * (1 - e) + j.dx * back; j.oy = j.dy * (1 - e) + j.dy * back; j.sc = .9 + .1 * Math.min(1, k / .75); setOff(j.e, j.ox, j.oy, j.sc);
            const s = slot(j); p.x = s.cx + j.ox + 18; p.y = s.cy + j.oy + 12;
            if (k >= 1) { j.ox = j.oy = 0; j.sc = 1; j.e.style.transform = ""; j.e.style.boxShadow = ""; j.ph = "snap"; j.k = 0; const el = j.e; requestAnimationFrame(() => el.style.transition = ""); }
        } else if (j.ph == "snap") {
            const s = slot(j); p.x = s.cx + 18; p.y = s.cy + 12; j.k += jdt;
            if (j.k > 400) { guides.push({ j, a: 1 }); j.ph = "hold"; j.k = 0; }
        } else if (j.ph == "fly") {
            if (step(p, jdt)) { j.ph = "drag"; j.k = 0; j.d = Math.min(650, Math.max(280, 220 + Math.sqrt(r.width * r.height) * .8)); }
        } else if (j.ph == "drag") {
            j.k = Math.min(1, j.k + jdt / j.d); const e = 1 - (1 - j.k) ** 3; p.x = r.left + r.width * e; p.y = r.top + r.height * e;
            if (j.k >= 1) { j.parts = textOf(j.e); j.parts.forEach(q => q[0].data = ""); show(j.e); j.ph = "hold"; j.k = 0; }
        } else if (j.ph == "hold") {
            if (!j.place) { p.x = r.right; p.y = r.bottom; }
            j.k += jdt;
            if (j.k > 110) {
                if (!j.parts.length) { end(p, j); continue; }
                const n = j.parts[0][0]; j.c = caretEl(); n.parentNode.insertBefore(j.c, n);
                j.total = j.parts.reduce((a, q) => a + q[1].length, 0); j.ph = "aim";
                fly(p, () => caretAt(j.c) || [r.left, r.top], 220);
            }
        } else if (j.ph == "aim") {
            if (step(p, jdt)) { j.ph = "type"; j.k = 0; j.d = Math.min(900, Math.max(180, j.total * 9)); }
        } else if (j.ph == "type") {
            j.k = Math.min(1, j.k + jdt / j.d); let left = Math.round(j.k * j.total), at = null;
            for (const [n, txt] of j.parts) { const k = Math.min(left, txt.length); if (n.data.length !== k) n.data = txt.slice(0, k); left -= k; if (k > 0) at = n; }
            if (at && at.parentNode && j.c.previousSibling !== at) at.parentNode.insertBefore(j.c, at.nextSibling);
            const c = caretAt(j.c); if (c) { p.x = c[0]; p.y = c[1]; }
            if (j.k >= 1) { j.ph = "rest"; j.k = 0; }
        } else if (j.ph == "rest") { j.k += jdt; if (j.k > 100) end(p, j); }
    }

    ctx.clearRect(0, 0, W, H);
    for (const p of cur) {
        const j = p.job; if (!j || j.ph == "fly") continue; const r = j.e.getBoundingClientRect();
        if (j.ph == "carry") { sbox(r.left, r.top, r.width, r.height, 1, p.col, `${Math.round(r.width)} × ${Math.round(r.height)}`); continue; }
        if (j.ph == "drag") { const w = p.x - r.left, h = p.y - r.top; sbox(r.left, r.top, w, h, 1, p.col, `${Math.round(w)} × ${Math.round(h)}`); }
        else if (j.ph != "snap") sbox(r.left, r.top, r.width, r.height, .35, p.col, "");
    }
    for (const p of cur) { const j = p.job; if (j && (j.ph == "carry" || j.ph == "snap")) { if (j.ph == "snap" || Math.hypot(j.ox, j.oy) < 20) drawGuides(slot(j), 1, j.ph == "snap"); } }
    for (let i = guides.length - 1; i >= 0; i--) { const g = guides[i]; g.a -= dt / 400; if (g.a <= 0) { guides.splice(i, 1); continue; } drawGuides(slot(g.j), g.a, false); }
    cur.forEach(drawCursor);

    /* stop the loop when everything is built and the crew has left */
    if (busy || guides.length || queue.length || done < total) requestAnimationFrame(frame); else running = false;
}
addEventListener("scroll", () => { if (!running && done < total && root.classList.contains("building")) { running = true; last = performance.now(); requestAnimationFrame(frame); } }, { passive: true });

/* ---------- smooth page changes ---------- */
document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank" || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
    if (url.pathname === location.pathname) return;   // same page (hash links): let the page handle it
    e.preventDefault();
    document.body.classList.add("leaving");
    setTimeout(() => { location.href = a.href; }, 240);
});
addEventListener("pageshow", e => { if (e.persisted) document.body.classList.remove("leaving"); });

window.Crew = { go, rebuild };
})();
