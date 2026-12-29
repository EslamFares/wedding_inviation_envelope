/* =========================================================
   منطق الدعوة التفاعلية
   جميع النصوص والأسماء والتواريخ والروابط تُقرأ من data.js
   ========================================================= */

const DATA = window.INVITATION_DATA;
const SETTINGS = DATA.settings;
const TEXTS = DATA.texts;

function tVal(key) {
  const entry = TEXTS[key];
  if (!entry) return "";
  return typeof entry === "string" ? entry : (entry[lang] ?? entry.ar ?? "");
}

/* ---------- State ---------- */
const queryLang = new URLSearchParams(window.location.search).get("lang");
let lang =
  queryLang === "en" || queryLang === "ar"
    ? queryLang
    : SETTINGS.defaultLang === "en"
      ? "en"
      : "ar";
let isOpen = false;
let currentPage = 0;
let isTransitioning = false;
let isMusicPlaying = false;
let autoRaf = null;
let autoStartTs = 0;
let autoPaused = false;

const body = document.body;
const pages = Array.from(document.querySelectorAll(".page"));
const totalPages = pages.length;
const dots = Array.from(document.querySelectorAll("#pageDots button"));
const sealBtn = document.getElementById("sealBtn");
const hintBtn = document.getElementById("hintBtn");
const hintText = document.getElementById("hintText");
const hintProgress = document.getElementById("hintProgress");
const langBtn = document.getElementById("langBtn");
const shareBtn = document.getElementById("shareBtn");
const shareMenu = document.getElementById("shareMenu");
const shareWhatsApp = document.getElementById("shareWhatsApp");
const shareCopy = document.getElementById("shareCopy");
const audioBtn = document.getElementById("audioBtn");
const bgMusic = document.getElementById("bgMusic");
const toastEl = document.getElementById("toast");
const mapFrame = document.getElementById("mapFrame");
let mapEmbedUrl = "";

function syncMapFrame() {
  if (!mapFrame || !mapEmbedUrl) return;
  if (isOpen && currentPage === 4) {
    if (mapFrame.getAttribute("src") !== mapEmbedUrl) {
      mapFrame.setAttribute("src", mapEmbedUrl);
    }
  } else if (mapFrame.hasAttribute("src")) {
    mapFrame.removeAttribute("src");
  }
}

/* ---------- Initialize Settings & Links ---------- */
function initLinks() {
  bgMusic.src = SETTINGS.musicUrl;

  const q = encodeURIComponent(SETTINGS.mapQuery || "");
  mapEmbedUrl = `https://maps.google.com/maps?q=${q}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
  const resolvedMapUrl =
    SETTINGS.mapUrl || `https://www.google.com/maps/search/?api=1&query=${q}`;
  document.getElementById("mapLink").href = resolvedMapUrl;
  document.getElementById("liveMapLink").href = resolvedMapUrl;

  updateCalendarLink();
}

function updateCalendarLink() {
  const start = new Date(SETTINGS.eventDateISO);
  const end = new Date(
    start.getTime() + (SETTINGS.eventDurationHours || 4) * 3600 * 1000
  );
  const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const calTitle = encodeURIComponent(tVal("calendarTitle") || tVal("pageTitle"));
  const calLoc = encodeURIComponent(`${tVal("venueName")}, ${tVal("venueAddr")}`);
  const calDetails = encodeURIComponent(tVal("calendarDetails"));
  document.getElementById("calLink").href =
    `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${calTitle}&dates=${fmt(start)}/${fmt(end)}&location=${calLoc}&details=${calDetails}`;
}

function setMeta(selector, content) {
  const el = document.querySelector(selector);
  if (el && typeof content === "string") el.setAttribute("content", content);
}

/* ---------- Language Switching ---------- */
function applyLang(nextLang) {
  lang = nextLang === "en" ? "en" : "ar";
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  body.dataset.lang = lang;
  document.title = tVal("pageTitle");

  setMeta('meta[name="description"]', tVal("metaDescription"));
  setMeta('meta[property="og:title"]', tVal("pageTitle"));
  setMeta('meta[property="og:description"]', tVal("metaDescription"));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (key in TEXTS) el.textContent = tVal(key);
  });

  langBtn.querySelectorAll(".lang-opt").forEach((opt) => {
    opt.classList.toggle("is-active", opt.dataset.l === lang);
  });

  langBtn.setAttribute("aria-label", tVal("langToggleAria"));
  shareBtn.setAttribute("aria-label", tVal("shareAria"));
  audioBtn.setAttribute("aria-label", tVal("audioAria"));
  sealBtn.setAttribute("aria-label", tVal("sealAria"));
  mapFrame.setAttribute("title", tVal("mapIframeTitle"));

  updateCalendarLink();
  updateCountdown();
  updateHintLabel();
}

