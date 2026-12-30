(() => {
  if (document.getElementById("jlbOverlay")) return;
  if (document.getElementById("bookStage")) return;
  if (document.querySelector("#lightbox .lb-controls, #lightbox #preview")) return;

  const isGifOrSvg = (src) => /\.(svg|gif)(\?|#|$)/i.test(src || "");

  function extractCaption(img, card) {
    if (card) {
      const capEl = card.querySelector(".caption, .photo-caption, figcaption, .cap, .memory-caption, h3");
      if (capEl && capEl.textContent.trim()) return capEl.textContent.trim();
    }
    const alt = (img.getAttribute("alt") || "").trim();
    if (alt && !/^(photo|image|memory|img\s*\d*)$/i.test(alt)) return alt;
    return "";
  }

  function getGalleryItems() {
    const imgs = Array.from(document.querySelectorAll("img"));
    const items = [];
    const seen = new Set();

    for (const img of imgs) {
      if (img.closest(".jnav, #jnavModal, #jlbOverlay, #lightbox, #opening, #loader, #cinematicIntro, .signature, nav")) continue;
      if (img.closest("a[href]")) continue;
      const srcAttr = img.getAttribute("src") || "";
      if (!srcAttr || srcAttr.startsWith("data:") || isGifOrSvg(srcAttr) || img.hasAttribute("data-no-lightbox")) continue;
      if (/icon-(192|512)\.png/i.test(srcAttr)) continue;
      const resolvedUrl = img.currentSrc || img.src || srcAttr;
      if (/Valentine-week-new-theme\/(chocolate2?|kiss2?|promise2?|propose2?|second|first|hug2?|teddy2?|valentine2?)\.webp(\?|#|$)/i.test(resolvedUrl)) continue;

      const rect = img.getBoundingClientRect();
      const card = img.closest(".photo, .gallery-item, .memory-card, .photo-card, .moment, .editorial-card, .memory-photo, figure, article");
      if (!card && Math.max(rect.width, rect.height) < 72 && !(img.naturalWidth >= 140)) continue;

      const resolved = img.currentSrc || img.src;
      if (!resolved || seen.has(resolved)) continue;
      seen.add(resolved);

      items.push({
        el: img,
        card: card || img,
        src: resolved,
        rawSrc: srcAttr,
        caption: extractCaption(img, card),
      });
    }
    return items;
  }

  let items = getGalleryItems();
  const hasInlineGalleryOpener = typeof window.openLightbox === "function";
  if (!items.length && !hasInlineGalleryOpener) return;

  const style = document.createElement("style");
  style.textContent = `
    .jlb-clickable{cursor:zoom-in}
    #jlbOverlay{
      position:fixed;inset:0;z-index:10050;display:flex;flex-direction:column;
      align-items:center;justify-content:center;padding:62px 18px 66px;
      background:rgba(24,14,21,.9);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);
      opacity:0;visibility:hidden;pointer-events:none;transition:opacity .24s ease,visibility .24s ease;user-select:none;
      font-family:'DM Sans',system-ui,sans-serif;touch-action:none
    }
    #jlbOverlay.open{opacity:1;visibility:visible;pointer-events:auto}
    #jlbOverlay:not(.open) *{pointer-events:none!important}
    .jlb-top{
      position:fixed;top:14px;left:16px;right:16px;z-index:2;
      display:flex;align-items:center;justify-content:space-between;gap:10px;pointer-events:none
    }
    .jlb-pill{
      pointer-events:auto;display:inline-flex;align-items:center;gap:8px;
      height:36px;padding:0 14px;border-radius:999px;
      background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.26);
      color:#fff4f9;font-size:.78rem;font-weight:600;letter-spacing:.4px;
      backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
      cursor:pointer;transition:background .2s ease,transform .2s ease
    }
    .jlb-pill:hover{background:rgba(255,255,255,.24)}
    .jlb-pill.active{background:rgba(240,139,184,.38);border-color:rgba(255,190,224,.7);color:#fff}
    .jlb-pill.hidden{display:none}
    .jlb-actions{display:flex;align-items:center;gap:8px}
    .jlb-close{width:36px;padding:0;justify-content:center;font-size:1.25rem;line-height:1}
    .jlb-stage{
      position:relative;max-width:92vw;max-height:74vh;display:flex;align-items:center;justify-content:center;
      overflow:visible
    }
    #jlbImg{
      display:block;max-width:92vw;max-height:74vh;border-radius:16px;object-fit:contain;
      box-shadow:0 26px 70px rgba(0,0,0,.55);
      transform-origin:center center;transition:transform .22s ease;cursor:zoom-in;will-change:transform
    }
    #jlbImg.zoomed{cursor:grab;transition:none}
    #jlbImg.dragging{cursor:grabbing}
    .jlb-nav{
      position:fixed;top:50%;transform:translateY(-50%);z-index:2;
      width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.26);
      background:rgba(255,255,255,.14);color:#fff;font-size:1.4rem;line-height:1;
      display:grid;place-items:center;cursor:pointer;
      backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
      transition:background .2s ease,transform .2s ease
    }
    .jlb-nav:hover{background:rgba(255,255,255,.26);transform:translateY(-50%) scale(1.06)}
    .jlb-prev{left:14px}
    .jlb-next{right:14px}
    .jlb-nav.hidden{display:none}
    .jlb-caption{
      position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:2;
      max-width:min(90vw,640px);padding:8px 16px;border-radius:999px;
      background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.22);
      color:#fff4f9;font-size:.82rem;line-height:1.4;text-align:center;
      backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)
    }
    .jlb-caption:empty{display:none}
    @media(max-width:640px){
      #jlbOverlay{padding:58px 10px 64px}
      #jlbImg{max-width:96vw;max-height:72vh;border-radius:12px}
      .jlb-nav{width:38px;height:38px;font-size:1.2rem}
      .jlb-prev{left:8px}
      .jlb-next{right:8px}
    }
    @media(prefers-reduced-motion:reduce){
      #jlbOverlay,#jlbImg,.jlb-nav,.jlb-pill{transition:none!important}
    }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.id = "jlbOverlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = `
    <div class="jlb-top">
      <div class="jlb-pill" id="jlbCounter" style="cursor:default">1 / 1</div>
      <div class="jlb-actions">
        <a class="jlb-pill" id="jlbSaveBtn" download aria-label="Save photo" title="Save photo" style="text-decoration:none">↓</a>
        <button type="button" class="jlb-pill" id="jlbPlayBtn" aria-label="Toggle slideshow">▶</button>
        <button type="button" class="jlb-pill" id="jlbZoomBtn" aria-label="Toggle zoom">1×</button>
        <button type="button" class="jlb-pill jlb-close" id="jlbCloseBtn" aria-label="Close photo">×</button>
      </div>
    </div>
    <button type="button" class="jlb-nav jlb-prev" id="jlbPrevBtn" aria-label="Previous photo">‹</button>
    <div class="jlb-stage" id="jlbStage">
      <img id="jlbImg" alt="Memory preview">
    </div>
    <button type="button" class="jlb-nav jlb-next" id="jlbNextBtn" aria-label="Next photo">›</button>
    <div class="jlb-caption" id="jlbCaption"></div>
  `;
  document.body.appendChild(overlay);

  const imgEl = document.getElementById("jlbImg");
  const counterEl = document.getElementById("jlbCounter");
  const captionEl = document.getElementById("jlbCaption");
  const playBtn = document.getElementById("jlbPlayBtn");
  const zoomBtn = document.getElementById("jlbZoomBtn");
  const prevBtn = document.getElementById("jlbPrevBtn");
  const nextBtn = document.getElementById("jlbNextBtn");
  const closeBtn = document.getElementById("jlbCloseBtn");
  const saveBtn = document.getElementById("jlbSaveBtn");

  let curIdx = 0;
  let scale = 1;
  let panX = 0;
  let panY = 0;
  let prevOverflow = "";
  let playTimer = null;

  function stopPlay() {
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
    }
    playBtn.textContent = "▶";
    playBtn.classList.remove("active");
  }
  function startPlay() {
    items = getGalleryItems();
    if (items.length <= 1) return;
    stopPlay();
    playBtn.textContent = "⏸";
    playBtn.classList.add("active");
    playTimer = setInterval(() => showAt(curIdx + 1), 3200);
  }

  function applyTransform() {
    imgEl.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${scale})`;
    imgEl.classList.toggle("zoomed", scale > 1);
    zoomBtn.textContent = scale > 1 ? "2×" : "1×";
  }

  function resetZoom() {
    scale = 1;
    panX = 0;
    panY = 0;
    applyTransform();
  }

  function showAt(idx) {
    items = getGalleryItems();
    if (!items.length) return;
    curIdx = ((idx % items.length) + items.length) % items.length;
    const item = items[curIdx];
    resetZoom();
    imgEl.src = item.src;
    imgEl.alt = item.caption || "Memory photo";
    captionEl.textContent = item.caption || "";
    if (saveBtn) saveBtn.href = item.src;
    counterEl.textContent = `${curIdx + 1} / ${items.length}`;
    const single = items.length <= 1;
    prevBtn.classList.toggle("hidden", single);
    nextBtn.classList.toggle("hidden", single);
    playBtn.classList.toggle("hidden", single);
    if (single) stopPlay();
  }

  function openAt(idx, directSrc, directCaption) {
    items = getGalleryItems();
    if (!overlay.classList.contains("open")) {
      prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      overlay.classList.add("open");
      overlay.setAttribute("aria-hidden", "false");
      document.getElementById("jnavPill")?.classList.add("jnav-hidden");
    }
    if (typeof idx === "number" && idx >= 0 && items[idx]) {
      showAt(idx);
    } else if (directSrc) {
      const resolvedDirect = new URL(directSrc, location.href).href;
      const found = items.findIndex((it) => it.src === resolvedDirect || it.rawSrc === directSrc);
      if (found !== -1) {
        showAt(found);
      } else {
        resetZoom();
        imgEl.src = resolvedDirect;
        if (saveBtn) saveBtn.href = resolvedDirect;
        captionEl.textContent = directCaption || "";
        counterEl.textContent = "1 / 1";
        prevBtn.classList.add("hidden");
        nextBtn.classList.add("hidden");
        playBtn.classList.add("hidden");
        stopPlay();
      }
    }
  }

  function closeUnified() {
    if (!overlay.classList.contains("open")) return;
    stopPlay();
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = prevOverflow;
    document.getElementById("jnavPill")?.classList.remove("jnav-hidden");
    resetZoom();
    setTimeout(() => {
      if (!overlay.classList.contains("open")) imgEl.removeAttribute("src");
    }, 240);
  }

  // Override legacy single-photo openLightbox / closeLightbox if present
  window.openLightbox = (src) => openAt(-1, src, "");
  window.closeLightbox = closeUnified;

  function bindCards() {
    items = getGalleryItems();
    items.forEach((it, idx) => {
      const clickTarget = it.card || it.el;
      if (clickTarget.dataset.jlbBound) return;
      clickTarget.dataset.jlbBound = "1";
      clickTarget.classList.add("jlb-clickable");
      if (it.card && it.card.getAttribute("onclick")?.includes("openLightbox")) {
        // Inline onclick calls our overridden window.openLightbox cleanly
        return;
      }
      clickTarget.addEventListener("click", (e) => {
        if (e.target.closest("a, button, input, label")) return;
        e.stopPropagation();
        openAt(idx);
      });
    });
  }
  bindCards();

  playBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    playTimer ? stopPlay() : startPlay();
  });
  prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    stopPlay();
    showAt(curIdx - 1);
  });
  nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    stopPlay();
    showAt(curIdx + 1);
  });
  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeUnified();
  });
  zoomBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    stopPlay();
    if (scale === 1) {
      scale = 2;
      applyTransform();
    } else {
      resetZoom();
    }
  });
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay || e.target.id === "jlbStage") closeUnified();
  });

  // Double-tap / click toggle zoom + drag pan when zoomed + horizontal swipe
  let dragStart = null;
  let swipeStart = null;
  let lastTapTime = 0;

  imgEl.addEventListener("click", (e) => {
    e.stopPropagation();
    const now = Date.now();
    if (now - lastTapTime < 280) {
      stopPlay();
      scale = scale === 1 ? 2 : 1;
      if (scale === 1) {
        panX = 0;
        panY = 0;
      }
      applyTransform();
      lastTapTime = 0;
    } else {
      lastTapTime = now;
    }
  });

  imgEl.addEventListener("pointerdown", (e) => {
    if (scale > 1) {
      dragStart = { x: e.clientX - panX, y: e.clientY - panY };
      imgEl.classList.add("dragging");
      imgEl.setPointerCapture(e.pointerId);
    } else {
      swipeStart = { x: e.clientX, y: e.clientY, t: Date.now() };
    }
  });

  imgEl.addEventListener("pointermove", (e) => {
    if (dragStart && scale > 1) {
      panX = Math.max(-280, Math.min(280, e.clientX - dragStart.x));
      panY = Math.max(-280, Math.min(280, e.clientY - dragStart.y));
      applyTransform();
    }
  });

  const endPointer = (e) => {
    if (dragStart) {
      dragStart = null;
      imgEl.classList.remove("dragging");
    }
    if (swipeStart && scale === 1) {
      const dx = e.clientX - swipeStart.x;
      const dy = e.clientY - swipeStart.y;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3 && items.length > 1) {
        stopPlay();
        showAt(dx < 0 ? curIdx + 1 : curIdx - 1);
      }
      swipeStart = null;
    }
  };
  imgEl.addEventListener("pointerup", endPointer);
  imgEl.addEventListener("pointercancel", endPointer);

  document.addEventListener("keydown", (e) => {
    if (!overlay.classList.contains("open")) return;
    if (e.key === "Escape") closeUnified();
    else if (e.key === "ArrowLeft" && items.length > 1) { stopPlay(); showAt(curIdx - 1); }
    else if (e.key === "ArrowRight" && items.length > 1) { stopPlay(); showAt(curIdx + 1); }
  });
})();
