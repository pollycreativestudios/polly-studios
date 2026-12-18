/* ==========================================================================
   SITE SETTINGS — edit these
   ========================================================================== */
const CONFIG = {
  email: "pollycreativestudios@gmail.com",
  instagram: "pollycreativestudios",                 // ← handle without the @
  // Every enquiry is sent to `email` through FormSubmit (no account needed).
  // The very first submission makes FormSubmit email that inbox an activation
  // link: click it once and from then on messages arrive directly.
  // If sending fails (or this is left empty), the form opens a pre-filled email.
  formEndpoint: "https://formsubmit.co/ajax/pollycreativestudios@gmail.com",
};

/* ==========================================================================
   Pages:  #home (carousel + all work below)  #about-us  #services  #info
   #selected-work opens the home page scrolled down to the work.
   Inside, the pages keep their short ids (what / who / how / when); older
   links such as #who or #work still land on the right page and the address
   is tidied to the new name.
   ========================================================================== */
{
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const WORK = window.WORK;
const pages = $$(".page");
const nav = $(".site-nav");

/* ---------- Router ---------- */
// address in the browser ↔ page id in the HTML
const NAME = { what: "selected-work", who: "about-us", how: "services", when: "info" };
const ID = { "selected-work": "what", work: "what", selected: "what", "about-us": "who", about: "who", services: "how", info: "when", what: "what", who: "who", how: "how", when: "when" };
let currentPage = null;
function route() {
  const hash = location.hash.slice(1) || "home";
  let page = ID[hash] || ID[hash.split("-")[0]] || hash;
  // old address (e.g. #who) → show the new name in the address bar
  if (NAME[page] && hash !== NAME[page] && page !== "home") history.replaceState(null, "", "#" + NAME[page]);
  const toWork = page === "what";               // the work now lives on the home page
  if (toWork || !pages.some((p) => p.dataset.page === page)) page = "home";

  const changed = page !== currentPage;
  if (changed) {
    pages.forEach((p) => { p.hidden = p.dataset.page !== page; });
    document.body.classList.toggle("is-home", page === "home");
    currentPage = page;
  }
  if (toWork && changed) {
    // arriving from another page: show the home page first, then glide down to the work
    scrollTo({ top: 0, behavior: "instant" });
    setTimeout(() => $("#work").scrollIntoView({ behavior: "smooth" }), 450);
  } else if (toWork) $("#work").scrollIntoView({ behavior: "smooth" });
  else scrollTo({ top: 0, behavior: changed ? "instant" : "smooth" });
  onScroll();
  const current = toWork ? "what" : page;       // "What" is highlighted when it brought you to the work
  $$("a", nav).forEach((a) => {
    if (a.dataset.page === current) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  const title = pages.find((p) => p.dataset.page === page).dataset.title;
  document.title = title ? `${title} — Polly Creative Studios` : "Polly Creative Studios — Lisbon";
}
addEventListener("hashchange", route);

// the logo and "What" work even when their address is already the current one
// (logo → top of the home page, What → home page scrolled to the start of the work)
[$(".logo"), $('.site-nav a[href="#selected-work"]')].forEach((link) => link.addEventListener("click", (e) => {
  if (location.hash === link.getAttribute("href")) { e.preventDefault(); route(); }
}));

/* ---------- Header: white over the photos, solid once the work scrolls under it ---------- */
const header = $(".site-header");
function onScroll() {
  const past = document.body.classList.contains("is-home") && scrollY > innerHeight - header.offsetHeight;
  header.classList.toggle("is-solid", past);
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);

/* ---------- Home: carousel of four photos, 5 seconds each ---------- */
{
  // focus = the subject of each photo (0–1 across, 0–1 down); it is kept centred on any screen
  const pool = [
    { src: "assets/img/home-stilllife.jpg",   focus: [0.45, 0.61], nudge: 100, alt: "Soft-boiled egg, tomatoes and cheese on a cobalt blue set" },
    { src: "assets/img/home-cafe.jpg",        focus: [0.43, 0.57], alt: "Sandwich, kombucha and a magazine on a round terracotta café table" },
    { src: "assets/img/home-threads.jpg",     focus: [0.545, 0.55], alt: "Spools of brown and grey thread on a sewing machine stand in a factory" },
    { src: "assets/img/home-pomme.jpg",       focus: [0.54, 0.56], alt: "Hands holding a hand-painted flower mug against a white dress" },
  ];
  const DELAY = 5000;
  const box = $("#home-slides");
  let current = Math.floor(Math.random() * pool.length);   // start on a random photo

  box.innerHTML = pool.map((p, i) => `
    <img ${i === current ? `src="${p.src}"` : ""} data-src="${p.src}" alt="${esc(p.alt)}"
         ${i === current ? "" : 'aria-hidden="true"'} decoding="async">`).join("");
  const slides = [...box.querySelectorAll("img")];
  const load = (img) => { if (!img.hasAttribute("src")) img.src = img.dataset.src; };

  // centre each photo on its focus point, without ever showing an empty edge
  const fit = (img, i) => {
    if (!img.naturalWidth) return;
    const W = box.clientWidth, H = box.clientHeight;
    const k = Math.max(W / img.naturalWidth, H / img.naturalHeight);
    const w = img.naturalWidth * k, h = img.naturalHeight * k;
    const [fx, fy] = pool[i].focus;
    const x = Math.min(0, Math.max(W - w, W / 2 - fx * w));
    const y = Math.min(0, Math.max(H - h, H / 2 - fy * h + (pool[i].nudge || 0)));  // nudge = extra px down
    img.style.objectPosition = `${Math.round(x)}px ${Math.round(y)}px`;
  };
  const fitAll = () => slides.forEach(fit);
  slides.forEach((img, i) => img.addEventListener("load", () => fit(img, i)));
  addEventListener("resize", fitAll);
  fitAll();   // photos already in the cache

  const first = slides[current];
  const show = () => first.classList.add("is-active");
  first.complete ? show() : first.addEventListener("load", show, { once: true });
  slides.forEach((img) => setTimeout(() => load(img), 600));   // preload the rest

  const next = () => {
    if (!document.body.classList.contains("is-home") || document.hidden) return;
    const n = (current + 1) % slides.length;
    const go = () => {
      slides[current].classList.remove("is-active");
      slides[current].setAttribute("aria-hidden", "true");
      slides[n].classList.add("is-active");
      slides[n].removeAttribute("aria-hidden");
      current = n;
    };
    load(slides[n]);
    slides[n].complete ? go() : slides[n].addEventListener("load", go, { once: true });
  };
  setInterval(next, DELAY);
}

/* ---------- Selected work: every image, same size; caption = client | area ---------- */
const areaLabel = (id) => (CATEGORIES.find((c) => c.id === id) || {}).label || "";
$("#grid").innerHTML = WORK.map((item, i) => `
  <figure class="tile">
    <div class="tile__frame">
      ${item.video
        ? `<video data-src="${item.video}" poster="${item.src}" muted loop playsinline preload="none" aria-label="${esc(item.alt)}"></video>`
        : `<img src="${item.src}" alt="${esc(item.alt)}" loading="lazy" decoding="async">`}
    </div>
    <figcaption class="tile__caption">${esc(item.client)}<span>${esc(item.areas || areaLabel(item.category))}</span></figcaption>
  </figure>`).join("");

/* grid videos: load and play only while on screen */
{
  const vids = $$("#grid video");
  const io = "IntersectionObserver" in window && new IntersectionObserver((entries) => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) {
        if (!v.src) v.src = v.dataset.src;
        v.play().catch(() => {});
      } else v.pause();
    });
  }, { rootMargin: "200px 0px" });
  vids.forEach((v) => io ? io.observe(v) : (v.src = v.dataset.src, v.autoplay = true));
}

