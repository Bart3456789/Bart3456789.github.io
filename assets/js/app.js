// =====================================================================
//  SITE SETTINGS — change your details here
// =====================================================================
const SITE = {
    name: "Bartosz Jaworski",
    role: "Web developer",
    location: "The Netherlands",
    github: "https://github.com/Bart3456789",
    instagram: "https://www.instagram.com/bart_buzzz/",
    linkedin: "https://www.linkedin.com/in/bartosz-jaworski-2762a3417/",
    // The two CVs visitors can choose from (image = the small preview in the popup)
    cv: [
        { title: "Designed", text: "Full colour with photo. Best on a screen.", file: "docx/Bartosz_CV.pdf", saveAs: "CV_Bartosz_Jaworski.pdf", image: "assets/img/cv/cv-design.webp" },
        { title: "Eco print", text: "White background, no photo. Uses little ink.", file: "docx/Bartosz_CV_eco.pdf", saveAs: "CV_Bartosz_Jaworski_eco.pdf", image: "assets/img/cv/cv-eco.webp" }
    ],
    projectsFile: "data/projects.json",
    skillsFile: "data/skills.json",
    // Contactformulier: berichten komen via FormSubmit (gratis, geen account) in je mailbox.
    // De code hieronder is van FormSubmit en staat voor je e-mailadres.
    // Ander e-mailadres? Zet dat adres hier neer, verstuur een testbericht en klik op de link in de mail.
    formEndpoint: "https://formsubmit.co/ajax/0bd1e6f9aadb8804d287700c8c0197b5"
};

const PAGES = [
    ["index.html", "Home"],
    ["projects.html", "Projects"],
    ["skills.html", "Skills"],
    ["contact.html", "Contact"]
];

// Volgorde voor sorteren: zwaarste projecten eerst.
const LEVELS = ["extreme", "hard", "medium", "easy"];

// Skill-logo's: eerst uit assets/img/skills/, anders van devicon.dev (online).
const DEVICON = "https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/";
const DEVICON_ALIASES = { "c#": "csharp", "c++": "cplusplus", "html": "html5", "css": "css3", "node.js": "nodejs", "node": "nodejs", "vue": "vuejs", "next.js": "nextjs", "three.js": "threejs", "golang": "go" };

