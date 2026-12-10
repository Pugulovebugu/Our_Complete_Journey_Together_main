(() => {
  if (document.getElementById("jnavPill")) return;

  const scriptEl =
    document.currentScript ||
    Array.from(document.scripts).find((s) => (s.getAttribute("src") || "").includes("site-nav.js"));
  const SITE_ROOT = scriptEl
    ? new URL("./", scriptEl.src).href
    : new URL("./", document.baseURI).href;

  const cleanUrl = location.href.split("#")[0].split("?")[0];
  let rel = cleanUrl.startsWith(SITE_ROOT)
    ? decodeURIComponent(cleanUrl.slice(SITE_ROOT.length))
    : "";
  if (!rel || rel === "/") rel = "index.html";
  const isHome = rel === "index.html";

  const u = (p) => new URL(p, SITE_ROOT).href;

  const SECTIONS = [
    { label: "Home", icon: "🏡", href: "index.html" },
    { label: "Early Days", icon: "💞", href: "earlydays.html" },
    { label: "Anniversaries", icon: "🌙", href: "anniversaries.html" },
    { label: "Special Days", icon: "🌸", href: "specialdays.html" },
    { label: "Gallery", icon: "📷", href: "gallery.html" },
    { label: "Support", icon: "💗", href: "emotional_support.html" },
    { label: "Love Book", icon: "📖", href: "our-love-book.html" },
  ];

  const SEQUENCES = [
    [
      { label: "Proposal", href: "early/proposal.html" },
      { label: "5 Days", href: "early/5days.html" },
      { label: "7 Days Menu", href: "early/7days_menu.html" },
      { label: "7 Days Proposal", href: "early/7daysproposal.html" },
      { label: "7 Days", href: "early/7days.html" },
      { label: "15 Days", href: "early/15days.html" },
    ],
    [
      { label: "Month 1", href: "anniversaries/1st/1year/1month.html" },
      { label: "Month 2", href: "anniversaries/1st/1year/2month.html" },
      { label: "Month 3", href: "anniversaries/1st/1year/3month.html" },
      { label: "Month 4", href: "anniversaries/1st/1year/4month.html" },
      { label: "Month 5", href: "anniversaries/1st/1year/5month.html" },
      { label: "Month 6", href: "anniversaries/1st/1year/6month.html" },
      { label: "Month 7", href: "anniversaries/1st/1year/7month.html" },
      { label: "Month 8", href: "anniversaries/1st/1year/8month.html" },
      { label: "Month 9", href: "anniversaries/1st/1year/9month.html" },
      { label: "Month 10", href: "anniversaries/1st/1year/10month.html" },
      { label: "Month 11", href: "anniversaries/1st/1year/11month.html" },
      { label: "Month 12", href: "anniversaries/1st/1year/12month.html" },
      { label: "Month 13", href: "anniversaries/2nd/2year/13month/code/13month.html" },
      { label: "Month 14", href: "anniversaries/2nd/2year/14month/14month.html" },
      { label: "Month 15", href: "anniversaries/2nd/2year/15month/15month.html" },
      { label: "Month 16", href: "anniversaries/2nd/2year/16month/16month.html" },
    ],
    [
      { label: "Birthdays", href: "gallery/gallery_birthdays.html" },
      { label: "Our Moments", href: "gallery/gallery_moments.html" },
      { label: "Selfies", href: "gallery/gallery_selfies.html" },
      { label: "Festivals", href: "gallery/gallery_festivals.html" },
      { label: "Traditional", href: "gallery/gallery_traditional.html" },
      { label: "Video Calls", href: "gallery/gallery_videocall.html" },
      { label: "Random", href: "gallery/gallery_random.html" },
    ],
    [
      { label: "Message", href: "emotionalsupport/message_from_my_heart.html" },
      { label: "Heartbeat", href: "emotionalsupport/heartbeat.html" },
      { label: "Distance", href: "emotionalsupport/distance.html" },
      { label: "Warm Hug", href: "emotionalsupport/hug.html" },
      { label: "Touch Me", href: "emotionalsupport/touch_me.html" },
      { label: "Open When", href: "emotionalsupport/open_when.html" },
      { label: "Mood Letters", href: "emotionalsupport/mood_letters.html" },
    ],
    [
      { label: "Crying", href: "emotionalsupport/mood/mood_cry.html" },
      { label: "Unlovable", href: "emotionalsupport/mood/mood_unlovable.html" },
      { label: "Overwhelmed", href: "emotionalsupport/mood/mood_overwhelmed.html" },
      { label: "Distant", href: "emotionalsupport/mood/mood_distant.html" },
      { label: "Stressed", href: "emotionalsupport/mood/mood_stressed.html" },
      { label: "Losing Hope", href: "emotionalsupport/mood/mood_hope.html" },
    ],
    [
      { label: "Sad", href: "emotionalsupport/openwhen/open_when_sad.html" },
      { label: "Miss Me", href: "emotionalsupport/openwhen/open_when_miss.html" },
      { label: "Can't Sleep", href: "emotionalsupport/openwhen/open_when_cantsleep.html" },
      { label: "Insecure", href: "emotionalsupport/openwhen/open_when_insecure.html" },
      { label: "Overthink", href: "emotionalsupport/openwhen/open_when_overthink.html" },
      { label: "Lonely", href: "emotionalsupport/openwhen/open_when_lonely.html" },
    ],
    [
      { label: "Rose Day", href: "special/valentine/1st/Valentine-week_bugu_pugu/Rose Day.html" },
      { label: "Propose Day", href: "special/valentine/1st/Valentine-week_bugu_pugu/Feb8_ProposeDay.html" },
      { label: "Chocolate Day", href: "special/valentine/1st/Valentine-week_bugu_pugu/Feb9_ChocolateDay.html" },
      { label: "Teddy Day", href: "special/valentine/1st/Valentine-week_bugu_pugu/Feb10_TeddyDay.html" },
      { label: "Promise Day", href: "special/valentine/1st/Valentine-week_bugu_pugu/Feb11_PromiseDay.html" },
      { label: "Hug Day", href: "special/valentine/1st/Valentine-week_bugu_pugu/Feb12_HugDay.html" },
      { label: "Kiss Day", href: "special/valentine/1st/Valentine-week_bugu_pugu/Feb13_KissDay.html" },
      { label: "Valentine's Day", href: "special/valentine/1st/Valentine-week_bugu_pugu/Feb14_ValentinesDay.html" },
    ],
    [
      { label: "Rose Day", href: "special/valentine/1st/Valentine-week-new-theme/rose.html" },
      { label: "Propose Day", href: "special/valentine/1st/Valentine-week-new-theme/propose.html" },
      { label: "Chocolate Day", href: "special/valentine/1st/Valentine-week-new-theme/chocolate.html" },
      { label: "Teddy Day", href: "special/valentine/1st/Valentine-week-new-theme/teddy.html" },
      { label: "Promise Day", href: "special/valentine/1st/Valentine-week-new-theme/promise.html" },
      { label: "Hug Day", href: "special/valentine/1st/Valentine-week-new-theme/hug.html" },
      { label: "Kiss Day", href: "special/valentine/1st/Valentine-week-new-theme/kiss.html" },
      { label: "Valentine's Day", href: "special/valentine/1st/Valentine-week-new-theme/valentine.html" },
    ],
  ];

  function getParent(p) {
    if (p === "index.html") return null;
    const exact = {
      "earlydays.html": ["Home", "index.html"],
      "anniversaries.html": ["Home", "index.html"],
      "specialdays.html": ["Home", "index.html"],
      "gallery.html": ["Home", "index.html"],
      "emotional_support.html": ["Home", "index.html"],
      "our-love-book.html": ["Home", "index.html"],
      "early/7daysproposal.html": ["7 Days Menu", "early/7days_menu.html"],
      "anniversaries/1st/1year_anniversary.html": ["Anniversaries", "anniversaries.html"],
      "anniversaries/2nd/2year_anniversary.html": ["Anniversaries", "anniversaries.html"],
      "anniversaries/3rd/3year_anniversary.html": ["Anniversaries", "anniversaries.html"],
      "anniversaries/4th/4year_anniversary.html": ["Anniversaries", "anniversaries.html"],
      "anniversaries/5th/5year_anniversary.html": ["Anniversaries", "anniversaries.html"],
      "anniversaries/1st/1year/8months/8months.html": ["8th Month", "anniversaries/1st/1year/8month.html"],
      "special/birthdays/birthday_main.html": ["Special Days", "specialdays.html"],
      "special/girlfriend/girlfriends_day.html": ["Special Days", "specialdays.html"],
      "special/newyear/newyear_main.html": ["Special Days", "specialdays.html"],
      "special/sorrypages/sorry_menu.html": ["Special Days", "specialdays.html"],
      "special/valentine/valentines.html": ["Special Days", "specialdays.html"],
      "special/birthdays/1st/birthday1.html": ["Birthdays", "special/birthdays/birthday_main.html"],
      "special/birthdays/1st/surprise2_birthday.html": ["Birthday Wishes", "special/birthdays/1st/birthday1_wishes.html"],
      "special/birthdays/2nd/birthday2.html": ["Birthdays", "special/birthdays/birthday_main.html"],
      "special/valentine/1st/valentines_1.html": ["Valentines", "special/valentine/valentines.html"],
      "special/valentine/1st/valentine1.html": ["1st Valentine", "special/valentine/1st/valentines_1.html"],
      "special/valentine/1st/surprise2.html": ["1st Valentine", "special/valentine/1st/valentine1.html"],
      "special/valentine/1st/Valentine-week_bugu_pugu/index.html": ["1st Valentine", "special/valentine/1st/valentine1.html"],
      "special/valentine/1st/Valentine-week-new-theme/index.html": ["1st Valentine", "special/valentine/1st/valentines_1.html"],
    };
    if (exact[p]) return exact[p];
    if (p.startsWith("early/")) return ["Early Days", "earlydays.html"];
    if (p.startsWith("gallery/")) return ["Photo Gallery", "gallery.html"];
    if (p.startsWith("anniversaries/1st/1year/5months/")) return ["5 Months", "anniversaries/1st/1year/5month.html"];
    if (p.startsWith("anniversaries/1st/1year/8months/1stmeet/")) return ["8 Months", "anniversaries/1st/1year/8months/8months.html"];
    if (p.startsWith("anniversaries/1st/1year/")) return ["1st Year", "anniversaries/1st/1year_anniversary.html"];
    if (p.startsWith("anniversaries/2nd/2year/")) return ["2nd Year", "anniversaries/2nd/2year_anniversary.html"];
    if (p.startsWith("emotionalsupport/message/")) return ["Heart Message", "emotionalsupport/message_from_my_heart.html"];
    if (p.startsWith("emotionalsupport/mood/")) return ["Mood Letters", "emotionalsupport/mood_letters.html"];
    if (p.startsWith("emotionalsupport/openwhen/")) return ["Open When…", "emotionalsupport/open_when.html"];
    if (p.startsWith("emotionalsupport/")) return ["Emotional Support", "emotional_support.html"];
    if (p.startsWith("special/birthdays/1st/")) return ["1st Birthday", "special/birthdays/1st/birthday1.html"];
    if (p.startsWith("special/birthdays/2nd/")) return ["2nd Birthday", "special/birthdays/2nd/birthday2.html"];
    if (p.startsWith("special/girlfriend/")) return ["Girlfriends Day", "special/girlfriend/girlfriends_day.html"];
    if (p.startsWith("special/newyear/")) return ["New Year", "special/newyear/newyear_main.html"];
    if (p.startsWith("special/sorrypages/")) return ["Sorry Menu", "special/sorrypages/sorry_menu.html"];
    if (p.startsWith("special/valentine/1st/Valentine-week_bugu_pugu/")) return ["Valentine Week", "special/valentine/1st/Valentine-week_bugu_pugu/index.html?open=1"];
    if (p.startsWith("special/valentine/1st/Valentine-week-new-theme/")) return ["Love Journey", "special/valentine/1st/Valentine-week-new-theme/index.html"];
    return ["Home", "index.html"];
  }

  function getNeighbors(p) {
    for (const seq of SEQUENCES) {
      const idx = seq.findIndex((item) => item.href === p);
      if (idx !== -1) {
        return {
          prev: idx > 0 ? seq[idx - 1] : null,
          next: idx < seq.length - 1 ? seq[idx + 1] : null,
        };
      }
    }
    return { prev: null, next: null };
  }

  function isDarkTheme() {
    try {
      const meta = document.querySelector('meta[name="theme-color"]');
      const tc = meta ? (meta.getAttribute("content") || "").toLowerCase() : "";
      if (["#070b18", "#090e1f", "#08050b", "#180a14", "#0d0f26"].some((c) => tc.includes(c))) return true;
      const bg = getComputedStyle(document.body).backgroundColor;
      const m = bg.match(/\d+/g);
      if (m && m.length >= 3) {
        const lum = 0.299 * +m[0] + 0.587 * +m[1] + 0.114 * +m[2];
        if (lum < 110 && (!m[3] || +m[3] > 0)) return true;
      }
      if (rel === "emotionalsupport/touch_me.html" || rel === "anniversaries/2nd/2year/13month/code/13month.html") return true;
    } catch {}
    return false;
  }

  const dark = isDarkTheme();
  const topCornerPages = new Set([
    "our-love-book.html",
    "emotionalsupport/touch_me.html",
    "anniversaries/2nd/2year/13month/code/13month.html",
  ]);
  const useTopCorner =
    topCornerPages.has(rel) ||
    rel.startsWith("special/valentine/1st/Valentine-week-new-theme/");

  const style = document.createElement("style");
  style.id = "jnavStyles";
  style.textContent = `
    #jnavPill{
      position:fixed;
      top:12px;
      left:12px;
      right:auto;
      bottom:auto;
      z-index:9990;
      display:inline-flex;
      align-items:center;
      gap:2px;
      padding:4px;
      border-radius:999px;
      font-family:'DM Sans',system-ui,-apple-system,sans-serif;
      background:${dark ? "rgba(18,14,28,.76)" : "rgba(255,255,255,.78)"};
      border:1px solid ${dark ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.92)"};
      box-shadow:${dark ? "0 10px 28px rgba(0,0,0,.45)" : "0 10px 28px rgba(72,49,65,.14),inset 0 1px 0 #fff"};
      backdrop-filter:blur(16px);
      -webkit-backdrop-filter:blur(16px);
      transition:opacity .25s ease,transform .25s ease;
    }
    #jnavPill.jnav-ready{
      transition:top .32s cubic-bezier(.22,1,.36,1),left .32s cubic-bezier(.22,1,.36,1),opacity .25s ease,transform .25s ease;
    }
    #jnavPill.jnav-hidden{opacity:0;pointer-events:none;transform:scale(.92)}
    .jnav-ico{
      width:32px;height:32px;border:0;border-radius:999px;padding:0;margin:0;
      display:inline-flex;align-items:center;justify-content:center;
      background:transparent;cursor:pointer;text-decoration:none!important;
      color:${dark ? "#f5e9f2" : "#4a3744"};
      font-size:14px;font-weight:700;line-height:1;
      transition:background .2s ease,color .2s ease,transform .2s ease;
    }
    .jnav-ico:hover{
      background:${dark ? "rgba(255,255,255,.14)" : "rgba(200,90,145,.12)"};
      color:${dark ? "#ff9fd0" : "#c85a91"};
    }
    .jnav-ico:active{transform:scale(.92)}
    .jnav-sep{width:1px;height:16px;background:${dark ? "rgba(255,255,255,.16)" : "rgba(74,55,68,.12)"}}
    @media(max-width:440px){
      #jnavPill{padding:3px;gap:1px}
      .jnav-ico{width:28px;height:28px;font-size:12.5px}
      .jnav-sep{height:14px}
    }

    #jnavModal{
      position:fixed;inset:0;z-index:10050;
      display:none;align-items:center;justify-content:center;padding:16px;
      background:rgba(20,14,24,.56);
      backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
      font-family:'DM Sans',system-ui,-apple-system,sans-serif;
    }
    #jnavModal.open{display:flex}
    #jnavSheet{
      width:min(460px,100%);max-height:82dvh;overflow-y:auto;
      padding:18px 18px 16px;border-radius:26px;text-align:left;
      background:${dark ? "rgba(20,16,32,.94)" : "rgba(252,247,250,.95)"};
      color:${dark ? "#f7eef5" : "#3a3038"};
      border:1px solid ${dark ? "rgba(255,255,255,.16)" : "rgba(255,255,255,.95)"};
      box-shadow:0 24px 64px rgba(0,0,0,.32);
    }
    .jnav-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
    .jnav-brand{font-size:.78rem;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;color:${dark ? "#f2a7cc" : "#b64f83"}}
    .jnav-close{
      width:32px;height:32px;border:0;border-radius:50%;cursor:pointer;
      background:${dark ? "rgba(255,255,255,.12)" : "rgba(74,55,68,.08)"};
      color:inherit;font-size:1.1rem;font-weight:600;display:grid;place-items:center;
    }
    .jnav-search{
      width:100%;box-sizing:border-box;padding:10px 14px;border-radius:14px;outline:0;
      border:1px solid ${dark ? "rgba(255,255,255,.16)" : "rgba(182,79,131,.22)"};
      background:${dark ? "rgba(255,255,255,.07)" : "#fff"};
      color:inherit;font-size:.86rem;font-family:inherit;
    }
    .jnav-search::placeholder{color:${dark ? "#9e8ea8" : "#9c8591"}}
    .jnav-context{
      margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between
    }
    .jnav-chip{
      display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;
      font-size:.74rem;font-weight:600;text-decoration:none!important;
      color:${dark ? "#f7eef5" : "#4a3744"};
      background:${dark ? "rgba(255,255,255,.09)" : "rgba(255,255,255,.86)"};
      border:1px solid ${dark ? "rgba(255,255,255,.14)" : "rgba(182,79,131,.16)"};
      transition:transform .2s ease,border-color .2s ease;
    }
    .jnav-chip:hover{transform:translateY(-1px);border-color:${dark ? "rgba(242,167,204,.55)" : "rgba(200,90,145,.5)"}}
    .jnav-chip.active{
      background:${dark ? "rgba(240,139,184,.22)" : "rgba(200,90,145,.14)"};
      color:${dark ? "#ffb8da" : "#b64f83"};
      border-color:${dark ? "rgba(240,139,184,.48)" : "rgba(200,90,145,.4)"};
    }
    .jnav-sec-title{
      margin:14px 0 8px;font-size:.62rem;font-weight:700;letter-spacing:2px;text-transform:uppercase;
      color:${dark ? "#ab98b5" : "#9a7d8c"}
    }
    .jnav-sections{display:flex;flex-wrap:wrap;gap:7px}
    .jnav-results{margin-top:10px;display:flex;flex-direction:column;gap:6px;max-height:240px;overflow-y:auto}
    .jnav-res{
      display:flex;flex-direction:column;padding:9px 12px;border-radius:12px;text-decoration:none!important;
      background:${dark ? "rgba(255,255,255,.06)" : "#fff"};
      border:1px solid ${dark ? "rgba(255,255,255,.1)" : "rgba(74,55,68,.08)"};
      color:inherit;
    }
    .jnav-res:hover{border-color:${dark ? "rgba(242,167,204,.45)" : "rgba(200,90,145,.45)"}}
    .jnav-res b{font-size:.82rem;font-weight:600}
    .jnav-res small{font-size:.68rem;opacity:.72;margin-top:2px}
    @media(prefers-reduced-motion:reduce){
      #jnavPill,.jnav-ico,.jnav-chip{transition:none!important}
    }
  `;
  document.head.appendChild(style);

  const parent = getParent(rel);
  const neighbors = getNeighbors(rel);

  const pill = document.createElement("nav");
  pill.id = "jnavPill";
  pill.setAttribute("aria-label", "Quick navigation");

  if (isHome) {
    pill.innerHTML = `<button type="button" class="jnav-ico" id="jnavMenuBtn" aria-label="Quick jump menu" title="Quick Jump (Ctrl+K)">☰</button>`;
  } else {
    pill.innerHTML = `
      <a class="jnav-ico" id="jnavBackBtn" href="${u(parent[1])}" aria-label="Back to ${parent[0]}" title="Back to ${parent[0]}">←</a>
      <span class="jnav-sep"></span>
      <button type="button" class="jnav-ico" id="jnavMenuBtn" aria-label="Quick jump menu" title="All Sections & Search">☰</button>
      <span class="jnav-sep"></span>
      <a class="jnav-ico" id="jnavHomeBtn" href="${u("index.html")}" aria-label="Home" title="Home">⌂</a>
    `;
  }
  document.body.appendChild(pill);

  const modal = document.createElement("div");
  modal.id = "jnavModal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "Quick Navigation");

  const contextHtml = [
    parent ? `<a class="jnav-chip" href="${u(parent[1])}">↑ ${parent[0]}</a>` : "",
    `<div style="display:flex;gap:6px;margin-left:auto;">
      ${neighbors.prev ? `<a class="jnav-chip" href="${u(neighbors.prev.href)}">← ${neighbors.prev.label}</a>` : ""}
      ${neighbors.next ? `<a class="jnav-chip" href="${u(neighbors.next.href)}">${neighbors.next.label} →</a>` : ""}
    </div>`,
  ].join("");

  const sectionsHtml = SECTIONS.map(
    (s) =>
      `<a class="jnav-chip${s.href === rel ? " active" : ""}" href="${u(s.href)}">${s.icon} ${s.label}</a>`
  ).join("");

  modal.innerHTML = `
    <div id="jnavSheet">
      <div class="jnav-head">
        <span class="jnav-brand">Bugu ♥ Pugu · Navigate</span>
        <button type="button" class="jnav-close" id="jnavCloseBtn" aria-label="Close">×</button>
      </div>
      <input class="jnav-search" id="jnavSearchInput" type="search" autocomplete="off" placeholder="Search any page… (e.g. 16 month, birthday, hug)">
      ${!isHome ? `<div class="jnav-context">${contextHtml}</div>` : ""}
      <div class="jnav-sec-title">Chapters</div>
      <div class="jnav-sections">${sectionsHtml}</div>
      <div class="jnav-results" id="jnavResults"></div>
    </div>
  `;
  document.body.appendChild(modal);

  let indexCache = null;
  let indexLoading = false;
  const searchInput = document.getElementById("jnavSearchInput");
  const resultsBox = document.getElementById("jnavResults");

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c]));
  }

  function renderResults(q) {
    if (!q || !indexCache) {
      resultsBox.innerHTML = "";
      return;
    }
    const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const hits = indexCache
      .filter((item) => {
        const hay = (item.title + " " + item.desc + " " + item.href + " " + (item.search || "")).toLowerCase();
        return words.every((w) => hay.includes(w));
      })
      .slice(0, 12);

    if (!hits.length) {
      resultsBox.innerHTML = `<div style="padding:10px;font-size:.78rem;opacity:.7;text-align:center;">No matching page found ♡</div>`;
      return;
    }
    resultsBox.innerHTML = hits
      .map(
        (it) =>
          `<a class="jnav-res" href="${u(it.href)}"><b>${escapeHtml(it.title)}</b><small>${escapeHtml(it.desc || it.href)}</small></a>`
      )
      .join("");
  }

  async function ensureIndex() {
    if (indexCache || indexLoading) return;
    indexLoading = true;
    try {
      const res = await fetch(u("site-search-index.json?v=20261209"), { cache: "no-store" });
      if (res.ok) indexCache = await res.json();
    } catch {}
    indexLoading = false;
    if (searchInput.value.trim()) renderResults(searchInput.value);
  }

  function openModal(focusSearch = false) {
    modal.classList.add("open");
    ensureIndex();
    if (focusSearch) setTimeout(() => searchInput && searchInput.focus(), 40);
  }
  function closeModal() {
    modal.classList.remove("open");
  }

  document.getElementById("jnavMenuBtn").addEventListener("click", () => openModal(false));
  document.getElementById("jnavCloseBtn").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  searchInput.addEventListener("input", () => {
    ensureIndex();
    renderResults(searchInput.value);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    } else if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || ""))) {
      e.preventDefault();
      modal.classList.contains("open") ? closeModal() : openModal(true);
    }
  });

  // Hide floating pill cleanly when a photo lightbox/viewer overlay is open
  function syncOverlayVisibility() {
    const lb = document.querySelector("#jlbOverlay.open, #lightbox.active, #viewer.active, .lb-backdrop.open, .fullscreen-view.show, .fullscreen-view.active");
    const rawLb = document.querySelector("#lightbox");
    const rawVisible = rawLb && getComputedStyle(rawLb).display !== "none";
    const intro = document.querySelector("#cinematicIntro");
    const introVisible = intro && getComputedStyle(intro).display !== "none" && getComputedStyle(intro).opacity !== "0";
    pill.classList.toggle("jnav-hidden", Boolean(lb || rawVisible || introVisible));
  }
  const obs = new MutationObserver((muts) => {
    let relevant = false;
    for (const m of muts) {
      const t = m.target;
      if (t && t.closest && t.closest("#jnavPill, #jnavModal, #jlbOverlay")) continue;
      if (m.type === "childList" && m.addedNodes.length === 1) {
        const n = m.addedNodes[0];
        if (n.nodeType === 1 && /\b(heart|petal|floating|sparkle|dot|confetti)\b/i.test(n.className || "")) continue;
      }
      relevant = true;
      break;
    }
    if (!relevant) return;
    syncOverlayVisibility();
    scheduleReposition();
  });
  obs.observe(document.body, { attributes: true, childList: true, subtree: true, attributeFilter: ["class", "style"] });
  syncOverlayVisibility();

  // Real-time anti-overlap & scroll-safe smart positioning
  let curSlot = null;
  let posRaf = 0;

  function ensureScrollClearance() {
    try {
      const root = document.documentElement;
      const bodyCs = getComputedStyle(document.body);
      const htmlCs = getComputedStyle(root);
      if (bodyCs.overflowY === "hidden" || htmlCs.overflowY === "hidden" || htmlCs.overflowY === "clip") return;
      if (root.scrollHeight <= window.innerHeight + 20) return;
      const pb = parseFloat(bodyCs.paddingBottom) || 0;
      if (pb < 72) document.body.style.paddingBottom = "72px";
    } catch {}
  }

  function intersectArea(a, b) {
    const x1 = Math.max(a.l, b.l);
    const y1 = Math.max(a.t, b.t);
    const x2 = Math.min(a.r, b.r);
    const y2 = Math.min(a.b, b.b);
    return x2 > x1 && y2 > y1 ? (x2 - x1) * (y2 - y1) : 0;
  }

  function collectObstacles(vw, vh) {
    const out = [];
    const range = document.createRange();

    const addRect = (r, weight) => {
      if (!r || r.width < 2 || r.height < 2) return;
      if (r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw) return;
      out.push({ l: r.left, t: r.top, r: r.right, b: r.bottom, w: weight });
    };

    const isVisible = (el) => {
      if (!el || el.closest("#jnavPill, #jnavModal, #jlbOverlay")) return false;
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) === 0) return false;
      return true;
    };

    // 1. Strict interactive controls (must never overlap)
    const controls = document.querySelectorAll(
      'button, a[href], input, select, textarea, audio, [role="button"], [onclick], .music-btn, .music-toggle, #musicBtn, .toggle, .back, .back-btn, .next-btn, .nav-side, .nav-back, .surpriseBtn, .topbar'
    );
    for (const el of controls) {
      if (!isVisible(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.width >= vw * 0.92 && r.height >= vh * 0.65) continue;
      const isLargeCard = el.tagName === "A" && r.width > vw * 0.55 && r.height > 100;
      if (isLargeCard) {
        addRect(r, 3);
        const kids = el.querySelectorAll("h1, h2, h3, p, span, .card-title, .card-label, .card-arrow, .icon, .date-pill, .arrow, img");
        for (const k of kids) {
          if (isVisible(k)) addRect(k.getBoundingClientRect(), 4000);
        }
      } else {
        addRect(r, 12000);
      }
    }

    // 2. Readable text lines, headings, images & footer
    const textEls = document.querySelectorAll("h1, h2, h3, h4, p, li, blockquote, label, figcaption, .caption, .signature, .eyebrow, .subtitle, .intro, .timer, #timer, .date, .status, .chapter, img, footer");
    for (const el of textEls) {
      if (!isVisible(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw) continue;
      if (el.tagName === "IMG" || el.classList.contains("signature")) {
        if (r.width < vw * 0.92 || r.height < vh * 0.7) addRect(r, 700);
        continue;
      }
      for (const node of el.childNodes) {
        if (node.nodeType !== 3 || !node.nodeValue || !node.nodeValue.trim()) continue;
        try {
          range.selectNodeContents(node);
          const rects = range.getClientRects();
          for (const tr of rects) addRect(tr, 500);
        } catch {}
      }
    }
    return out;
  }

  function scoreBox(x, y, pw, ph, obsList) {
    const box = { l: x - 6, t: y - 6, r: x + pw + 6, b: y + ph + 6 };
    let score = 0;
    for (let i = 0; i < obsList.length; i++) {
      const area = intersectArea(box, obsList[i]);
      if (area > 0) score += obsList[i].w + area * (obsList[i].w >= 4000 ? 10 : 1);
    }
    return score;
  }

  function buildSlots(vw, vh, pw, ph) {
    const padX = vw < 520 ? 8 : 14;
    const padT = vw < 520 ? 8 : 12;
    const padB = vw < 520 ? 10 : 14;
    const rx = Math.max(8, vw - pw - padX);
    const lx = padX;
    const ty = padT;
    const by = Math.max(padT, vh - ph - padB);
    const midY = Math.max(padT, Math.round((vh - ph) / 2));
    const cx = Math.max(8, Math.round((vw - pw) / 2));
    const lowTop = Math.min(by, 68);
    const highBot = Math.max(padT, vh - ph - 72);
    const midTop = Math.min(by, 118);
    const midBot = Math.max(padT, vh - ph - 122);

    const base = useTopCorner
      ? [
          { id: "tr", x: rx, y: ty },
          { id: "tl", x: lx, y: ty },
          { id: "br", x: rx, y: by },
          { id: "bl", x: lx, y: by },
        ]
      : [
          { id: "tr", x: rx, y: ty },
          { id: "br", x: rx, y: by },
          { id: "tl", x: lx, y: ty },
          { id: "bl", x: lx, y: by },
        ];

    return base.concat([
      { id: "bc", x: cx, y: by },
      { id: "tc", x: cx, y: ty },
      { id: "tr2", x: rx, y: lowTop },
      { id: "tl2", x: lx, y: lowTop },
      { id: "br2", x: rx, y: highBot },
      { id: "bl2", x: lx, y: highBot },
      { id: "tr3", x: rx, y: midTop },
      { id: "tl3", x: lx, y: midTop },
      { id: "br3", x: rx, y: midBot },
      { id: "bl3", x: lx, y: midBot },
      { id: "mr", x: Math.max(8, vw - pw - 8), y: midY },
      { id: "ml", x: 8, y: midY },
    ]);
  }

  function updatePillPosition() {
    posRaf = 0;
    if (pill.classList.contains("jnav-hidden")) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = pill.getBoundingClientRect();
    const pw = Math.ceil(rect.width) || (isHome ? 40 : 112);
    const ph = Math.ceil(rect.height) || 40;
    const slots = buildSlots(vw, vh, pw, ph);
    const obsList = collectObstacles(vw, vh);

    if (curSlot) {
      const same = slots.find((s) => s.id === curSlot.id) || curSlot;
      const sx = Math.min(Math.max(8, same.x), Math.max(8, vw - pw - 8));
      const sy = Math.min(Math.max(8, same.y), Math.max(8, vh - ph - 8));
      if (scoreBox(sx, sy, pw, ph, obsList) === 0) {
        pill.style.left = sx + "px";
        pill.style.top = sy + "px";
        return;
      }
    }

    let best = slots[0];
    let bestScore = Infinity;
    for (const s of slots) {
      const sc = scoreBox(s.x, s.y, pw, ph, obsList);
      if (sc < bestScore) {
        bestScore = sc;
        best = s;
        if (sc === 0) break;
      }
    }
    curSlot = best;
    pill.style.left = best.x + "px";
    pill.style.top = best.y + "px";
  }

  function scheduleReposition() {
    if (posRaf) return;
    posRaf = requestAnimationFrame(updatePillPosition);
  }

  ensureScrollClearance();
  updatePillPosition();
  requestAnimationFrame(() => pill.classList.add("jnav-ready"));
  window.addEventListener("scroll", scheduleReposition, { passive: true });
  window.addEventListener("resize", () => { ensureScrollClearance(); scheduleReposition(); }, { passive: true });
  window.addEventListener("load", () => { ensureScrollClearance(); scheduleReposition(); });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { ensureScrollClearance(); scheduleReposition(); });
  }

  // Load shared photo lightbox on photo/memory pages (skipped cleanly on Love Book / existing multi-lightboxes)
  if (!document.getElementById("bookStage") && !document.getElementById("jlbOverlay")) {
    const lbScript = document.createElement("script");
    lbScript.src = u("site-lightbox.js?v=20261209g");
    lbScript.defer = true;
    document.body.appendChild(lbScript);
  }
})();