/* ---------- When: contact ---------- */
const emailLink = $("#contact-email");
emailLink.href = "mailto:" + CONFIG.email;
$("span", emailLink).textContent = "EMAIL";
emailLink.setAttribute("aria-label", "Email " + CONFIG.email);
const ig = $("#contact-ig");
ig.href = "https://instagram.com/" + CONFIG.instagram;
$("span", ig).textContent = "INSTAGRAM";
ig.setAttribute("aria-label", "Instagram @" + CONFIG.instagram);

const form = $("#contact-form");
const status = $("#form-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.className = "contact__status";
  status.textContent = "";

  let ok = true;
  $$("[required]", form).forEach((f) => {
    const bad = !f.value.trim() || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
    f.closest(".field").classList.toggle("has-error", bad);
    if (bad && ok) { f.focus(); ok = false; }
  });
  if (!ok) return;

  const data = new FormData(form);
  const btn = $("button[type=submit]", form);

  if (CONFIG.formEndpoint) {
    btn.disabled = true;
    status.textContent = "Sending…";
    try {
      const res = await fetch(CONFIG.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          _honey: data.get("_honey"),
          _subject: "New enquiry - " + data.get("name"),
          _template: "table",
        }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || String(out.success) !== "true") throw new Error(out.message || res.status);
      form.reset();
      status.textContent = "Thank you — we'll be in touch soon.";
      return;
    } catch {
      // couldn't send from the page: fall back to the visitor's email app below
    } finally {
      btn.disabled = false;
    }
  }

  const body = [`Name: ${data.get("name")}`, `Email: ${data.get("email")}`, "", data.get("message")].join("\n");
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Project enquiry — " + data.get("name"))}&body=${encodeURIComponent(body)}`;
  status.textContent = `Opening your email app… If nothing opens, write to us at ${CONFIG.email}.`;
});
$$("input, textarea", form).forEach((f) => f.addEventListener("input", () => f.closest(".field").classList.remove("has-error")));

/* ---------- splash: hide once the logo has faded in and the first photo is ready ---------- */
{
  const splash = $("#splash");
  if (splash && !document.documentElement.classList.contains("no-splash")) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minTime = reduce ? 400 : 2000;
    const start = performance.now();
    const firstPhoto = $("#home-slides img[src]");
    const ready = new Promise((res) => {
      if (!firstPhoto || (firstPhoto.complete && firstPhoto.naturalWidth)) return res();
      firstPhoto.addEventListener("load", res, { once: true });
      firstPhoto.addEventListener("error", res, { once: true });
      setTimeout(res, 4000);               // never wait longer than this for the photo
    });
    ready.then(() => {
      setTimeout(() => {
        splash.classList.add("is-done");
        try { sessionStorage.setItem("polly-splash", "1"); } catch (e) {}
        setTimeout(() => splash.remove(), 1300);
      }, Math.max(0, minTime - (performance.now() - start)));
    });
  } else if (splash) splash.remove();
}

route();
}
