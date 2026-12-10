/* ==========================================================================
   GALLERY — category filters, masonry grid and accessible lightbox.
   ========================================================================== */
(function () {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;
  const root = document.body.dataset.root || "./";
  const items = window.SITE_DATA.gallery;
  const labels = { yoga: "Yoga Practice", meditation: "Meditation", events: "Events", retreats: "Retreats", community: "Community Activities" };
  const esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  grid.innerHTML = items.map(function (g, i) {
    return '<figure class="gallery-item reveal" data-category="' + g.category + '">' +
      '<button class="gallery-open" data-index="' + i + '" aria-label="Open image: ' + esc(g.caption) + '">' +
      '<img src="' + root + g.src + '" alt="' + esc(g.caption) + '" loading="lazy"></button>' +
      "<figcaption><span>" + labels[g.category] + "</span>" + esc(g.caption) + "</figcaption></figure>";
  }).join("");

  /* Filters */
  let visible = items.map(function (_, i) { return i; });
  const filters = document.getElementById("gallery-filters");
  const countEl = document.getElementById("gallery-count");
  function updateCount() {
    if (countEl) countEl.textContent = visible.length + (visible.length === 1 ? " photo" : " photos");
  }
  filters.addEventListener("click", function (e) {
    const btn = e.target.closest("button[data-filter]");
    if (!btn) return;
    const f = btn.dataset.filter;
    filters.querySelectorAll("button").forEach(function (b) { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-pressed", String(b === btn)); });
    visible = [];
    grid.querySelectorAll(".gallery-item").forEach(function (el, i) {
      const show = f === "all" || el.dataset.category === f;
      el.hidden = !show;
      if (show) visible.push(i);
    });
    updateCount();
  });
  updateCount();

  /* Lightbox */
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector(".lightbox-img");
  const lbCap = lb.querySelector(".lightbox-caption");
  let current = 0, lastFocus = null;

  function show(i) {
    current = i;
    const g = items[i];
    lbImg.src = root + g.src;
    lbImg.alt = esc(g.caption);
    const pos = visible.indexOf(i) + 1;
    lbCap.textContent = esc(g.caption) + " — " + pos + " / " + visible.length;
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    lb.hidden = false;
    requestAnimationFrame(function () { lb.classList.add("is-open"); });
    document.body.classList.add("menu-open");
    lb.querySelector(".lightbox-close").focus();
  }
  function close() {
    lb.classList.remove("is-open");
    lb.hidden = true;
    document.body.classList.remove("menu-open");
    if (lastFocus) lastFocus.focus();
  }
  function step(d) {
    const pos = visible.indexOf(current);
    show(visible[(pos + d + visible.length) % visible.length]);
  }

  grid.addEventListener("click", function (e) {
    const b = e.target.closest(".gallery-open");
    if (b) open(parseInt(b.dataset.index, 10));
  });
  lb.querySelector(".lightbox-close").addEventListener("click", close);
  lb.querySelector(".lightbox-prev").addEventListener("click", function () { step(-1); });
  lb.querySelector(".lightbox-next").addEventListener("click", function () { step(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lightbox-stage")) close(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "Tab") {
      const focusable = lb.querySelectorAll("button, [href]");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  /* Touch swipe */
  let sx = null;
  lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    sx = null;
  });

  if (window.initReveal) window.initReveal();
})();
