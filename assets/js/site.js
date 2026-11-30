/* Builds the pages from projects.js. You shouldn't need to edit this. */

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const visibleLinks = list => (list || []).filter(l => l.url);

/* ---------- Media helpers ----------
   Any path ending in .mp4, .webm or .mov becomes a silent, looping,
   autoplaying <video>. Anything else stays an <img>. */
const isVideoFile = (src = "") => /\.(mp4|webm|mov)(\?.*)?$/i.test(src);

/* Turns a width from projects.js into CSS: 400 -> "400px"; "60%" and "30rem" pass through. */
const cssSize = v =>
  typeof v === "number" && v > 0 ? `${v}px`
  : /^\d+(\.\d+)?(px|%|rem|em|vw)$/.test(String(v || "").trim()) ? String(v).trim()
  : "";

const mediaTag = (src, alt = "", fallback = "") => {
  if (isVideoFile(src)) {
    const label = alt ? `role="img" aria-label="${esc(alt)}"` : `aria-hidden="true"`;
    return `<video src="${esc(src)}" autoplay loop muted playsinline preload="metadata" ${label}></video>`;
  }
  const fb = fallback ? ` data-fallback="${esc(fallback)}"` : "";
  return `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"${fb}>`;
};

/* ---------- Placeholder covers ----------
   If a cover file doesn't exist yet, show the placeholder that
   PLACEHOLDER_COVERS (in projects.js) assigns to that project.
   As soon as the real file is in assets/img/, it shows instead. */
const coverFallback = p =>
  (typeof PLACEHOLDER_COVERS !== "undefined" && (PLACEHOLDER_COVERS[p.id] || PLACEHOLDER_COVERS.default)) || "";

document.addEventListener(
  "error",
  e => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.dataset.fallback) return;
    const fb = img.dataset.fallback;
    delete img.dataset.fallback; // only try once, so a missing placeholder can't loop
    img.src = fb;
  },
  true
);

/* For visitors who ask their system for reduced motion: stop autoplay
   and give them play controls instead. */
function respectReducedMotion() {
  if (!window.matchMedia || !matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll("video[autoplay]").forEach(v => {
    v.removeAttribute("autoplay");
    v.pause();
    if (!v.closest("a")) v.controls = true; // no controls inside links, where a click opens the project
  });
}

function renderShared() {
  document.querySelectorAll("[data-name]").forEach(el => (el.textContent = SITE.name));
  document.querySelectorAll("[data-cv]").forEach(el => (el.href = SITE.cv));
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const contact = document.querySelector("[data-contact]");
  if (contact) {
    contact.innerHTML =
      `<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>` +
      visibleLinks(SITE.links).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("");
  }
}

/* ---------- Home page ---------- */
function renderHome() {
  document.title = `${SITE.name}: Portfolio`;
  document.querySelector("[data-statement]").textContent = SITE.statement;
  document.querySelector("[data-intro]").textContent = SITE.intro;

  // Filters, built from the categories you used
  const cats = ["All", ...new Set(PROJECTS.flatMap(p => p.categories))];
  const filters = document.querySelector("[data-filters]");
  filters.innerHTML = cats
    .map((c, i) => `<button type="button" aria-pressed="${i === 0}" data-cat="${esc(c)}">${esc(c)}</button>`)
    .join("");

  const grid = document.querySelector("[data-grid]");
  grid.innerHTML = PROJECTS.map(
    p => `
    <li class="work" data-cats="${esc(p.categories.join("|"))}">
      <a href="project.html?id=${encodeURIComponent(p.id)}">
        <div class="work-img">${mediaTag(p.cover, "", coverFallback(p))}</div>
        <p class="work-question">${esc(p.question)}</p>
        <p class="work-meta"><span class="work-title">${esc(p.title)}</span><span>${esc(p.year)}</span></p>
        <p class="work-tags">${p.categories.map(esc).join(", ")}</p>
      </a>
    </li>`
  ).join("");

  filters.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    filters.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === btn));
    const cat = btn.dataset.cat;
    grid.querySelectorAll(".work").forEach(li => {
      li.hidden = cat !== "All" && !li.dataset.cats.split("|").includes(cat);
    });
  });

  // About
  document.querySelector("[data-photo]").src = SITE.photo;
  document.querySelector("[data-photo]").alt = `Portrait of ${SITE.name}`;
  document.querySelector("[data-about]").innerHTML = SITE.about.map(p => `<p>${esc(p)}</p>`).join("");
  document.querySelector("[data-interests]").innerHTML = SITE.interests.map(i => `<li>${esc(i)}</li>`).join("");
  document.querySelector("[data-skills]").innerHTML = Object.entries(SITE.skills)
    .map(([group, items]) => `<div><h4>${esc(group)}</h4><p>${items.map(esc).join(", ")}</p></div>`)
    .join("");

  renderMap();
}

