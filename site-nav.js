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
    { label: "Timeline", icon: "🗺️", href: "timeline.html" },
    { label: "Love Jar", icon: "💌", href: "love-corner.html" },
    { label: "Quiz", icon: "💘", href: "quiz.html" },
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
      { label: "Month 17", href: "anniversaries/2nd/2year/17month/17month.html" },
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
      "timeline.html": ["Home", "index.html"],
      "love-corner.html": ["Home", "index.html"],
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
  const NIGHT_KEY = "jnav_night_v1";
  const FAV_KEY = "bugu_fav_pages_v1";
  let nightOn = false;
  if (!dark) {
    try { nightOn = localStorage.getItem(NIGHT_KEY) === "1"; } catch {}
    if (nightOn) document.documentElement.classList.add("jnav-night");
  }
  const useTopCorner = true;

  const style = document.createElement("style");
  style.id = "jnavStyles";
  style.textContent = `
    @media(prefers-reduced-motion:no-preference){
      @view-transition{navigation:auto}
      html{scroll-behavior:smooth}
    }
    #jnavPill{
      position:fixed;
      top:max(12px,env(safe-area-inset-top));right:12px;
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
      -webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none;
    }
    #jnavPill.jnav-custom{right:auto;bottom:auto}
    #jnavPill.jnav-snap{
      transition:left .28s cubic-bezier(.22,1,.36,1),top .28s cubic-bezier(.22,1,.36,1),opacity .25s ease,transform .2s ease;
    }
    #jnavPill.jnav-dragging{
      transition:none!important;
      transform:scale(1.06);
      cursor:grabbing;
      touch-action:none;
      box-shadow:${dark ? "0 16px 38px rgba(0,0,0,.62),0 0 0 3px rgba(255,159,208,.28)" : "0 16px 38px rgba(182,79,131,.26),0 0 0 3px rgba(200,90,145,.2)"};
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
    @media(max-width:520px){
      #jnavPill{padding:3px;gap:1px}
      .jnav-ico{width:25px;height:25px;font-size:12px}
      .jnav-sep{height:12px}
    }

    #jnavModal{
      position:fixed;inset:0;z-index:10050;
      display:flex;align-items:center;justify-content:center;padding:16px;
      background:rgba(20,14,24,.56);
      backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
      font-family:'DM Sans',system-ui,-apple-system,sans-serif;
      opacity:0;visibility:hidden;pointer-events:none;
      transition:opacity .24s ease,visibility .24s ease;
    }
    #jnavModal.open{opacity:1;visibility:visible;pointer-events:auto}
    #jnavSheet{
      width:min(460px,100%);max-height:82dvh;overflow-y:auto;
      padding:18px 18px 16px;border-radius:26px;text-align:left;
      background:${dark ? "rgba(20,16,32,.94)" : "rgba(252,247,250,.95)"};
      color:${dark ? "#f7eef5" : "#3a3038"};
      border:1px solid ${dark ? "rgba(255,255,255,.16)" : "rgba(255,255,255,.95)"};
      box-shadow:0 24px 64px rgba(0,0,0,.32);
      transform:translateY(18px) scale(.97);opacity:0;
      transition:transform .28s cubic-bezier(.22,1,.36,1),opacity .22s ease;
    }
    #jnavModal.open #jnavSheet{transform:none;opacity:1}
    .jnav-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
    .jnav-head-actions{display:flex;align-items:center;gap:6px}
    .jnav-brand{font-size:.78rem;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;color:${dark ? "#f2a7cc" : "#b64f83"}}
    .jnav-act{
      height:30px;padding:0 10px;border-radius:999px;cursor:pointer;font-family:inherit;
      border:1px solid ${dark ? "rgba(255,255,255,.16)" : "rgba(182,79,131,.2)"};
      background:${dark ? "rgba(255,255,255,.08)" : "rgba(255,255,255,.86)"};
      color:inherit;font-size:.72rem;font-weight:600;
      display:inline-flex;align-items:center;gap:4px;
      transition:transform .18s ease,border-color .18s ease,background .18s ease;
    }
    .jnav-act:hover{transform:translateY(-1px);border-color:${dark ? "rgba(242,167,204,.55)" : "rgba(200,90,145,.5)"}}
    .jnav-act.active{
      background:${dark ? "rgba(240,139,184,.24)" : "rgba(200,90,145,.16)"};
      color:${dark ? "#ffb8da" : "#b64f83"};
      border-color:${dark ? "rgba(240,139,184,.5)" : "rgba(200,90,145,.45)"};
    }
    .jnav-fav-chip{
      display:inline-flex;align-items:center;border-radius:999px;
      background:${dark ? "rgba(255,255,255,.09)" : "rgba(255,255,255,.86)"};
      border:1px solid ${dark ? "rgba(255,255,255,.14)" : "rgba(182,79,131,.16)"};
      color:${dark ? "#f7eef5" : "#4a3744"};overflow:hidden;
    }
    .jnav-fav-chip a{padding:6px 5px 6px 11px;font-size:.73rem;font-weight:600;text-decoration:none!important;color:inherit}
    .jnav-fav-chip.active{
      background:${dark ? "rgba(240,139,184,.22)" : "rgba(200,90,145,.14)"};
      color:${dark ? "#ffb8da" : "#b64f83"};
      border-color:${dark ? "rgba(240,139,184,.48)" : "rgba(200,90,145,.4)"};
    }
    .jnav-fav-del{border:0;background:transparent;color:inherit;opacity:.62;cursor:pointer;padding:6px 9px 6px 3px;font-size:.84rem;line-height:1}
    .jnav-fav-del:hover{opacity:1;color:#d64584}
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
    .jnav-theme-row{display:flex;flex-wrap:wrap;gap:6px}
    .jnav-tchip{
      display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border-radius:999px;
      font-size:.71rem;font-weight:600;cursor:pointer;font-family:inherit;
      color:${dark ? "#f7eef5" : "#4a3744"};
      background:${dark ? "rgba(255,255,255,.08)" : "rgba(255,255,255,.86)"};
      border:1px solid ${dark ? "rgba(255,255,255,.15)" : "rgba(182,79,131,.18)"};
      transition:transform .18s ease,border-color .18s ease,background .18s ease;
    }
    .jnav-tchip:hover{transform:translateY(-1px)}
    .jnav-tchip.active{
      background:linear-gradient(135deg,#ff5c97,#9b6bff);color:#fff;border-color:transparent;
      box-shadow:0 6px 16px rgba(182,79,131,.28);
    }
    .jnav-tdot{width:8px;height:8px;border-radius:50%;flex:none;box-shadow:0 0 0 1px rgba(255,255,255,.8)}

    /* Ambient Celestial Overlay & Particle Canvas */
    #jnavFxCanvas{
      position:fixed;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;opacity:.65;
    }
    html[data-celestial]::before{
      content:"";position:fixed;inset:0;z-index:0;pointer-events:none;
      background:var(--celestial-wash, transparent);
      transition:background .6s ease;
    }

    /* Mobile Bottom Floating Dock */
    #jnavDock{
      display:none;
    }
    @media(max-width:860px){
      body{padding-bottom:calc(74px + env(safe-area-inset-bottom))!important}
      #jnavDock{
        position:fixed;left:50%;bottom:max(10px,env(safe-area-inset-bottom));
        transform:translateX(-50%);z-index:9985;
        display:flex;align-items:center;gap:4px;
        padding:5px 7px;border-radius:999px;
        background:${dark ? "rgba(18,14,28,.84)" : "rgba(255,255,255,.86)"};
        border:1px solid ${dark ? "rgba(255,255,255,.16)" : "rgba(255,255,255,.95)"};
        box-shadow:0 12px 32px rgba(0,0,0,.18);
        backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);
        font-family:'DM Sans',system-ui,-apple-system,sans-serif;
      }
      .jnav-dock-a{
        display:flex;flex-direction:column;align-items:center;justify-content:center;
        gap:1px;padding:5px 10px;border-radius:999px;text-decoration:none!important;
        color:${dark ? "#e8dce6" : "#5a3d4e"};font-size:.58rem;font-weight:700;
        letter-spacing:.02em;transition:background .2s ease,color .2s ease,transform .18s ease;
      }
      .jnav-dock-a span{font-size:14px;line-height:1}
      .jnav-dock-a.active{
        background:linear-gradient(135deg,rgba(255,92,151,.18),rgba(155,107,255,.16));
        color:${dark ? "#ff9fd0" : "#c83e7b"};
      }
      .jnav-dock-a:active{transform:scale(.92)}
    }

    /* Double-tap Heart Burst */
    .ocjt-burst{
      position:fixed;pointer-events:none;z-index:99998;font-size:18px;
      animation:ocjtBurst .9s cubic-bezier(.16,1,.3,1) forwards;
    }
    @keyframes ocjtBurst{
      0%{opacity:1;transform:translate(-50%,-50%) scale(.5) rotate(0deg)}
      100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(1.35) rotate(var(--rot))}
    }
    .jnav-res small{font-size:.68rem;opacity:.72;margin-top:2px}
    html.jnav-night{
      color-scheme:dark;--ink:#f7ebf3;--muted:#d2b9ca;
      --text-main:#f7ebf3;--text-sub:#d2b9ca;
      --card-bg:rgba(29,19,39,.94);--glass:rgba(29,19,39,.92);
      --btn-bg:rgba(44,29,58,.95);--btn-text:#f7ebf3;
    }
    html.jnav-night,html.jnav-night body{
      background:#120b18!important;
      background-image:radial-gradient(circle at 18% 12%,rgba(208,88,150,.16),transparent 42%),radial-gradient(circle at 82% 86%,rgba(128,110,206,.16),transparent 44%)!important;
      color:#f7ebf3!important;
    }
    html.jnav-night body:before{opacity:.14!important}
    html.jnav-night body:after{opacity:.04!important}
    html.jnav-night .orb,html.jnav-night .ambient-orb,html.jnav-night .hero:before{opacity:.14!important}
    html.jnav-night .card,html.jnav-night .btn,html.jnav-night .btn-box,html.jnav-night .day-card,
    html.jnav-night .anniversary-card,html.jnav-night .gallery-card,html.jnav-night .bento-card,
    html.jnav-night .seal-card,html.jnav-night .card-bg,html.jnav-night .memory-card,html.jnav-night .wish-card,
    html.jnav-night .milestone,html.jnav-night .t-item,html.jnav-night .stat-pill,html.jnav-night .counter,
    html.jnav-night .counter-wrap,html.jnav-night .search-box,html.jnav-night .search-results,html.jnav-night .jar-card,
    html.jnav-night .coupon,html.jnav-night .vault-card,html.jnav-night .fav-chip,html.jnav-night .panel,
    html.jnav-night .letter,html.jnav-night .letter-shell,html.jnav-night .memory,html.jnav-night .reason,
    html.jnav-night .promise,html.jnav-night .message-box,html.jnav-night .container,html.jnav-night .photo,
    html.jnav-night .photo-card,html.jnav-night .navbar,html.jnav-night .nav,html.jnav-night .topbar,
    html.jnav-night footer,html.jnav-night .footer,html.jnav-night [class*="bg-white"],html.jnav-night [class*="bg-rose-"]{
      background-color:rgba(30,19,43,.94)!important;
      background-image:linear-gradient(145deg,rgba(38,24,52,.94),rgba(21,13,33,.96))!important;
      border-color:rgba(244,174,214,.25)!important;color:#fdf4f9!important;
      box-shadow:0 14px 36px rgba(0,0,0,.48),inset 0 1px 0 rgba(255,255,255,.06)!important;
    }
    html.jnav-night .jar-note,html.jnav-night .timebox,html.jnav-night .special,html.jnav-night .highlight,
    html.jnav-night .heartfelt-message-box,html.jnav-night .block,html.jnav-night .secret-reveal,
    html.jnav-night #love-letter-content{
      background:rgba(20,13,28,.95)!important;background-image:none!important;
      border-color:rgba(244,174,214,.28)!important;color:#f7ebf3!important;
      box-shadow:inset 0 1px 0 rgba(255,255,255,.04),0 8px 22px rgba(0,0,0,.35)!important;
    }
    html.jnav-night .hero-art:before,html.jnav-night .art-core,html.jnav-night .heart-mark,
    html.jnav-night .jar-orb,html.jnav-night .card-icon,html.jnav-night .reason .symbol,html.jnav-night .photo-media{
      background:rgba(36,23,48,.92)!important;background-image:none!important;
      border-color:rgba(244,174,214,.26)!important;color:#ff9fd0!important;
    }
    html.jnav-night .signature,html.jnav-night .back,html.jnav-night .back-btn,html.jnav-night .nav-side,
    html.jnav-night .nav-back,html.jnav-night .pill,html.jnav-night .milestone-pill,html.jnav-night .tab-btn,
    html.jnav-night .filter-btn,html.jnav-night .filter-tab,html.jnav-night .btn-ghost,html.jnav-night .t-date,
    html.jnav-night .v-badge,html.jnav-night .date,html.jnav-night .tag,html.jnav-night .photo-num,
    html.jnav-night .t-go,html.jnav-night .search-clear,html.jnav-night .meta-pill,html.jnav-night .chip,
    html.jnav-night .bento-chip,html.jnav-night .g-fbtn:not(.active){
      background:rgba(46,30,62,.92)!important;background-image:none!important;
      border-color:rgba(244,174,214,.3)!important;color:#f8e2ef!important;
    }
    html.jnav-night h1,html.jnav-night h2,html.jnav-night h3,html.jnav-night h4,
    html.jnav-night .card-title,html.jnav-night .btn-title,html.jnav-night .t-title,
    html.jnav-night .btn-box a,html.jnav-night .day-card h2,html.jnav-night .bento-title,
    html.jnav-night .number,html.jnav-night .timebox strong,html.jnav-night .stat-pill b,
    html.jnav-night .counter-heading,html.jnav-night .k-title,html.jnav-night .jar-text,
    html.jnav-night .coupon h3,html.jnav-night .vault-card h3,html.jnav-night .memory h3,
    html.jnav-night .promise blockquote,html.jnav-night .hero h2,html.jnav-night .section-head h2{
      color:#fdf4f9!important;text-shadow:none!important;
    }
    html.jnav-night h1 em,html.jnav-night .hero h1 em{
      background:linear-gradient(90deg,#ff8ac4,#b5a4ff,#90c4ff)!important;
      -webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent!important;
    }
    html.jnav-night .bento-sub,html.jnav-night .bento-kicker,
    html.jnav-night p,html.jnav-night li,html.jnav-night small,html.jnav-night .eyebrow,
    html.jnav-night .section-kicker,html.jnav-night .kicker,html.jnav-night .subtitle,
    html.jnav-night .intro,html.jnav-night .hero-sub,html.jnav-night .card-desc,html.jnav-night .btn-desc,
    html.jnav-night .t-desc,html.jnav-night .desc,html.jnav-night .label,html.jnav-night .timebox span,
    html.jnav-night .stat-pill span,html.jnav-night .search-count,html.jnav-night .search-result-desc,
    html.jnav-night .tiny-note,html.jnav-night .gallery-tip,html.jnav-night .sub,html.jnav-night .when,
    html.jnav-night .tap,html.jnav-night .jar-meta,html.jnav-night .reset-row,html.jnav-night .secret-reveal,
    html.jnav-night [class*="text-gray-"],html.jnav-night [class*="text-purple-"],html.jnav-night [class*="text-pink-"],
    html.jnav-night .card p,html.jnav-night .reason p,html.jnav-night .container p{
      color:#dbc4d5!important;
    }
    html.jnav-night .signature-name,html.jnav-night .jar-num,html.jnav-night .c-tag,
    html.jnav-night .v-timer,html.jnav-night .t-date,html.jnav-night .t-go,html.jnav-night .arrow,
    html.jnav-night .search-icon,html.jnav-night .date-pill,html.jnav-night .reset-link,
    html.jnav-night .navbar a,html.jnav-night .nav a,html.jnav-night .search-result-title,
    html.jnav-night .card span:not(.card-title):not(.card-desc):not(.card-icon):not(.arrow),
    html.jnav-night .special span{
      color:#ff9fd0!important;
    }
    html.jnav-night .tab-btn.active,html.jnav-night .filter-btn.active,html.jnav-night .btn-primary,
    html.jnav-night .c-btn,html.jnav-night #installBanner,html.jnav-night #toggleLetterBtn,
    html.jnav-night #foreverYesBtn,html.jnav-night button[class*="bg-pink-"],html.jnav-night button[class*="from-rose-"]{
      background:linear-gradient(120deg,#c85a91,#8170c9)!important;color:#ffffff!important;border-color:transparent!important;
    }
    html.jnav-night .coupon.redeemed .c-btn{background:#4e927f!important;color:#fff!important}
    html.jnav-night #journeySearch,html.jnav-night .pass-input,html.jnav-night input,html.jnav-night textarea{
      background:rgba(20,13,28,.94)!important;color:#fdf4f9!important;border-color:rgba(244,174,214,.28)!important;
    }
    html.jnav-night #journeySearch::placeholder,html.jnav-night input::placeholder,html.jnav-night textarea::placeholder{
      color:#b496ac!important;
    }
    html.jnav-night .search-result{color:#f7ebf3!important}
    html.jnav-night .search-result:hover{background:rgba(255,255,255,.08)!important}
    html.jnav-night #jnavPill{background:rgba(22,14,32,.92)!important;border-color:rgba(244,174,214,.28)!important}
    html.jnav-night .jnav-ico{color:#fdf4f9!important}
    html.jnav-night #jnavSheet{background:rgba(22,14,32,.97)!important;color:#fdf4f9!important;border-color:rgba(244,174,214,.24)!important}
    html.jnav-night .jnav-chip,html.jnav-night .jnav-res,html.jnav-night .jnav-search,html.jnav-night .jnav-act,html.jnav-night .jnav-fav-chip{
      background:rgba(255,255,255,.08)!important;color:#fdf4f9!important;border-color:rgba(244,174,214,.2)!important;
    }
    @media(prefers-reduced-motion:reduce){
      #jnavPill,.jnav-ico,.jnav-chip,#jnavModal,#jnavSheet{transition:none!important}
    }
    html.ocjt-masonry .gallery{display:block!important;columns:3;column-gap:16px}
    html.ocjt-masonry .gallery > *{break-inside:avoid;margin-bottom:16px;display:block}
    html.ocjt-masonry .gallery img{aspect-ratio:auto!important;height:auto!important;width:100%;object-fit:cover}
    @media(max-width:760px){
      html.ocjt-masonry .gallery{columns:2;column-gap:10px}
      html.ocjt-masonry .gallery > *{margin-bottom:10px}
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
      <a class="jnav-ico" id="jnavBackBtn" href="${u(parent[1])}" draggable="false" aria-label="Back to ${parent[0]}" title="Back to ${parent[0]}">←</a>
      <span class="jnav-sep"></span>
      <button type="button" class="jnav-ico" id="jnavMenuBtn" aria-label="Quick jump menu" title="All Sections & Search">☰</button>
      <span class="jnav-sep"></span>
      <a class="jnav-ico" id="jnavHomeBtn" href="${u("index.html")}" draggable="false" aria-label="Home" title="Home">⌂</a>
    `;
  }
  pill.addEventListener("contextmenu", (e) => e.preventDefault());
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
        <span class="jnav-brand">Bugu ♥ Pugu</span>
        <div class="jnav-head-actions">
          <button type="button" class="jnav-act" id="jnavFavBtn" title="Bookmark this page">♡ Save</button>
          ${!dark ? `<button type="button" class="jnav-act" id="jnavNightBtn" aria-label="Toggle night reading mode" title="Night Reading Mode">${nightOn ? "☀️" : "🌙"}</button>` : ""}
          <button type="button" class="jnav-close" id="jnavCloseBtn" aria-label="Close">×</button>
        </div>
      </div>
      <input class="jnav-search" id="jnavSearchInput" type="search" autocomplete="off" placeholder="Search any page… (e.g. 16 month, birthday, hug)">
      ${!isHome ? `<div class="jnav-context">${contextHtml}</div>` : ""}
      <div id="jnavFavSection" style="display:none">
        <div class="jnav-sec-title">Saved Favorites ♥</div>
        <div class="jnav-sections" id="jnavFavList"></div>
      </div>
      <div class="jnav-sec-title">Chapters</div>
      <div class="jnav-sections">${sectionsHtml}</div>
      <div class="jnav-sec-title">Celestial Theme (Global)</div>
      <div class="jnav-theme-row" id="jnavThemeRow"></div>
      <div class="jnav-results" id="jnavResults"></div>
    </div>
  `;
  document.body.appendChild(modal);

  let indexCache = null;
  let indexLoading = false;
  const searchInput = document.getElementById("jnavSearchInput");
  const resultsBox = document.getElementById("jnavResults");
  const favBtn = document.getElementById("jnavFavBtn");
  const nightBtn = document.getElementById("jnavNightBtn");
  const favSection = document.getElementById("jnavFavSection");
  const favListEl = document.getElementById("jnavFavList");

  function readFavs() {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.filter((x) => x && x.href) : [];
    } catch { return []; }
  }
  function writeFavs(arr) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(arr.slice(0, 18))); } catch {}
  }
  function getPageLabel() {
    const h1 = document.querySelector("h1")?.textContent?.replace(/\s+/g, " ").trim();
    const t = (h1 && h1.length <= 42 ? h1 : document.title || rel).replace(/\s+/g, " ").trim();
    return t.slice(0, 42);
  }
  function syncFavUI() {
    const favs = readFavs();
    const isSaved = favs.some((f) => f.href === rel);
    if (favBtn) {
      favBtn.textContent = isSaved ? "♥ Saved" : "♡ Save";
      favBtn.classList.toggle("active", isSaved);
    }
    if (favSection && favListEl) {
      favSection.style.display = favs.length ? "" : "none";
      favListEl.innerHTML = favs.map((f) =>
        `<span class="jnav-fav-chip${f.href === rel ? " active" : ""}"><a href="${u(f.href)}">♥ ${escapeHtml(f.title || f.href)}</a><button type="button" class="jnav-fav-del" data-href="${escapeHtml(f.href)}" aria-label="Remove favorite">×</button></span>`
      ).join("");
    }
  }
  syncFavUI();

  if (favBtn) {
    favBtn.addEventListener("click", () => {
      const favs = readFavs();
      const idx = favs.findIndex((f) => f.href === rel);
      const added = idx === -1;
      if (!added) favs.splice(idx, 1);
      else favs.unshift({ href: rel, title: getPageLabel() });
      writeFavs(favs);
      syncFavUI();
      if (window.ocjtToast) window.ocjtToast(added ? "Saved to Favorites ♥" : "Removed from Favorites", added ? "♥" : "♡");
    });
  }
  if (favListEl) {
    favListEl.addEventListener("click", (e) => {
      const del = e.target.closest(".jnav-fav-del");
      if (!del) return;
      const href = del.getAttribute("data-href");
      writeFavs(readFavs().filter((f) => f.href !== href));
      syncFavUI();
    });
  }
  if (nightBtn) {
    nightBtn.addEventListener("click", (e) => {
      const nextNight = !nightOn;
      const applyTheme = () => {
        nightOn = nextNight;
        document.documentElement.classList.toggle("jnav-night", nightOn);
        try { localStorage.setItem(NIGHT_KEY, nightOn ? "1" : "0"); } catch {}
        nightBtn.textContent = nightOn ? "☀️" : "🌙";
        nightBtn.classList.toggle("active", nightOn);
      };
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduce && typeof document.startViewTransition === "function") {
        const r = nightBtn.getBoundingClientRect();
        const x = r.left + r.width / 2;
        const y = r.top + r.height / 2;
        const maxR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
        const vt = document.startViewTransition(applyTheme);
        vt.ready.then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxR}px at ${x}px ${y}px)`] },
            { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
          );
        }).catch(() => {});
      } else {
        applyTheme();
      }
    });
    nightBtn.classList.toggle("active", nightOn);
  }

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
    syncFavUI();
    const dlg = modal.querySelector(".jnav-dialog");
    const mBtn = document.getElementById("jnavMenuBtn");
    if (dlg && mBtn) {
      const dr = dlg.getBoundingClientRect();
      const br = mBtn.getBoundingClientRect();
      if (dr.width && br.width) {
        dlg.style.transformOrigin = `${Math.round(br.left + br.width / 2 - dr.left)}px ${Math.round(br.top + br.height / 2 - dr.top)}px`;
      }
    }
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
  const obs = new MutationObserver(syncOverlayVisibility);
  obs.observe(document.body, { attributes: true, subtree: true, attributeFilter: ["class", "style"] });
  syncOverlayVisibility();

  // Edge-panel style hold-to-drag & snap to left/right edge (saved across pages)
  const POS_KEY = "jnav_edge_pos_v1";
  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

  // Auto-place default edge pill cleanly away from visible buttons/links when user hasn't dragged it
  function autoPlaceEdgePill() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = pill.getBoundingClientRect();
    const pw = Math.ceil(rect.width) || (isHome ? 40 : 112);
    const ph = Math.ceil(rect.height) || 40;
    const candidates = [
      { left: Math.max(8, vw - pw - 8), top: 10 },
      { left: 8, top: 10 },
      { left: Math.max(10, vw - pw - 10), top: Math.max(12, vh - ph - 14) },
      { left: 10, top: Math.max(12, vh - ph - 14) },
    ];
    const obstacles = [];
    for (const el of document.querySelectorAll("a,button,input,select,textarea,.night-btn,.color-btn,.back-btn,.toggle,#musicBtn,.signature,.logo,.brand")) {
      if (el.closest("#jnavPill,#jnavModal,#jlbOverlay,.nav-hidden")) continue;
      if (el.offsetParent === null && getComputedStyle(el).position !== "fixed") continue;
      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || cs.opacity === "0") continue;
      const r = el.getBoundingClientRect();
      if (r.width < 10 || r.height < 10 || r.bottom < 0 || r.top > vh) continue;
      obstacles.push(r);
    }
    let best = candidates[0];
    let minHit = Infinity;
    for (const c of candidates) {
      const cr = { left: c.left - 4, top: c.top - 4, right: c.left + pw + 4, bottom: c.top + ph + 4 };
      let hitArea = 0;
      for (const o of obstacles) {
        const ox = Math.max(0, Math.min(cr.right, o.right) - Math.max(cr.left, o.left));
        const oy = Math.max(0, Math.min(cr.bottom, o.bottom) - Math.max(cr.top, o.top));
        hitArea += ox * oy;
      }
      if (hitArea === 0) { best = c; break; }
      if (hitArea < minHit) { minHit = hitArea; best = c; }
    }
    pill.classList.add("jnav-custom");
    pill.style.left = best.left + "px";
    pill.style.top = best.top + "px";
  }

  function applySavedEdgePos() {
    try {
      const raw = localStorage.getItem(POS_KEY);
      if (!raw) {
        autoPlaceEdgePill();
        return;
      }
      const saved = JSON.parse(raw);
      if (!saved || (saved.edge !== "left" && saved.edge !== "right")) {
        autoPlaceEdgePill();
        return;
      }
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rect = pill.getBoundingClientRect();
      const pw = Math.ceil(rect.width) || (isHome ? 40 : 112);
      const ph = Math.ceil(rect.height) || 40;
      const minY = 12;
      const maxY = Math.max(minY, vh - ph - 12);
      const x = saved.edge === "left" ? 12 : Math.max(12, vw - pw - 12);
      const y = clamp(Math.round(minY + (Number(saved.yRatio) || 0) * (maxY - minY)), minY, maxY);
      pill.classList.add("jnav-custom");
      pill.style.left = x + "px";
      pill.style.top = y + "px";
    } catch { autoPlaceEdgePill(); }
  }

  applySavedEdgePos();
  if (document.readyState !== "complete") window.addEventListener("load", applySavedEdgePos, { passive: true });
  window.addEventListener("resize", applySavedEdgePos, { passive: true });

  let holdTimer = null;
  let isDragging = false;
  let suppressClick = false;
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let origLeft = 0;
  let origTop = 0;
  let curLeft = 0;
  let curTop = 0;

  pill.addEventListener(
    "click",
    (e) => {
      if (suppressClick) {
        e.preventDefault();
        e.stopPropagation();
        suppressClick = false;
      }
    },
    true
  );

  pill.addEventListener("pointerdown", (e) => {
    if (e.button && e.button !== 0) return;
    const rect = pill.getBoundingClientRect();
    pointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    origLeft = rect.left;
    origTop = rect.top;
    curLeft = rect.left;
    curTop = rect.top;

    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => {
      isDragging = true;
      suppressClick = true;
      pill.classList.remove("jnav-snap");
      pill.classList.add("jnav-custom", "jnav-dragging");
      pill.style.left = origLeft + "px";
      pill.style.top = origTop + "px";
      try {
        pill.setPointerCapture(pointerId);
      } catch {}
      try {
        if (navigator.vibrate) navigator.vibrate(15);
      } catch {}
    }, 240);
  });

  let lastDragX = 0;
  let tiltTimer = null;

  window.addEventListener("pointermove", (e) => {
    if (holdTimer && !isDragging) {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 12) {
        clearTimeout(holdTimer);
        holdTimer = null;
      }
      return;
    }
    if (!isDragging || (pointerId !== null && e.pointerId !== pointerId)) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = pill.getBoundingClientRect();
    const pw = Math.ceil(rect.width) || (isHome ? 40 : 112);
    const ph = Math.ceil(rect.height) || 40;
    curLeft = clamp(origLeft + (e.clientX - startX), 8, Math.max(8, vw - pw - 8));
    curTop = clamp(origTop + (e.clientY - startY), 10, Math.max(10, vh - ph - 10));
    const vx = e.clientX - (lastDragX || e.clientX);
    lastDragX = e.clientX;
    const deg = clamp(vx * 0.55, -12, 12);
    pill.style.left = curLeft + "px";
    pill.style.top = curTop + "px";
    pill.style.transform = `scale(1.05) rotate(${deg.toFixed(1)}deg)`;
    clearTimeout(tiltTimer);
    tiltTimer = setTimeout(() => {
      if (isDragging) pill.style.transform = "scale(1.05) rotate(0deg)";
    }, 80);
  });

  function finishDrag(e) {
    if (holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
    if (!isDragging) return;
    isDragging = false;
    try {
      if (pointerId !== null) pill.releasePointerCapture(pointerId);
    } catch {}
    pointerId = null;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = pill.getBoundingClientRect();
    const pw = Math.ceil(rect.width) || (isHome ? 40 : 112);
    const ph = Math.ceil(rect.height) || 40;
    const edge = curLeft + pw / 2 < vw / 2 ? "left" : "right";
    const snapX = edge === "left" ? 12 : Math.max(12, vw - pw - 12);
    const minY = 12;
    const maxY = Math.max(minY, vh - ph - 12);
    const snapY = clamp(Math.round(curTop), minY, maxY);
    const yRatio = maxY > minY ? (snapY - minY) / (maxY - minY) : 0;

    pill.classList.remove("jnav-dragging");
    pill.classList.add("jnav-snap", "jnav-custom");
    pill.style.left = snapX + "px";
    pill.style.top = snapY + "px";
    pill.style.transform = "";
    lastDragX = 0;

    try {
      localStorage.setItem(POS_KEY, JSON.stringify({ edge, yRatio }));
    } catch {}

    setTimeout(() => {
      suppressClick = false;
    }, 120);
  }

  window.addEventListener("pointerup", finishDrag);
  window.addEventListener("pointercancel", finishDrag);

  // Load shared photo lightbox on photo/memory pages (skipped cleanly on Love Book / existing multi-lightboxes)
  if (!document.getElementById("bookStage") && !document.getElementById("jlbOverlay")) {
    const lbScript = document.createElement("script");
    lbScript.src = u("site-lightbox.js?v=20261229g");
    lbScript.defer = true;
    document.body.appendChild(lbScript);
  }

  // Global micro-interactions inspired by "36 Ways to Press a Button"
  if (!document.getElementById("ocjtMicroStyle")) {
    const mStyle = document.createElement("style");
    mStyle.id = "ocjtMicroStyle";
    mStyle.textContent = `
      @keyframes ocjtJelly {
        0% { transform: scale(1); }
        30% { transform: scale(0.95, 1.04); }
        60% { transform: scale(1.03, 0.98); }
        100% { transform: scale(1); }
      }
      @keyframes ocjtRipple {
        from { transform: translate(-50%, -50%) scale(0); opacity: 0.45; }
        to { transform: translate(-50%, -50%) scale(2.6); opacity: 0; }
      }
      @keyframes ocjtShake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-6px); }
        40% { transform: translateX(6px); }
        60% { transform: translateX(-4px); }
        80% { transform: translateX(4px); }
      }
      @keyframes ocjtWave {
        0%, 100% { transform: scaleY(0.35); }
        50% { transform: scaleY(1); }
      }
      .ocjt-jelly { animation: ocjtJelly 0.38s cubic-bezier(0.22, 1, 0.36, 1); }
      .ocjt-shake { animation: ocjtShake 0.38s ease; }
      .ocjt-ripple-host { position: relative; overflow: hidden; }
      .ocjt-ripple {
        position: absolute;
        width: 90px;
        height: 90px;
        border-radius: 50%;
        pointer-events: none;
        background: radial-gradient(circle, rgba(255,255,255,0.42) 0%, rgba(244,180,205,0.18) 55%, transparent 72%);
        animation: ocjtRipple 0.55s ease-out forwards;
      }
      .btn .arrow, .t-item .t-go { transition: transform 0.25s ease; }
      .btn:hover .arrow, .btn:active .arrow, .t-item:hover .t-go { transform: translateX(4px); }
      .cta-gold, .hero-btn.primary { position: relative; overflow: hidden; }
      .cta-gold::after, .hero-btn.primary::after {
        content: "";
        position: absolute;
        top: -50%;
        left: -75%;
        width: 50%;
        height: 200%;
        background: linear-gradient(120deg, transparent, rgba(255,255,255,0.38), transparent);
        transform: skewX(-20deg);
        transition: left 0.65s ease;
        pointer-events: none;
      }
      .cta-gold:hover::after, .hero-btn.primary:hover::after { left: 135%; }
      .ocjt-wave {
        display: inline-flex;
        align-items: flex-end;
        gap: 2px;
        height: 12px;
        margin-right: 4px;
        vertical-align: middle;
      }
      .ocjt-wave i {
        display: block;
        width: 2.5px;
        height: 100%;
        border-radius: 2px;
        background: currentColor;
        transform-origin: bottom;
        animation: ocjtWave 0.75s ease-in-out infinite;
      }
      .ocjt-wave i:nth-child(2) { animation-delay: 0.15s; }
      .ocjt-wave i:nth-child(3) { animation-delay: 0.3s; }
      .ocjt-burst-dot {
        position: fixed;
        pointer-events: none;
        z-index: 99999;
        font-size: 13px;
        line-height: 1;
        will-change: transform, opacity;
      }
      .ocjt-sparkle {
        position: fixed;
        pointer-events: none;
        z-index: 99998;
        font-size: 11px;
        line-height: 1;
        will-change: transform, opacity;
      }
      .ocjt-check-svg {
        width: 18px;
        height: 18px;
        vertical-align: middle;
        flex-shrink: 0;
      }
      .ocjt-check-svg path {
        fill: none;
        stroke: currentColor;
        stroke-width: 2.6;
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke-dasharray: 24;
        stroke-dashoffset: 24;
        animation: ocjtCheckDraw 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      @keyframes ocjtCheckDraw {
        to { stroke-dashoffset: 0; }
      }
      .ocjt-tab-host {
        position: relative;
      }
      .ocjt-tab-glider {
        position: absolute;
        top: 0;
        left: 0;
        border-radius: 999px;
        pointer-events: none;
        z-index: 0;
        transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1), width 0.36s cubic-bezier(0.22, 1, 0.36, 1), height 0.36s cubic-bezier(0.22, 1, 0.36, 1);
      }
      ::view-transition-old(root), ::view-transition-new(root) {
        animation: none;
        mix-blend-mode: normal;
      }
      @media (max-width: 760px) {
        .card, .btn, .btn-box, .gallery-card, .t-item, .vault-card, .coupon {
          backdrop-filter: blur(8px) !important;
          -webkit-backdrop-filter: blur(8px) !important;
        }
      }
      .btn-box { position: relative; }
      .btn-box.ocjt-box-link { cursor: pointer; }
      .btn-box.ocjt-box-link > a::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 3;
      }
    `;
    document.head.appendChild(mStyle);
  }

  window.ocjtOdometer = function (el, target, duration = 900) {
    if (!el) return;
    const end = Number(target);
    if (Number.isNaN(end)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = String(end);
      return;
    }
    const startT = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - startT) / duration);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(end * ease));
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = String(end);
    }
    requestAnimationFrame(tick);
  };

  window.ocjtAttachTabGlider = function (container, btnSelector, activeSelector, bgStyle) {
    if (!container || container.classList.contains("ocjt-tab-host")) return;
    container.classList.add("ocjt-tab-host");
    const glider = document.createElement("span");
    glider.className = "ocjt-tab-glider";
    glider.style.background = bgStyle || "linear-gradient(135deg, rgba(242,196,141,.28), rgba(240,141,168,.24))";
    container.insertBefore(glider, container.firstChild);
    function move() {
      const act = container.querySelector(activeSelector);
      if (!act) return;
      glider.style.width = act.offsetWidth + "px";
      glider.style.height = act.offsetHeight + "px";
      glider.style.transform = `translate(${act.offsetLeft}px, ${act.offsetTop}px)`;
    }
    container.querySelectorAll(btnSelector).forEach((b) => {
      b.style.position = "relative";
      b.style.zIndex = "1";
      b.addEventListener("click", () => requestAnimationFrame(move));
    });
    window.addEventListener("resize", move, { passive: true });
    requestAnimationFrame(move);
  };

  // Throttled Sparkles Pointer/Touch Trail
  let lastSparkle = 0;
  function spawnSparkle(x, y) {
    const now = performance.now();
    if (now - lastSparkle < 48 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lastSparkle = now;
    const sp = document.createElement("span");
    sp.className = "ocjt-sparkle";
    sp.textContent = Math.random() > 0.4 ? "✦" : "♥";
    sp.style.left = x + "px";
    sp.style.top = y + "px";
    sp.style.color = Math.random() > 0.5 ? "#f4d18c" : "#f29db5";
    document.body.appendChild(sp);
    const dx = (Math.random() - 0.5) * 18;
    const dy = -10 - Math.random() * 14;
    sp.animate(
      [
        { transform: "translate(-50%,-50%) scale(0.8)", opacity: 0.85 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.2)`, opacity: 0 }
      ],
      { duration: 540, easing: "ease-out", fill: "forwards" }
    );
    setTimeout(() => sp.remove(), 580);
  }
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse" || e.buttons > 0) spawnSparkle(e.clientX, e.clientY);
  }, { passive: true });

  // Desktop Magnetic Pull & Polaroid 3D Perspective Tilt
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("pointermove", (e) => {
      const btn = e.target.closest(".cta-gold, .hero-btn, .pill-btn");
      if (btn && !btn.closest("#jnavPill")) {
        const r = btn.getBoundingClientRect();
        const mx = ((e.clientX - r.left) / r.width - 0.5) * 6;
        const my = ((e.clientY - r.top) / r.height - 0.5) * 4;
        btn.style.transform = `translate(${mx.toFixed(1)}px, ${my.toFixed(1)}px)`;
        return;
      }
      const pol = e.target.closest(".polaroid, .gallery .photo");
      if (pol) {
        const r = pol.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -8;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
        pol.style.transform = `perspective(700px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) translateY(-4px)`;
      }
    }, { passive: true });
    document.addEventListener("pointerout", (e) => {
      const btn = e.target.closest(".cta-gold, .hero-btn, .pill-btn");
      if (btn) btn.style.transform = "";
      const pol = e.target.closest(".polaroid, .gallery .photo");
      if (pol && !pol.contains(e.relatedTarget)) pol.style.transform = "";
    }, { passive: true });
  }

  // Global Floating Toast Notification (bottom pill)
  const toastEl = document.createElement("div");
  toastEl.id = "ocjtToast";
  toastEl.style.cssText = "position:fixed;left:50%;bottom:68px;transform:translateX(-50%) translateY(18px);z-index:99996;display:flex;align-items:center;gap:8px;padding:9px 16px;border-radius:999px;background:rgba(22,14,32,.9);color:#fbf3ea;border:1px solid rgba(244,209,140,.35);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 14px 32px rgba(0,0,0,.3);font:600 .8rem 'DM Sans',system-ui,sans-serif;opacity:0;pointer-events:none;transition:opacity .26s ease,transform .26s cubic-bezier(.22,1,.36,1);white-space:nowrap;max-width:calc(100vw - 28px);";
  document.body.appendChild(toastEl);
  let toastTimer = null;
  window.ocjtToast = function (msg, icon = "✨") {
    toastEl.innerHTML = `<span>${icon}</span><span>${String(msg).replace(/</g, "&lt;")}</span>`;
    toastEl.style.opacity = "1";
    toastEl.style.transform = "translateX(-50%) translateY(0)";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.style.opacity = "0";
      toastEl.style.transform = "translateX(-50%) translateY(18px)";
    }, 2400);
  };

  window.ocjtBurst = function (el, opts) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el ? el.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const icons = (opts && opts.icons) || ["♥", "✨", "✦", "💗"];
    const count = (opts && opts.count) || 12;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement("span");
      dot.className = "ocjt-burst-dot";
      dot.textContent = icons[i % icons.length];
      dot.style.left = cx + "px";
      dot.style.top = cy + "px";
      dot.style.color = i % 2 === 0 ? "#f29db5" : "#f4d18c";
      document.body.appendChild(dot);
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const dist = 36 + Math.random() * 48;
      const tx = Math.cos(ang) * dist;
      const ty = Math.sin(ang) * dist - 14;
      dot.animate(
        [
          { transform: "translate(-50%,-50%) scale(0.5)", opacity: 1 },
          { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(1.15)`, opacity: 0 }
        ],
        { duration: 680 + Math.random() * 220, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "forwards" }
      );
      setTimeout(() => dot.remove(), 950);
    }
  };

  // Make entire .btn-box cards clickable anywhere (not just the inner <a> text)
  document.querySelectorAll(".btn-box").forEach((box) => {
    const link = box.querySelector("a[href]");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    if (!href || href.startsWith("#") || link.getAttribute("aria-disabled") === "true") return;
    box.classList.add("ocjt-box-link");
    box.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      link.click();
    });
  });

  document.addEventListener("pointerdown", (e) => {
    const target = e.target.closest(".btn, .btn-box.ocjt-box-link, .option-card, .day-card, .day-btn, .surprise-main, .gallery-card, .memory-card, .support-card, .anniversary-card, .card, .pill-btn, .hero-btn, .cta-gold, .tab-pill, .c-btn, .j-btn, .nav-pill, .back-btn, .back, .nav-side, .nav-back, .early-days, .special-days, .anniversary-btn, .candle-btn, .wish-card");
    if (!target || target.getAttribute("aria-disabled") === "true" || target.classList.contains("locked-card")) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (typeof target.animate === "function") {
        target.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(0.96, 1.03)" },
            { transform: "scale(1.02, 0.99)" },
            { transform: "scale(1)" }
          ],
          { duration: 340, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
      }
      if (getComputedStyle(target).position === "static") target.classList.add("ocjt-ripple-host");
      else target.style.overflow = target.style.overflow || "hidden";
      const r = target.getBoundingClientRect();
      const rip = document.createElement("span");
      rip.className = "ocjt-ripple";
      rip.style.left = (e.clientX - r.left) + "px";
      rip.style.top = (e.clientY - r.top) + "px";
      target.appendChild(rip);
      setTimeout(() => rip.remove(), 600);
    }
  }, { passive: true });

  // Top Reading Progress Line
  const scrollBar = document.createElement("div");
  scrollBar.id = "ocjtScrollProg";
  scrollBar.style.cssText = "position:fixed;top:0;left:0;height:2.5px;width:0%;z-index:99995;pointer-events:none;background:linear-gradient(90deg,#e06aa5,#f4d18c,#7e6bc7);transition:width 0.08s linear;opacity:0;";
  document.body.appendChild(scrollBar);
  function updateScrollBar() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    if (max < window.innerHeight * 0.25) {
      scrollBar.style.opacity = "0";
      return;
    }
    scrollBar.style.opacity = "1";
    const pct = Math.max(0, Math.min(100, (window.scrollY / max) * 100));
    scrollBar.style.width = pct.toFixed(1) + "%";
  }
  window.addEventListener("scroll", updateScrollBar, { passive: true });
  window.addEventListener("resize", updateScrollBar, { passive: true });
  if (document.readyState !== "complete") window.addEventListener("load", updateScrollBar, { passive: true });
  updateScrollBar();

  // Unified Floating "Now Playing" Mini-Bar for any <audio> on the page
  const npStyle = document.createElement("style");
  npStyle.textContent = `
    #ocjtNowPlaying {
      position: fixed;
      left: 50%;
      bottom: 72px;
      transform: translateX(-50%) translateY(20px);
      z-index: 9990;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 14px;
      border-radius: 999px;
      background: rgba(24, 16, 34, 0.86);
      color: #fbf3ea;
      border: 1px solid rgba(244, 209, 140, 0.35);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      box-shadow: 0 14px 34px rgba(0, 0, 0, 0.32);
      font: 600 0.78rem "DM Sans", system-ui, sans-serif;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.28s ease, transform 0.28s ease;
    }
    #ocjtNowPlaying.show {
      opacity: 1;
      pointer-events: auto;
      transform: translateX(-50%) translateY(0);
    }
    #ocjtNowPlaying button {
      appearance: none;
      border: 0;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(244, 209, 140, 0.22);
      color: #f4d18c;
      font: 700 0.72rem "DM Sans", system-ui, sans-serif;
      cursor: pointer;
    }
  `;
  document.head.appendChild(npStyle);

  const npBar = document.createElement("div");
  npBar.id = "ocjtNowPlaying";
  npBar.setAttribute("aria-live", "polite");
  npBar.innerHTML = `<span class="ocjt-wave"><i></i><i></i><i></i></span><span id="ocjtNpTitle">Playing Song</span><button type="button" id="ocjtNpPause">Pause</button>`;
  document.body.appendChild(npBar);

  let activeAudio = null;
  function inferTrackTitle(aud) {
    const src = (aud.currentSrc || aud.src || aud.querySelector?.("source")?.src || "").toLowerCase();
    if (src.includes("snowman")) return "Sia — Snowman";
    if (src.includes("newyearsday")) return "Taylor Swift — New Year's Day";
    if (src.includes("happy-birthday")) return "Birthday Song";
    if (src.includes("voice-note")) return "Voice Note";
    if (src.includes("music.mp3")) return "Our Song ♪";
    return "Playing Audio";
  }
  function showNowPlaying(aud) {
    activeAudio = aud;
    document.getElementById("ocjtNpTitle").textContent = inferTrackTitle(aud);
    npBar.classList.add("show");
    if (!aud.dataset.ocjtNpHooked) {
      aud.dataset.ocjtNpHooked = "1";
      aud.addEventListener("pause", () => { if (activeAudio === aud) npBar.classList.remove("show"); });
      aud.addEventListener("ended", () => { if (activeAudio === aud) npBar.classList.remove("show"); });
    }
  }
  const origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    const res = origPlay.apply(this, arguments);
    if (this.tagName === "AUDIO") showNowPlaying(this);
    return res;
  };
  document.addEventListener("play", (e) => {
    if (e.target && e.target.tagName === "AUDIO") showNowPlaying(e.target);
  }, true);
  document.addEventListener("pause", (e) => {
    if (e.target === activeAudio) npBar.classList.remove("show");
  }, true);
  document.addEventListener("ended", (e) => {
    if (e.target === activeAudio) npBar.classList.remove("show");
  }, true);
  document.getElementById("ocjtNpPause").addEventListener("click", () => {
    if (activeAudio && !activeAudio.paused) activeAudio.pause();
  });

  // Auto-attach tab glider on timeline & 17month so defer/load timing never misses
  const tlFilter = document.querySelector(".filter-bar, .filter-row");
  if (tlFilter) window.ocjtAttachTabGlider(tlFilter, ".filter-btn", ".filter-btn.active", "linear-gradient(135deg, rgba(214,89,146,.16), rgba(126,107,200,.14))");
  const m17Tabs = document.querySelector(".tabs-nav");
  if (m17Tabs) window.ocjtAttachTabGlider(m17Tabs, ".tab-pill", ".tab-pill.active", "linear-gradient(135deg, rgba(242,196,141,.28), rgba(240,141,168,.24))");

  // 1. Mobile Bottom Floating Dock
  const DOCK_ITEMS = [
    { icon: "🏡", label: "Home", href: "index.html" },
    { icon: "🗺️", label: "Timeline", href: "timeline.html" },
    { icon: "📷", label: "Gallery", href: "gallery.html" },
    { icon: "📖", label: "Book", href: "our-love-book.html" },
    { icon: "💌", label: "Jar", href: "love-corner.html" },
  ];
  const dock = document.createElement("nav");
  dock.id = "jnavDock";
  dock.setAttribute("aria-label", "Quick mobile dock");
  dock.innerHTML = DOCK_ITEMS.map((d) =>
    `<a class="jnav-dock-a${d.href === rel ? " active" : ""}" href="${u(d.href)}"><span>${d.icon}</span>${d.label}</a>`
  ).join("");
  document.body.appendChild(dock);

  // 2. Global 6-Theme Celestial Engine + Ambient Particle Canvas
  const CELESTIAL_KEY = "bugu_celestial_theme_v1";
  const CELESTIAL_THEMES = [
    { key: "midnight", name: "Midnight", swatch: "linear-gradient(135deg,#ffd6a5,#8a5cff)", dark: true,  meta: "#090514", fx: "stars",     colors: ["#ffd6a5","#ff9ec7","#ffffff"], wash: "radial-gradient(circle at 18% 18%,rgba(123,79,255,.16),transparent 42%),radial-gradient(circle at 84% 80%,rgba(255,140,190,.14),transparent 42%)" },
    { key: "blush",    name: "Blush",    swatch: "linear-gradient(135deg,#ff4d8d,#9b6bff)", dark: false, meta: "#fce8f3", fx: "petals",    colors: ["#ff6fa5","#ffb3cf","#c79eff"], wash: "radial-gradient(circle at 16% 16%,rgba(255,92,151,.14),transparent 40%),radial-gradient(circle at 84% 82%,rgba(155,107,255,.12),transparent 40%)" },
    { key: "vanilla",  name: "Vanilla",  swatch: "linear-gradient(135deg,#ffbe55,#d95e1a)", dark: false, meta: "#fdf3e1", fx: "bokeh",     colors: ["#ffd27d","#ff9d5c","#ffe9b8"], wash: "radial-gradient(circle at 18% 18%,rgba(255,190,85,.16),transparent 42%),radial-gradient(circle at 84% 82%,rgba(255,140,90,.12),transparent 42%)" },
    { key: "matcha",   name: "Matcha",   swatch: "linear-gradient(135deg,#2dd483,#0f8a52)", dark: false, meta: "#e6faee", fx: "fireflies", colors: ["#4ade80","#a7f3d0","#2dd4bf"], wash: "radial-gradient(circle at 18% 18%,rgba(45,212,131,.14),transparent 42%),radial-gradient(circle at 84% 82%,rgba(45,212,191,.12),transparent 42%)" },
    { key: "peach",    name: "Peach",    swatch: "linear-gradient(135deg,#ff8c61,#e63946)", dark: false, meta: "#ffece4", fx: "embers",    colors: ["#ff8c61","#ffb570","#ff5c77"], wash: "radial-gradient(circle at 18% 18%,rgba(255,120,79,.15),transparent 42%),radial-gradient(circle at 84% 82%,rgba(255,180,95,.13),transparent 42%)" },
    { key: "lavender", name: "Lavender", swatch: "linear-gradient(135deg,#c79eff,#ff85c8)", dark: true,  meta: "#110924", fx: "stars",     colors: ["#ff85c8","#c79eff","#93c5fd"], wash: "radial-gradient(circle at 18% 18%,rgba(167,130,255,.18),transparent 42%),radial-gradient(circle at 84% 82%,rgba(255,133,200,.14),transparent 42%)" },
  ];

  let celestialMode = "auto";
  try { celestialMode = localStorage.getItem(CELESTIAL_KEY) || "auto"; } catch {}

  function getIstThemeKey() {
    const h = Number(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata", hour: "2-digit", hour12: false })) % 24;
    return CELESTIAL_THEMES[Math.floor(h / 4) % 6].key;
  }

  let activeCelestial = null;
  function applyCelestial(mode) {
    celestialMode = mode;
    try { localStorage.setItem(CELESTIAL_KEY, mode); } catch {}
    const row = document.getElementById("jnavThemeRow");
    if (mode === "off") {
      activeCelestial = null;
      document.documentElement.removeAttribute("data-celestial");
      document.documentElement.style.removeProperty("--celestial-wash");
    } else {
      const k = mode === "auto" ? getIstThemeKey() : mode;
      const t = CELESTIAL_THEMES.find((x) => x.key === k) || CELESTIAL_THEMES[1];
      activeCelestial = t;
      document.documentElement.setAttribute("data-celestial", t.key);
      document.documentElement.style.setProperty("--celestial-wash", t.wash);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta && !dark) meta.setAttribute("content", t.meta);
      if (!dark && nightBtn) {
        const shouldNight = t.dark;
        if (shouldNight !== nightOn) {
          nightOn = shouldNight;
          document.documentElement.classList.toggle("jnav-night", nightOn);
          nightBtn.textContent = nightOn ? "☀️" : "🌙";
          nightBtn.classList.toggle("active", nightOn);
        }
      }
    }
    if (row) {
      row.querySelectorAll(".jnav-tchip").forEach((b) => b.classList.toggle("active", b.dataset.cmode === mode));
    }
  }

  const themeRow = document.getElementById("jnavThemeRow");
  if (themeRow) {
    const items = [
      { mode: "auto", label: "⏱ Auto (IST 4h)", swatch: "linear-gradient(135deg,#ff5c97,#ffd6a5,#8a5cff)" },
      ...CELESTIAL_THEMES.map((t) => ({ mode: t.key, label: t.name, swatch: t.swatch })),
      { mode: "off", label: "Classic", swatch: "#d8ccd4" },
    ];
    items.forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "jnav-tchip";
      btn.dataset.cmode = it.mode;
      btn.innerHTML = `<span class="jnav-tdot" style="background:${it.swatch}"></span>${it.label}`;
      btn.addEventListener("click", () => {
        applyCelestial(it.mode);
        if (window.ocjtToast) window.ocjtToast(`Theme: ${it.label}`, "✨");
      });
      themeRow.appendChild(btn);
    });
  }

  const fxCanvas = document.createElement("canvas");
  fxCanvas.id = "jnavFxCanvas";
  fxCanvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(fxCanvas);
  const fxCtx = fxCanvas.getContext("2d");
  const fxParts = Array.from({ length: 22 }, () => ({
    x: Math.random(), y: Math.random(), r: 1.5 + Math.random() * 2.5,
    vx: (Math.random() - 0.5) * 0.0005, vy: -0.0003 - Math.random() * 0.0006,
    phase: Math.random() * 6.28, ci: Math.floor(Math.random() * 3),
  }));
  function sizeFx() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = window.innerWidth * dpr;
    fxCanvas.height = window.innerHeight * dpr;
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  sizeFx();
  window.addEventListener("resize", sizeFx, { passive: true });
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    (function loopFx() {
      const cw = window.innerWidth, ch = window.innerHeight;
      fxCtx.clearRect(0, 0, cw, ch);
      if (activeCelestial) {
        const fx = activeCelestial.fx;
        for (const p of fxParts) {
          p.phase += 0.02;
          if (fx === "petals") { p.y += 0.0007; p.x += Math.sin(p.phase) * 0.0005; if (p.y > 1.04) { p.y = -0.04; p.x = Math.random(); } }
          else { p.x += p.vx; p.y += p.vy * 0.6; if (p.y < -0.04) p.y = 1.04; if (p.x < -0.04) p.x = 1.04; if (p.x > 1.04) p.x = -0.04; }
          fxCtx.save();
          fxCtx.globalAlpha = 0.22 + 0.35 * (0.5 + 0.5 * Math.sin(p.phase));
          fxCtx.fillStyle = activeCelestial.colors[p.ci % activeCelestial.colors.length];
          fxCtx.beginPath();
          fxCtx.arc(p.x * cw, p.y * ch, p.r, 0, Math.PI * 2);
          fxCtx.fill();
          fxCtx.restore();
        }
      }
      requestAnimationFrame(loopFx);
    })();
  }
  applyCelestial(celestialMode);

  // 3. Double-Tap Heart Burst on Photos & Cards
  function spawnBurst(x, y) {
    const icons = ["♥", "✦", "♡", "✨"];
    const cols = activeCelestial ? activeCelestial.colors : ["#ff4d8d", "#9b6bff", "#ffd6a5"];
    for (let i = 0; i < 7; i++) {
      const el = document.createElement("span");
      el.className = "ocjt-burst";
      el.textContent = icons[i % icons.length];
      el.style.left = x + "px";
      el.style.top = y + "px";
      el.style.color = cols[i % cols.length];
      el.style.setProperty("--dx", (Math.random() * 84 - 42).toFixed(0) + "px");
      el.style.setProperty("--dy", (-32 - Math.random() * 60).toFixed(0) + "px");
      el.style.setProperty("--rot", (Math.random() * 50 - 25).toFixed(0) + "deg");
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 920);
    }
  }
  document.addEventListener("dblclick", (e) => {
    if (e.target.closest("img, .card, .memory-card, .counter-wrap, .hero")) {
      spawnBurst(e.clientX, e.clientY);
    }
  });
  if (rel.startsWith("gallery/gallery_") && document.querySelector(".gallery")) {
    document.documentElement.classList.add("ocjt-masonry");
  }
})();