function updateHintLabel() {
  if (!isOpen) {
    hintText.textContent = tVal("tapSeal");
  } else if (currentPage >= totalPages - 1) {
    hintText.textContent = tVal("backToTop");
  } else {
    hintText.textContent = tVal("scrollDown");
  }
}

langBtn.addEventListener("click", () => {
  applyLang(lang === "ar" ? "en" : "ar");
});

/* ---------- Toast Helper ---------- */
let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 2300);
}

/* ---------- Share Menu ---------- */
shareBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const open = shareMenu.classList.toggle("is-open");
  shareBtn.setAttribute("aria-expanded", String(open));
  shareMenu.setAttribute("aria-hidden", String(!open));
});

document.addEventListener("click", () => {
  shareMenu.classList.remove("is-open");
  shareBtn.setAttribute("aria-expanded", "false");
  shareMenu.setAttribute("aria-hidden", "true");
});

shareWhatsApp.addEventListener("click", () => {
  const url = window.location.href;
  const text = `${tVal("shareMessage")}\n${url}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

shareCopy.addEventListener("click", async () => {
  const url = window.location.href;
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    const tmp = document.createElement("textarea");
    tmp.value = url;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand("copy");
    tmp.remove();
  }
  showToast(tVal("copiedToast"));
});

/* ---------- Audio Player ---------- */
async function setMusic(play) {
  if (play) {
    try {
      bgMusic.volume = typeof SETTINGS.musicVolume === "number" ? SETTINGS.musicVolume : 0.55;
      await bgMusic.play();
      isMusicPlaying = true;
    } catch {
      isMusicPlaying = false;
    }
  } else {
    bgMusic.pause();
    isMusicPlaying = false;
  }
  audioBtn.classList.toggle("is-playing", isMusicPlaying);
  audioBtn.setAttribute("aria-pressed", String(isMusicPlaying));
}

audioBtn.addEventListener("click", () => {
  setMusic(!isMusicPlaying);
});

/* ---------- Envelope Open ---------- */
function openEnvelope() {
  if (isOpen) return;
  isOpen = true;
  body.classList.remove("is-closed");
  body.classList.add("is-open");
  updateHintLabel();
  setMusic(true);
  switchToPetalsMode();
  setTimeout(() => startAutoTimer(), 1400);
}

sealBtn.addEventListener("click", openEnvelope);

/* ---------- Page Navigation ---------- */
function goToPage(nextIdx) {
  if (!isOpen || isTransitioning) return;
  const target = ((nextIdx % totalPages) + totalPages) % totalPages;
  if (target === currentPage) return;

  isTransitioning = true;
  const forward = target > currentPage || (currentPage === totalPages - 1 && target === 0);
  const prevEl = pages[currentPage];
  const nextEl = pages[target];

  prevEl.classList.remove("is-active");
  prevEl.classList.add(forward ? "leave-up" : "leave-down");

  nextEl.classList.remove("leave-up", "leave-down");
  nextEl.classList.add("is-active");

  currentPage = target;
  dots.forEach((d, idx) => d.classList.toggle("is-active", idx === currentPage));
  updateHintLabel();
  resetAutoTimer();
  syncMapFrame();

  setTimeout(() => {
    prevEl.classList.remove("leave-up", "leave-down");
    isTransitioning = false;
  }, 560);
}

hintBtn.addEventListener("click", () => {
  if (!isOpen) {
    openEnvelope();
    return;
  }
  goToPage(currentPage + 1);
});

dots.forEach((d) => {
  d.addEventListener("click", () => {
    goToPage(Number(d.dataset.go));
  });
});

// Wheel gesture
let wheelLock = false;
document.getElementById("stage").addEventListener(
  "wheel",
  (e) => {
    if (!isOpen || wheelLock || Math.abs(e.deltaY) < 22) return;
    wheelLock = true;
    if (e.deltaY > 0 && currentPage < totalPages - 1) goToPage(currentPage + 1);
    else if (e.deltaY < 0 && currentPage > 0) goToPage(currentPage - 1);
    setTimeout(() => (wheelLock = false), 650);
  },
  { passive: true }
);

// Touch swipe gesture
let touchY0 = null;
const cardViewport = document.getElementById("cardViewport");
cardViewport.addEventListener(
  "touchstart",
  (e) => {
    touchY0 = e.touches[0].clientY;
    autoPaused = true;
  },
  { passive: true }
);
cardViewport.addEventListener(
  "touchend",
  (e) => {
    autoPaused = false;
    if (touchY0 === null || !isOpen) return;
    const dy = touchY0 - e.changedTouches[0].clientY;
    touchY0 = null;
    if (Math.abs(dy) < 42) return;
    if (dy > 0 && currentPage < totalPages - 1) goToPage(currentPage + 1);
    else if (dy < 0 && currentPage > 0) goToPage(currentPage - 1);
  },
  { passive: true }
);

// Keyboard support
document.addEventListener("keydown", (e) => {
  if (!isOpen) {
    if (e.key === "Enter" || e.key === " ") openEnvelope();
    return;
  }
  if (e.key === "ArrowDown" || e.key === "PageDown") goToPage(currentPage + 1);
  else if (e.key === "ArrowUp" || e.key === "PageUp") goToPage(currentPage - 1);
});

/* ---------- Auto-Progress Hint Bar ---------- */
function resetAutoTimer() {
  autoStartTs = performance.now();
  hintProgress.style.width = "0%";
}

function startAutoTimer() {
  if (!SETTINGS.autoAdvanceMs || SETTINGS.autoAdvanceMs <= 0) return;
  resetAutoTimer();
  if (autoRaf) cancelAnimationFrame(autoRaf);

  const tick = (now) => {
    if (!isOpen) return;
    if (currentPage >= totalPages - 1 || autoPaused) {
      autoStartTs =
        now - ((parseFloat(hintProgress.style.width) || 0) * SETTINGS.autoAdvanceMs) / 100;
      autoRaf = requestAnimationFrame(tick);
      return;
    }
    const elapsed = now - autoStartTs;
    const pct = Math.min(100, (elapsed / SETTINGS.autoAdvanceMs) * 100);
    hintProgress.style.width = pct + "%";
    if (elapsed >= SETTINGS.autoAdvanceMs) {
      goToPage(currentPage + 1);
    }
    autoRaf = requestAnimationFrame(tick);
  };
  autoRaf = requestAnimationFrame(tick);
}

/* ---------- Live Event Timer (Countdown -> Live Now -> Elapsed) ---------- */
const eventStatusPage = document.getElementById("eventStatusPage");
const cdEyebrowEl = document.getElementById("cdEyebrow");
const cdTitleEl = document.getElementById("cdTitle");
const countdownGrid = document.getElementById("countdown");
const liveBanner = document.getElementById("liveBanner");
const calLinkEl = document.getElementById("calLink");
const liveMapLinkEl = document.getElementById("liveMapLink");
const pastNoteEl = document.getElementById("pastNote");
const cdDays = document.getElementById("cdDays");
const cdHours = document.getElementById("cdHours");
const cdMins = document.getElementById("cdMins");
const cdSecs = document.getElementById("cdSecs");
const startMs = new Date(SETTINGS.eventDateISO).getTime();
const endMs = startMs + (SETTINGS.eventDurationHours || 4) * 3600 * 1000;
const previewParam = new URLSearchParams(window.location.search).get("previewDate");
const previewAnchorMs = previewParam ? new Date(previewParam).getTime() : NaN;
const bootRealMs = Date.now();

function getNowMs() {
  return Number.isFinite(previewAnchorMs)
    ? previewAnchorMs + (Date.now() - bootRealMs)
    : Date.now();
}

function pad2(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

function renderTimerDiff(ms) {
  const safe = Math.max(0, ms);
  const d = Math.floor(safe / 86400000);
  const h = Math.floor((safe % 86400000) / 3600000);
  const m = Math.floor((safe % 3600000) / 60000);
  const s = Math.floor((safe % 60000) / 1000);
  cdDays.textContent = String(d).padStart(2, "0");
  cdHours.textContent = pad2(h);
  cdMins.textContent = pad2(m);
  cdSecs.textContent = pad2(s);
}

function updateCountdown() {
  const now = getNowMs();
  let phase = "upcoming";
  if (now >= startMs && now < endMs) phase = "live";
  else if (now >= endMs) phase = "past";

  eventStatusPage.dataset.phase = phase;

  if (phase === "upcoming") {
    cdEyebrowEl.textContent = tVal("cdEyebrow");
    cdTitleEl.textContent = tVal("cdTitle");
    countdownGrid.hidden = false;
    liveBanner.hidden = true;
    calLinkEl.hidden = false;
    liveMapLinkEl.hidden = true;
    pastNoteEl.hidden = true;
    renderTimerDiff(startMs - now);
  } else if (phase === "live") {
    cdEyebrowEl.textContent = tVal("cdLiveEyebrow");
    cdTitleEl.textContent = tVal("cdLiveTitle");
    countdownGrid.hidden = true;
    liveBanner.hidden = false;
    calLinkEl.hidden = true;
    liveMapLinkEl.hidden = false;
    pastNoteEl.hidden = true;
  } else {
    cdEyebrowEl.textContent = tVal("cdPastEyebrow");
    cdTitleEl.textContent = tVal("cdPastTitle");
    countdownGrid.hidden = false;
    liveBanner.hidden = true;
    calLinkEl.hidden = true;
    liveMapLinkEl.hidden = true;
    pastNoteEl.hidden = false;
    renderTimerDiff(now - startMs);
  }
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ---------- Ambient Golden Dust & Rose Petals Canvas ---------- */
const canvas = document.getElementById("petals");
const ctx = canvas.getContext("2d");
let cw = 0;
let ch = 0;
let particles = [];
let petalsMode = false;

function resizeCanvas() {
  const rect = document.getElementById("stage").getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  cw = rect.width;
  ch = rect.height;
  canvas.width = cw * dpr;
  canvas.height = ch * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function makeSparkle(randomY = true) {
  return {
    type: "sparkle",
    x: Math.random() * cw,
    y: randomY ? Math.random() * ch : ch + 10,
    r: 1 + Math.random() * 2.2,
    vy: -0.18 - Math.random() * 0.35,
    vx: (Math.random() - 0.5) * 0.25,
    alpha: 0.25 + Math.random() * 0.55,
    phase: Math.random() * Math.PI * 2,
  };
}

function makePetal(randomY = false) {
  const colors = ["#d8a7ad", "#efe0d8", "#9e4b59", "#edd294"];
  return {
    type: "petal",
    x: Math.random() * cw,
    y: randomY ? Math.random() * ch : -20 - Math.random() * 40,
    size: 4 + Math.random() * 5.5,
    vy: 0.45 + Math.random() * 0.72,
    vx: -0.35 + Math.random() * 0.7,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.032,
    sway: Math.random() * Math.PI * 2,
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: 0.42 + Math.random() * 0.38,
  };
}

function initParticles() {
  resizeCanvas();
  particles = Array.from({ length: 28 }, () => makeSparkle(true));
}

function switchToPetalsMode() {
  petalsMode = true;
  for (let i = 0; i < 18; i++) {
    particles.push(makePetal(false));
  }
}

function drawParticles(t) {
  ctx.clearRect(0, 0, cw, ch);
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    if (p.type === "sparkle") {
      p.x += p.vx + Math.sin(t * 0.001 + p.phase) * 0.15;
      p.y += p.vy;
      if (p.y < -10) particles[i] = makeSparkle(false);
      const twinkle = 0.55 + 0.45 * Math.sin(t * 0.003 + p.phase);
      ctx.save();
      ctx.globalAlpha = p.alpha * twinkle;
      ctx.fillStyle = "#edd294";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (petalsMode) {
      p.sway += 0.022;
      p.x += p.vx + Math.sin(p.sway) * 0.48;
      p.y += p.vy;
      p.rot += p.vrot;
      if (p.y > ch + 24) particles[i] = makePetal(false);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  requestAnimationFrame(drawParticles);
}

window.addEventListener("resize", resizeCanvas);

/* ---------- Boot ---------- */
initLinks();
applyLang(lang);
initParticles();
requestAnimationFrame(drawParticles);