/* ---------- Project map (home page) ----------
   Reads MAP from projects.js. Each position is [x, y] on a 0–10 scale.
   A project's optional "logo" is used for its circle; otherwise its cover.
   Projects without a position are left off the map. */
function renderMap() {
  const el = document.querySelector("[data-map]");
  if (!el || typeof MAP === "undefined") return;

  const clamp = n => Math.min(10, Math.max(0, Number(n) || 0));
  const note = document.querySelector("[data-map-note]");
  if (note) note.textContent = MAP.note || "";

  const items = PROJECTS.filter(p => MAP.positions[p.id])
    .map(p => {
      const [x, y] = MAP.positions[p.id].map(clamp);
      return `<a class="map-item" href="project.html?id=${encodeURIComponent(p.id)}"
          style="left:${x * 10}%; bottom:${y * 10}%" aria-label="${esc(p.title)}">
        <span class="map-thumb">${p.logo ? mediaTag(p.logo, "", p.cover) : mediaTag(p.cover, "", coverFallback(p))}</span>
        <span class="map-label" aria-hidden="true">${esc(p.title)}</span>
      </a>`;
    })
    .join("");

  const [xLow, xHigh] = MAP.axes.x;
  const [yLow, yHigh] = MAP.axes.y;
  el.innerHTML = `
    <div class="map-frame">
      <p class="map-axis map-axis--x-low">${esc(xLow)}</p>
      <p class="map-axis map-axis--x-high">${esc(xHigh)}</p>
      <p class="map-axis map-axis--y-low">${esc(yLow)}</p>
      <p class="map-axis map-axis--y-high">${esc(yHigh)}</p>
      <div class="map-plot">${items}</div>
    </div>`;
}

/* ---------- Slideshow ----------
   Optional block in any section of projects.js:
     slideshow: {
       seconds: 3,                       // time per image (optional, default 3)
       width: 480,                       // max width: pixels, or a string like "60%" (optional, default 480)
       images: [ { src: "...", caption: "..." }, ... ]
     }
   Flips automatically, pauses while hovered or focused, and has
   dots to jump to an image. */