const ICONS = {
    mailFill: '<path fill="currentColor" stroke="none" d="M4 4h16a2 2 0 0 1 2 2v.4l-10 6.2L2 6.4V6a2 2 0 0 1 2-2Zm-2 4.75 9.47 5.87a1 1 0 0 0 1.06 0L22 8.75V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.75Z"/>',
    githubFill: '<path fill="currentColor" stroke="none" d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.82-.26.82-.58v-2.03c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3"/>',
    linkedinFill: '<path fill="currentColor" stroke="none" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/>',
    instagramFill: '<rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="4.3" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="17.6" cy="6.4" r="1.4" fill="currentColor" stroke="none"/>',
    play: '<path fill="currentColor" stroke="none" d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    download: '<path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19h14"/>',
    arrowUpRight: '<path d="M7 17 17 7M9 7h8v8"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
};
const icon = (name, size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

// =====================================================================
//  HELPERS
// =====================================================================
const $ = (s, el = document) => el.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const page = document.body.dataset.page;
const cache = {};
async function load(url) {
    if (!cache[url]) cache[url] = fetch(url, { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error(url + " " + r.status); return r.json(); });
    return cache[url];
}
const getProjects = async () => (await load(SITE.projectsFile)).projects || [];
const getSkills = async () => (await load(SITE.skillsFile)).skills || [];
const byLevel = (a, b) => LEVELS.indexOf(a.difficulty) - LEVELS.indexOf(b.difficulty);
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : "";

// YouTube-link -> video-id. Werkt met youtu.be/..., watch?v=..., shorts/..., embed/... en live/...
function youtubeId(url) {
    const m = String(url || "").match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:shorts\/|embed\/|live\/|watch\?(?:[^#]*&)?v=))([\w-]{11})(?![\w-])/);
    if (url && !m) console.warn("projects.json: this is not a YouTube video link:", url);
    return m ? m[1] : "";
}

// Alle talen: eerst in de volgorde van skills.json, daarna nieuwe uit projects.json.
function allTools(projects, skills) {
    const names = skills.map(s => s.name);
    projects.forEach(p => (p.tools || []).forEach(t => { if (!names.includes(t)) names.push(t); }));
    return names;
}
function skillIcon(skill) {
    const key = skill.name.toLowerCase();
    const slug = skill.devicon || DEVICON_ALIASES[key] || key.replace(/[^a-z0-9]/g, "");
    const src = skill.icon || `assets/img/skills/${slug}.svg`;
    const online = `${DEVICON}${slug}/${slug}-original.svg`;
    const initials = esc(skill.name.replace(/[^A-Za-z0-9#+]/g, "").slice(0, 2).toUpperCase());
    return `<img src="${esc(src)}" alt="" width="26" height="26" class="${skill.invert ? "invert" : ""}" loading="lazy"
        onerror="if(!this.dataset.t){this.dataset.t=1;this.src='${online}'}else{this.replaceWith(Object.assign(document.createElement('i'),{textContent:'${initials}'}))}">`;
}

// =====================================================================
//  SHARED: NAVIGATION + FOOTER
// =====================================================================
function renderChrome() {
    // the big emblem behind every page
    document.body.insertAdjacentHTML("afterbegin", `<div class="watermark" aria-hidden="true"><img src="assets/img/logo/emblem-800.webp?v=9" alt=""></div>`);
    // CV buttons: <a data-cv> anywhere on a page opens a popup to choose a version
    const cvButtons = document.querySelectorAll("[data-cv]");
    if (cvButtons.length) {
        document.body.insertAdjacentHTML("beforeend", `<dialog class="cv-pick" aria-labelledby="cv-pick-title">
            <div class="cv-pick-head"><div><span class="kicker">Download CV</span><h2 id="cv-pick-title">Choose a version</h2></div><button type="button" class="cv-pick-close" aria-label="Close">${icon("close", 20)}</button></div>
            <div class="cv-pick-list">${SITE.cv.map(c => `<a class="cv-opt" href="${esc(c.file)}" download="${esc(c.saveAs)}"><img src="${esc(c.image)}" alt="" width="480" height="679" loading="lazy"><span class="cv-opt-text"><b>${esc(c.title)}</b><span>${esc(c.text)}</span><em>${icon("download", 16)}Download PDF</em></span></a>`).join("")}</div>
        </dialog>`);
        const pick = $(".cv-pick");
        cvButtons.forEach(a => {
            a.href = SITE.cv[0].file;
            a.insertAdjacentHTML("afterbegin", icon("download", 17));
            a.setAttribute("aria-haspopup", "dialog");
            a.addEventListener("click", e => { if (!pick.showModal) return; e.preventDefault(); pick.showModal(); });
        });
        pick.addEventListener("click", e => { if (e.target === pick || e.target.closest(".cv-pick-close, .cv-opt")) pick.close(); });
    }
    const nav = $("[data-nav]");
    if (nav) nav.innerHTML = `
    <nav class="nav" aria-label="Main"><div class="wrap">
        <a class="brand" href="index.html" aria-label="${esc(SITE.name)}, home">
            <img src="assets/img/logo/emblem-160.webp?v=9" alt="" width="38" height="38" data-place>
            <span data-b>${esc(SITE.name).replace(/(\S+)$/, "<em>$1</em>")}<small>${esc(SITE.role).replace(/^(\S+)/, "<em>$1</em>")}</small></span>
        </a>
        <ul class="links" data-b>${PAGES.map(([href, name]) => `<li><a href="${href}"${href.replace(".html", "") === page || (page === "project" && href === "projects.html") ? ' aria-current="page"' : ""}>${name}</a></li>`).join("")}</ul>
        <a class="btn btn-sm btn-solid" href="contact.html" data-b>Let's talk</a>
    </div></nav>`;

    const foot = $("[data-foot]");
    if (foot) foot.innerHTML = `
    <div class="foot"><div class="wrap">
        <span data-b>© ${new Date().getFullYear()} ${esc(SITE.name)}</span>
        <nav aria-label="Social" data-b>
            <a href="contact.html">Contact</a>
            <a href="${esc(SITE.linkedin || "https://www.linkedin.com/")}" target="_blank" rel="noopener">LinkedIn</a>
            <a href="${esc(SITE.github)}" target="_blank" rel="noopener">GitHub</a>
            <a href="${esc(SITE.instagram)}" target="_blank" rel="noopener">Instagram</a>
        </nav>
    </div></div>`;
}

// Projectkaart (home + projectenpagina).
const card = p => `
    <a class="card" href="project.html#${esc(p.id)}" data-b data-tools="${esc((p.tools || []).join("|"))}">
        <div class="thumb" data-place><img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy" width="1400" height="720"></div>
        <div class="card-body">
            <span class="card-tools">${esc((p.tools || []).join(" · "))}</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.tagline || "")}</p>
            <div class="card-foot"><span class="badge" data-level="${esc(p.difficulty)}">${esc(cap(p.difficulty))}</span><span class="go">View case →</span></div>
        </div>
    </a>`;

// =====================================================================
//  PAGES
// =====================================================================
async function renderHome() {
    const [projects, skills] = await Promise.all([getProjects(), getSkills()]);
    const featured = projects.filter(p => p.featured).slice(0, 3);
    const n = $("[data-stat-projects]"); if (n) n.textContent = projects.length;
    const t = $("[data-stat-tech]"); if (t) t.textContent = allTools(projects, skills).length;
    const f = $("[data-featured]"); if (f) f.innerHTML = (featured.length ? featured : projects.slice(0, 3)).map(card).join("");
    const a = $("[data-all-count]"); if (a) a.textContent = projects.length;
}

async function renderProjects() {
    const [projects, skills] = await Promise.all([getProjects(), getSkills()]);
    const list = [...projects].sort(byLevel);
    const tools = allTools(projects, skills).filter(t => projects.some(p => (p.tools || []).includes(t)));
    const grid = $("[data-projects]"), bar = $("[data-filters]");
    grid.innerHTML = list.map(card).join("");
    bar.innerHTML = [["All", projects.length], ...tools.map(t => [t, projects.filter(p => p.tools.includes(t)).length])]
        .map(([name, c], i) => `<button type="button" aria-pressed="${i === 0}" data-tool="${i ? esc(name) : ""}">${esc(name)} <small>${c}</small></button>`).join("");
    const apply = tool => {
        bar.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.tool === tool));
        grid.querySelectorAll(".card").forEach(c => c.hidden = !!tool && !c.dataset.tools.split("|").includes(tool));
        const shown = grid.querySelectorAll(".card:not([hidden])").length;
        $("[data-count]").textContent = `${shown} ${shown === 1 ? "project" : "projects"}${tool ? " with " + tool : ""}`;
    };
    bar.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { apply(b.dataset.tool); try { sessionStorage.setItem("filter", b.dataset.tool); } catch (x) {} } });
    let start = ""; try { start = sessionStorage.getItem("filter") || ""; } catch (x) {}
    apply(tools.includes(start) ? start : "");
}

async function renderProject() {
    const projects = [...await getProjects()];
    const box = $("[data-case]");
    const draw = () => {
        const id = decodeURIComponent(location.hash.slice(1)) || projects[0]?.id;
        const i = Math.max(0, projects.findIndex(p => p.id === id));
        const p = projects[i];
        if (!p) { box.innerHTML = `<div class="wrap"><p class="empty">Project not found. <a href="projects.html">Back to all projects</a></p></div>`; return; }
        document.title = `${p.title} - ${SITE.name}`;
        const prev = projects[(i - 1 + projects.length) % projects.length], next = projects[(i + 1) % projects.length];
        const code = p.links?.code, live = p.links?.live;
        const videoId = youtubeId(p.links?.video), video = videoId && `https://www.youtube.com/watch?v=${videoId}`;
        const demo = [live && `<a href="${esc(live)}" target="_blank" rel="noopener">Open ${icon("external", 13)}</a>`, video && `<a href="${video}" target="_blank" rel="noopener">Watch video ${icon("external", 13)}</a>`].filter(Boolean).join("") || "Video coming soon";
        const pad = n => String(n).padStart(2, "0");
        const source = code === "school" ? "Private, school project" : code ? "Public on GitHub" : "Not public yet";
        const sections = [["Overview", (p.description || []).map(d => `<p data-b>${esc(d)}</p>`).join("")]];
        if (p.features?.length) sections.push(["What it does", `<ol class="feat">${p.features.map((f, n) => `<li data-b><i>${pad(n + 1)}</i><span>${esc(f)}</span></li>`).join("")}</ol>`]);
        if (p.gallery?.length) sections.push(["Screens", `<div class="gallery">${p.gallery.map(g => `<figure class="frame" data-place><img src="${esc(g)}" alt="" loading="lazy"></figure>`).join("")}</div>`]);
        const side = (label, text) => text ? `<div class="note" data-b><span>${label}</span><p>${esc(text)}</p></div>` : "";
        const peek = (q, dir) => `<a class="peek ${dir}" href="#${esc(q.id)}" data-b><small>${dir === "prev" ? "Previous" : "Next"}</small><b>${dir === "prev" ? "← " : ""}${esc(q.title)}${dir === "next" ? " →" : ""}</b></a>`;
        box.innerHTML = `
        <div class="wrap case">
            <section class="case-head">
                <a class="back" href="projects.html" data-b>← All projects</a>
                <span class="kicker" data-b>Case study ${pad(i + 1)} / ${pad(projects.length)}</span>
                <h1 class="h1" data-b>${esc(p.title)}</h1>
                ${p.tagline ? `<p class="lead" data-b>${esc(p.tagline)}</p>` : ""}
                <dl class="specs">
                    <div data-b><dt>Difficulty</dt><dd><span class="badge" data-level="${esc(p.difficulty)}">${esc(cap(p.difficulty))}</span></dd></div>
                    <div data-b><dt>Built with</dt><dd>${esc((p.tools || []).join(" / "))}</dd></div>
                    <div data-b><dt>Source code</dt><dd>${source}</dd></div>
                    <div data-b><dt>Demo</dt><dd class="demo">${demo}</dd></div>
                </dl>
            </section>
            <figure class="shot" data-place>
                <div class="shot-in"><img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" width="1400" height="720">${video ? `<button type="button" class="play" data-video="${videoId}" aria-label="Play the video of ${esc(p.title)}"><i>${icon("play", 26)}</i><span>Watch the video</span></button>` : ""}</div>
            </figure>
            <section class="case-body">
                <div class="case-main">
                    ${sections.map(([title, html], n) => `
                    <div class="sec">
                        <h2 data-b><i>${pad(n + 1)}</i>${title}</h2>
                        ${html}
                    </div>`).join("")}
                </div>
                <aside class="case-side">
                    ${side("The challenge", p.challenge)}
                    ${side("What I learned", p.learned)}
                    <div class="case-links" data-b>
                        ${live ? `<a class="btn btn-sm btn-solid" href="${esc(live)}" target="_blank" rel="noopener">Live demo ${icon("external", 14)}</a>` : ""}
                        ${video ? `<a class="btn btn-sm${live ? "" : " btn-solid"}" href="${video}" target="_blank" rel="noopener">${icon("play", 14)} Watch on YouTube</a>` : ""}
                        ${code && code !== "school" ? `<a class="btn btn-sm" href="${esc(code)}" target="_blank" rel="noopener">${icon("github", 14)} View code</a>` : ""}
                        ${code === "school" ? `<p class="locked">${icon("lock", 15)} The code belongs to my school and is private.</p>` : ""}
                        ${!live && !video && !code ? `<p class="locked">No public links yet.</p>` : ""}
                    </div>
                </aside>
            </section>
            <nav class="pager" aria-label="More projects">${peek(prev, "prev")}${peek(next, "next")}
            </nav>
        </div>`;
    };
    draw();
    // afspeelknop: pas na de klik wordt de YouTube-speler geladen
    box.addEventListener("click", e => {
        const b = e.target.closest("[data-video]");
        if (!b) return;
        const player = document.createElement("iframe");
        player.src = `https://www.youtube-nocookie.com/embed/${b.dataset.video}?autoplay=1&rel=0`;
        player.title = b.getAttribute("aria-label").replace("Play the video", "Video");
        player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        player.allowFullscreen = true;
        player.referrerPolicy = "strict-origin-when-cross-origin";
        b.closest(".shot").classList.add("playing");
        b.parentElement.replaceChildren(player);
        player.focus();
    });
    addEventListener("hashchange", () => {
        document.body.classList.add("leaving");
        setTimeout(() => {
            draw(); scrollTo({ top: 0, behavior: "instant" }); document.body.classList.remove("leaving");
            window.Crew && Crew.rebuild(box);
        }, 220);
    });
}

async function renderSkills() {
    const [projects, skills] = await Promise.all([getProjects(), getSkills()]);
    const list = allTools(projects, skills).map(name => skills.find(s => s.name === name) || { name, text: "" });
    $("[data-skills]").innerHTML = list.map(s => {
        const used = projects.filter(p => (p.tools || []).includes(s.name));
        return `<article class="skill" data-b>
            <div class="skill-top"><span class="skill-icon">${skillIcon(s)}</span><div><h3>${esc(s.name)}</h3><small>${used.length} ${used.length === 1 ? "project" : "projects"}</small></div></div>
            <p>${esc(s.text || "")}</p>
            ${used.length ? `<div class="chips">${used.map(p => `<a class="chip" href="project.html#${esc(p.id)}">${esc(p.title)}</a>`).join("")}</div>` : ""}
        </article>`;
    }).join("");
    $("[data-skill-count]").textContent = list.length;
}

function renderContact() {
    const rows = [
        ["linkedinFill", "LinkedIn", SITE.linkedin || "https://www.linkedin.com/", SITE.name],
        ["githubFill", "GitHub", SITE.github, SITE.github.replace(/^https?:\/\//, "")],
        ["instagramFill", "Instagram", SITE.instagram, "@" + SITE.instagram.replace(/\/$/, "").split("/").pop()]
    ];
    $("[data-contact-list]").innerHTML = rows.map(([ic, name, href, text]) => `
        <li class="c-item" data-b>
            <span class="c-icon">${icon(ic, 22)}</span>
            <div><span>${name}</span><a href="${esc(href)}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${esc(text)}</a></div>
            <span class="ext">${icon("arrowUpRight", 18)}</span>
        </li>`).join("");

    const form = $("[data-contact-form]"), status = $("[data-form-status]"), button = $("[data-submit]");
    const counter = $("[data-counter]"), sent = $("[data-form-sent]");
    const show = (kind, msg) => { status.dataset.kind = kind; status.innerHTML = msg; };
    const values = () => ({ name: form.name.value.trim(), email: form.email.value.trim(), message: form.message.value.trim() });
    const count = () => { counter.textContent = `${form.message.value.length} / ${form.message.maxLength}`; };
    // Spaces only is not a message.
    const check = () => {
        const v = values();
        form.name.setCustomValidity(v.name ? "" : "empty");
        form.message.setCustomValidity(v.message.length >= 10 ? "" : "short");
        form.querySelectorAll(".field input, .field textarea").forEach(f => f.setAttribute("aria-invalid", form.classList.contains("validated") && !f.validity.valid));
        return form.checkValidity();
    };
    form.addEventListener("input", () => { count(); check(); if (status.dataset.kind === "bad") show("", ""); });
    count();

    form.addEventListener("submit", async e => {
        e.preventDefault();
        if (button.disabled) return;
        form.classList.add("validated");
        if (!check()) { show("bad", "Please check the highlighted fields."); form.querySelector(".field :invalid")?.focus(); return; }
        if (form._gotcha.value) return;   // filled in by a spam bot
        const v = values(), label = button.textContent;
        button.disabled = true; button.textContent = "Sending..."; show("", "");
        // FormSubmit can be slow, so wait up to 2 minutes and tell the visitor it is still busy.
        const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 120000);
        const slow = setTimeout(() => show("info", "Still sending. This can take up to two minutes, please keep this page open."), 6000);
        try {
            const r = await fetch(SITE.formEndpoint, {
                method: "POST", signal: stop.signal,
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify({ ...v, _replyto: v.email, _subject: `Portfolio message from ${v.name}`, _template: "table" })
            });
            const answer = await r.json().catch(() => ({}));
            // FormSubmit can answer 200 with success "false", so check both.
            if (!r.ok || String(answer.success) === "false") throw new Error(answer.message || r.status);
            $("[data-sent-text]").textContent = `Thanks ${v.name}, your message is in my inbox. I will reply to ${v.email}, usually within one or two days.`;
            form.reset(); form.classList.remove("validated"); count();
            form.hidden = true; sent.hidden = false; sent.focus();
        } catch (x) {
            console.error("Contact form:", x);
            const problem = x.name === "AbortError" ? "This took too long, so I can't tell if your message arrived." : "Sending did not work.";
            show("bad", `${problem} Your message is still here: try again, or <a href="${esc(SITE.linkedin)}" target="_blank" rel="noopener">message me on LinkedIn</a>.`);
        } finally { clearTimeout(timer); clearTimeout(slow); button.disabled = false; button.textContent = label; }
    });
    $("[data-send-another]").addEventListener("click", () => { sent.hidden = true; form.hidden = false; form.name.focus(); });
}

// =====================================================================
//  START
// =====================================================================
(async () => {
    renderChrome();
    try {
        if (page === "index") await renderHome();
        else if (page === "projects") await renderProjects();
        else if (page === "project") await renderProject();
        else if (page === "skills") await renderSkills();
        else if (page === "contact") renderContact();
    } catch (e) {
        console.error(e);
        const m = $("main"); if (m) m.insertAdjacentHTML("beforeend", `<div class="wrap"><p class="empty">The content could not be loaded. Open the site through a web server (for example GitHub Pages), not as a file.</p></div>`);
    }
    window.Crew && Crew.go();
})();
