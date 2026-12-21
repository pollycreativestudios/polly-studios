/* ==========================================================================
   SITE SETTINGS — edit these
   ========================================================================== */
const CONFIG = {
  email: "pollycreativestudios@gmail.com",
  instagram: "pollycreativestudios",                 // ← handle without the @
  // Every enquiry is sent through Formspree (form "Website") and emailed to
  // the address set in the Formspree dashboard, where submissions are also kept.
  formEndpoint: "https://formspree.io/f/mkjbvvry",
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
  document.title = title ? `${title} — Polly Creative Studios` : "Polly Creative Studios";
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
  // size = the photo's pixel size, so its framing is known before it loads
  // focus = its subject (0–1 across, 0–1 down): kept in the centre of the screen
  //         at every size, as far as the photo reaches
  const pool = [
    { src: "assets/img/home-stilllife.jpg", size: [1333, 2000], focus: [0.45, 0.56],  alt: "Soft-boiled egg, tomatoes and cheese on a cobalt blue set" },
    { src: "assets/img/home-sink.jpg",      size: [1333, 2000], focus: [0.49, 0.43],  alt: "Red espresso cups, saucers and cutlery left in a steel kitchen sink" },
    { src: "assets/img/home-threads.jpg",   size: [1333, 2000], focus: [0.57, 0.56],  alt: "Spools of brown and grey thread on a sewing machine stand in a factory" },
    { src: "assets/img/home-chain.jpg",     size: [2000, 1333], focus: [0.555, 0.50], alt: "A red chain with a black weight hanging against a pale wall corner" },
  ];
  const DELAY = 5000;
  const box = $("#home-slides");
  let current = Math.floor(Math.random() * pool.length);   // start on a random photo

  box.innerHTML = pool.map((p, i) => `
    <img ${i === current ? `src="${p.src}"` : ""} data-src="${p.src}" alt="${esc(p.alt)}"
         ${i === current ? "" : 'aria-hidden="true"'} decoding="async">`).join("");
  const slides = [...box.querySelectorAll("img")];
  const load = (img) => { if (!img.hasAttribute("src")) img.src = img.dataset.src; };

  // centre each photo on its focus point, without ever showing an empty edge.
  // Worked out from the stored size, so it is the same on every visit and never
  // waits for the photo to load; redone whenever the photo area changes size
  // (window resize, scrollbar appearing after the splash, phone address bar).
  const fit = () => {
    const W = box.clientWidth, H = box.clientHeight;
    if (!W || !H) return;
    slides.forEach((img, i) => {
      const [iw, ih] = pool[i].size, [fx, fy] = pool[i].focus;
      const k = Math.max(W / iw, H / ih), w = iw * k, h = ih * k;
      const x = Math.min(0, Math.max(W - w, W / 2 - fx * w));
      const y = Math.min(0, Math.max(H - h, H / 2 - fy * h));
      img.style.objectPosition = `${Math.round(x)}px ${Math.round(y)}px`;
    });
  };
  fit();
  new ResizeObserver(fit).observe(box);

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
    <figcaption class="tile__caption"><span class="tile__client">${esc(item.client)}</span><span class="tile__area">${esc(item.areas || areaLabel(item.category))}</span></figcaption>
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

  btn.disabled = true;
  status.textContent = "Sending…";
  try {
    const res = await fetch(CONFIG.formEndpoint, {
      signal: AbortSignal.timeout(15000),          // never keep a visitor waiting
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: data.get("name"),
        email: data.get("email"),                  // Formspree uses this as the reply-to
        message: data.get("message"),
        _gotcha: data.get("_gotcha"),              // spam trap: bots fill it, people don't see it
        _subject: "New enquiry - " + data.get("name"),
      }),
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    status.textContent = "Thank you — we'll be in touch soon.";
  } catch {
    status.classList.add("is-error");
    status.textContent = `Sorry, your message couldn't be sent. Please try again in a moment or write to us at ${CONFIG.email}.`;
  } finally {
    btn.disabled = false;
  }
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