function slideshowTag(show) {
  const imgs = (show.images || []).filter(i => i && i.src);
  if (!imgs.length) return "";
  const ms = Math.max(1, Number(show.seconds) || 3) * 1000;
  const width = cssSize(show.width) ? ` style="--slideshow-width: ${cssSize(show.width)}"` : "";
  const slides = imgs
    .map((img, i) => `<div class="slide${i === 0 ? " is-active" : ""}" data-caption="${esc(img.caption || "")}"
        ${i === 0 ? "" : 'aria-hidden="true"'}>${mediaTag(img.src, img.caption || "")}</div>`)
    .join("");
  const chevron = d => `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const controls = imgs.length > 1
    ? `<div class="slide-controls">
        <button type="button" class="slide-arrow" data-step="-1" aria-label="Previous image">${chevron("M15 5l-7 7 7 7")}</button>
        <div class="slide-dots">${imgs
          .map((_, i) => `<button type="button" aria-label="Show image ${i + 1} of ${imgs.length}"
              aria-pressed="${i === 0}" data-slide="${i}"></button>`)
          .join("")}</div>
        <button type="button" class="slide-arrow" data-step="1" aria-label="Next image">${chevron("M9 5l7 7-7 7")}</button>
      </div>`
    : "";
  return `<div class="slideshow"${width} data-interval="${ms}" role="group" aria-roledescription="slideshow">
      <div class="slides">${slides}</div>
      ${controls}
      <p class="slide-caption" aria-live="polite">${esc(imgs[0].caption || "")}</p>
    </div>`;
}

function initSlideshows() {
  const reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".slideshow").forEach(show => {
    const slides = [...show.querySelectorAll(".slide")];
    const dots = [...show.querySelectorAll(".slide-dots button")];
    const caption = show.querySelector(".slide-caption");
    if (slides.length < 2) return;

    let current = 0;
    let timer = null;

    // Going forward swipes left: the next slide enters from the right and the
    // current one exits left. The back arrow swipes the other way.
    const go = (n, dir = 1) => {
      n = (n + slides.length) % slides.length;
      if (n === current) return;
      const prev = slides[current];
      const next = slides[n];

      // Park the incoming slide on the side it enters from, without animating it there
      next.classList.remove("is-prev", "is-next");
      next.classList.add("no-anim");
      if (dir < 0) next.classList.add("is-prev");
      void next.offsetWidth; // apply that position before the swipe starts
      next.classList.remove("no-anim", "is-prev");

      slides.forEach(s => { if (s !== prev && s !== next) s.classList.remove("is-prev", "is-next"); });
      prev.classList.remove("is-active");
      prev.classList.add(dir < 0 ? "is-next" : "is-prev");
      next.classList.add("is-active");

      slides.forEach(s => (s === next ? s.removeAttribute("aria-hidden") : s.setAttribute("aria-hidden", "true")));
      current = n;
      dots.forEach((d, i) => d.setAttribute("aria-pressed", i === current));
      caption.textContent = next.dataset.caption;
    };

    const start = () => {
      if (reduced || timer) return;
      timer = setInterval(() => go(current + 1), Number(show.dataset.interval));
    };
    const stop = () => { clearInterval(timer); timer = null; };

    dots.forEach((d, i) => d.addEventListener("click", () => { go(i); stop(); start(); }));
    show.querySelectorAll(".slide-arrow").forEach(btn =>
      btn.addEventListener("click", () => {
        const step = Number(btn.dataset.step);
        go(current + step, step);
        stop(); start();
      })
    );
    show.addEventListener("mouseenter", stop);
    show.addEventListener("mouseleave", start);
    show.addEventListener("focusin", stop);
    show.addEventListener("focusout", start);
    start();
  });
}

/* Picture beside the project title.
   showCover: true    -> the cover
   showCover: "logo"  -> the logo (falls back to the cover if there's no logo) */
function headCover(p) {
  if (!p.showCover) return "";
  if (p.showCover === "logo" && p.logo) {
    return `<figure class="case-head-cover case-head-cover--logo">${mediaTag(p.logo, "", p.cover)}</figure>`;
  }
  return `<figure class="case-head-cover">${mediaTag(p.cover, "", coverFallback(p))}</figure>`;
}

/* ---------- Project page ---------- */
function renderProject() {
  const id = new URLSearchParams(location.search).get("id");
  const index = PROJECTS.findIndex(p => p.id === id);
  const main = document.querySelector("[data-project]");

  if (index === -1) {
    main.innerHTML = `<div class="not-found"><h1>Project not found</h1>
      <p>The link may be out of date. <a href="index.html#work">See all projects</a>.</p></div>`;
    return;
  }

  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  document.title = `${p.title} | ${SITE.name}`;

  const facts = [
    ["Role", p.role],
    ["Timeline", p.timeline],
    ["Team", p.team],
    ["Tools and methods", (p.tools || []).join(", ")]
  ].filter(([, v]) => v);

  const links = visibleLinks(p.links);

  const sections = (p.sections || [])
    .map(
      s => `
    <section class="case-section">
      <h2>${esc(s.heading)}</h2>
      <div class="prose">${(s.paragraphs || []).filter(Boolean).map(t => `<p>${esc(t)}</p>`).join("")}</div>
      ${(s.images || [])
        .map(
          img => `<figure${cssSize(img.width) ? ` style="max-width: ${cssSize(img.width)}"` : ""}>${mediaTag(img.src, img.caption || "")}
          ${img.caption ? `<figcaption>${esc(img.caption)}</figcaption>` : ""}</figure>`
        )
        .join("")}
      ${s.slideshow ? slideshowTag(s.slideshow) : ""}
    </section>`
    )
    .join("");

  // Hero: a local video file or a YouTube embed. The cover isn't repeated here;
  // set showCover: true on a project to show it beside the title instead.
  let hero = "";
  if (p.video && isVideoFile(p.video)) {
    hero = `<div class="video video--file">${mediaTag(p.video, `${p.title} video`)}</div>`;
  } else if (p.video) {
    hero = `<div class="video"><iframe src="${esc(p.video)}" title="${esc(p.title)} video" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
  }

  main.innerHTML = `
    <header class="case-head${p.showCover ? " case-head--with-cover" : ""}">
      <div class="case-head-text">
        <p class="case-cats">${p.categories.map(esc).join(", ")}, ${esc(p.year)}</p>
        <h1>${esc(p.title)}</h1>
        <p class="case-question">${esc(p.question)}</p>
      </div>
      ${headCover(p)}
    </header>

    <div class="case-intro">
      <p class="case-summary">${esc(p.summary)}</p>
      <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      ${links.length ? `<p class="case-links">${links.map(l => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</p>` : ""}
    </div>

    ${hero}

    ${sections}

    <nav class="next" aria-label="Next project">
      <a href="project.html?id=${encodeURIComponent(next.id)}">
        <span>Next project</span>
        <strong>${esc(next.title)}</strong>
      </a>
    </nav>`;
}

renderShared();
if (document.body.dataset.page === "home") renderHome();
if (document.body.dataset.page === "project") { renderProject(); initSlideshows(); }
respectReducedMotion();