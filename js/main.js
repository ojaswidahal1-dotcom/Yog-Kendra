/* ==========================================================================
   MAIN — navigation, rendering of data-driven sections, animations, forms.
   ========================================================================== */
(function () {
  const cfg = window.SITE_CONFIG;
  const data = window.SITE_DATA;
  const root = document.body.dataset.root || "./";
  const img = function (p) { return root + p; };
  const esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Sticky header & back-to-top ---------------- */
  const header = document.getElementById("site-header");
  const toTop = document.getElementById("to-top");
  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 40);
    if (toTop) toTop.classList.toggle("is-visible", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });

  /* ---------------- Mobile menu ---------------- */
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
    if (open) { const first = menu.querySelector("a"); if (first) first.focus(); }
  }
  if (toggle) toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
  if (menu) menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu && menu.classList.contains("is-open")) { setMenu(false); toggle.focus(); } });
  window.addEventListener("resize", function () { if (window.innerWidth > 1100) setMenu(false); });

  /* ---------------- Card templates ---------------- */
  function programCard(p) {
    const msg = "Namaste! I would like to enquire about the " + p.title + " program.";
    return '<article class="card program-card reveal" data-category="' + p.category + '">' +
      '<div class="card-media"><img src="' + img(p.image) + '" alt="Illustration for ' + esc(p.title) + '" loading="lazy" width="1200" height="800"><span class="tag">' + esc(p.level) + "</span></div>" +
      '<div class="card-body"><h3 class="card-title">' + esc(p.title) + "</h3><p>" + esc(p.short) + "</p>" +
      '<div class="card-actions"><a class="link-arrow" href="' + root + "pages/yoga-programs.html#" + p.id + '">Learn more ' + icon("arrow", 16) + "</a>" +
      '<a class="btn btn-wa btn-sm" href="' + whatsappLink(msg) + '" target="_blank" rel="noopener">' + icon("whatsapp", 16) + " Enquire</a></div></div></article>";
  }

  function programDetail(p, i) {
    const msg = "Namaste! I would like to enquire about the " + p.title + " program.";
    return '<article class="program-detail reveal' + (i % 2 ? " is-reversed" : "") + '" id="' + p.id + '">' +
      '<div class="program-detail-media"><img src="' + img(p.image) + '" alt="Illustration for ' + esc(p.title) + '" loading="lazy" width="1200" height="800"></div>' +
      '<div class="program-detail-body"><span class="eyebrow">' + esc(p.level) + "</span><h3>" + esc(p.title) + "</h3><p>" + esc(p.description) + "</p>" +
      '<h4>Benefits</h4><ul class="check-list">' + p.benefits.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" +
      '<p class="schedule-note"><strong>Schedule &amp; fees:</strong> [To be confirmed — enquire for current timings]</p>' +
      '<a class="btn btn-wa" href="' + whatsappLink(msg) + '" target="_blank" rel="noopener">' + icon("whatsapp", 18) + " Enquire on WhatsApp</a></div></article>";
  }

  function retreatCard(r) {
    const msg = "Namaste! I am interested in the " + r.title + ". Could you share the details?";
    return '<article class="card retreat-card reveal">' +
      '<div class="card-media"><img src="' + img(r.image) + '" alt="Illustration for ' + esc(r.title) + '" loading="lazy" width="1200" height="800"></div>' +
      '<div class="card-body"><h3 class="card-title">' + esc(r.title) + "</h3><p>" + esc(r.summary) + "</p>" +
      '<dl class="meta-list"><div><dt>Location</dt><dd>' + esc(r.location) + "</dd></div><div><dt>Duration</dt><dd>" + esc(r.duration) + "</dd></div>" +
      "<div><dt>Dates</dt><dd>" + esc(r.dates) + "</dd></div><div><dt>Price</dt><dd>" + esc(r.price) + "</dd></div></dl>" +
      '<a class="btn btn-wa btn-sm btn-block" href="' + whatsappLink(msg) + '" target="_blank" rel="noopener">' + icon("whatsapp", 16) + " Enquire on WhatsApp</a></div></article>";
  }

  function eventCard(e) {
    const msg = "Namaste! I would like to join the " + e.title + ".";
    return '<article class="card event-card reveal">' +
      '<div class="card-media"><img src="' + img(e.image) + '" alt="Illustration for ' + esc(e.title) + '" loading="lazy" width="1200" height="800"><span class="date-badge">' + esc(e.date) + "</span></div>" +
      '<div class="card-body"><span class="eyebrow">' + esc(e.type) + '</span><h3 class="card-title">' + esc(e.title) + "</h3><p>" + esc(e.summary) + "</p>" +
      '<p class="event-meta">' + icon("clock", 15) + " " + esc(e.time) + " &nbsp;·&nbsp; " + icon("pin", 15) + " " + esc(e.location) + "</p>" +
      '<a class="link-arrow" href="' + whatsappLink(msg) + '" target="_blank" rel="noopener">Register on WhatsApp ' + icon("arrow", 16) + "</a></div></article>";
  }

  function blogCard(p) {
    const href = root + "pages/blog-detail.html?post=" + p.slug;
    return '<article class="card blog-card reveal">' +
      '<a class="card-media" href="' + href + '" tabindex="-1" aria-hidden="true"><img src="' + img(p.image) + '" alt="" loading="lazy" width="1200" height="800"></a>' +
      '<div class="card-body"><p class="post-meta"><span>' + esc(p.category) + "</span> · " + esc(p.readTime) + "</p>" +
      '<h3 class="card-title"><a href="' + href + '">' + esc(p.title) + "</a></h3><p>" + esc(p.excerpt) + "</p>" +
      '<a class="link-arrow" href="' + href + '">Read more ' + icon("arrow", 16) + "</a></div></article>";
  }
  window.blogCardHTML = blogCard;

  /* ---------------- Render data-driven sections ---------------- */
  document.querySelectorAll("[data-render]").forEach(function (el) {
    const type = el.dataset.render;
    const limit = parseInt(el.dataset.limit || "99", 10);
    let html = "";
    if (type === "programs") html = data.programs.slice(0, limit).map(programCard).join("");
    if (type === "program-details") html = data.programs.map(programDetail).join("");
    if (type === "retreats") html = data.retreats.slice(0, limit).map(retreatCard).join("");
    if (type === "events") html = data.events.slice(0, limit).map(eventCard).join("");
    if (type === "blog-preview") {
      const featured = data.posts.find(function (p) { return p.featured; }) || data.posts[0];
      const others = data.posts.filter(function (p) { return p !== featured; }).slice(0, 2);
      const href = root + "pages/blog-detail.html?post=" + featured.slug;
      html = '<article class="featured-post reveal"><a class="featured-media" href="' + href + '" tabindex="-1" aria-hidden="true"><img src="' + img(featured.image) + '" alt="" loading="lazy" width="1200" height="800"></a>' +
        '<div class="featured-body"><span class="tag tag-light">Featured</span><p class="post-meta"><span>' + esc(featured.category) + "</span> · " + esc(featured.readTime) + "</p>" +
        '<h3><a href="' + href + '">' + esc(featured.title) + "</a></h3><p>" + esc(featured.excerpt) + '</p><a class="link-arrow" href="' + href + '">Read article ' + icon("arrow", 16) + "</a></div></article>" +
        '<div class="blog-side">' + others.map(blogCard).join("") + "</div>";
    }
    if (type === "gallery-preview") {
      html = data.gallery.slice(0, limit).map(function (g, i) {
        return '<figure class="gp-item gp-' + (i + 1) + ' reveal"><img src="' + img(g.src) + '" alt="' + esc(g.caption) + '" loading="lazy"><figcaption>' + esc(g.caption) + "</figcaption></figure>";
      }).join("");
    }
    if (type === "testimonials") html = testimonialSlider();
    if (type === "past-events") {
      html = data.gallery.filter(function (g) { return g.category === "events" || g.category === "community" || g.category === "retreats"; }).slice(0, 6).map(function (g) {
        return '<figure class="gp-item reveal"><img src="' + img(g.src) + '" alt="' + esc(g.caption) + '" loading="lazy"><figcaption>' + esc(g.caption) + "</figcaption></figure>";
      }).join("");
    }
    if (type === "program-options") {
      html = '<option value="">Select a program</option>' + data.programs.map(function (p) { return "<option>" + esc(p.title) + "</option>"; }).join("") +
        "<option>Retreats &amp; Events</option><option>Other / Not sure yet</option>";
    }
    if (type === "hours") html = cfg.hours.map(function (h) { return "<li><span>" + esc(h.days) + "</span><span>" + esc(h.time) + "</span></li>"; }).join("");
    if (type === "social") html = window.socialLinksHTML();
    el.innerHTML = html;
    if (type === "testimonials") initSlider(el);
  });

  /* ---------------- WhatsApp buttons: [data-wa="message"] ---------------- */
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = whatsappLink(a.dataset.wa || undefined);
    a.target = "_blank"; a.rel = "noopener";
  });
  document.querySelectorAll("[data-tel]").forEach(function (a) { a.href = "tel:" + cfg.phoneLink; a.textContent = cfg.phoneDisplay; });
  document.querySelectorAll("[data-mail]").forEach(function (a) { a.href = "mailto:" + cfg.email; a.textContent = cfg.email; });

  /* ---------------- Testimonials slider ---------------- */
  function testimonialSlider() {
    return '<div class="slider-track">' + data.testimonials.map(function (t, i) {
      return '<figure class="testimonial' + (i === 0 ? " is-active" : "") + '" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + " of " + data.testimonials.length + '">' +
        '<span class="quote-mark" aria-hidden="true">&ldquo;</span><blockquote>' + esc(t.quote) + "</blockquote>" +
        "<figcaption><strong>" + esc(t.name) + "</strong><span>" + esc(t.detail) + "</span></figcaption></figure>";
    }).join("") + "</div>" +
      '<div class="slider-controls"><button class="slider-btn" data-dir="-1" aria-label="Previous testimonial"><span aria-hidden="true">&larr;</span></button>' +
      '<div class="slider-dots">' + data.testimonials.map(function (_, i) { return '<button class="dot' + (i === 0 ? " is-active" : "") + '" data-i="' + i + '" aria-label="Show testimonial ' + (i + 1) + '"></button>'; }).join("") + "</div>" +
      '<button class="slider-btn" data-dir="1" aria-label="Next testimonial"><span aria-hidden="true">&rarr;</span></button></div>';
  }
  function initSlider(el) {
    const slides = el.querySelectorAll(".testimonial");
    const dots = el.querySelectorAll(".dot");
    const btns = el.querySelectorAll(".slider-btn");
    let i = 0, timer;
    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle("is-active", k === i); });
      dots.forEach(function (d, k) { d.classList.toggle("is-active", k === i); });
    }
    btns.forEach(function (b) { b.addEventListener("click", function () { go(i + parseInt(b.dataset.dir, 10)); restart(); }); });
    dots.forEach(function (d) { d.addEventListener("click", function () { go(parseInt(d.dataset.i, 10)); restart(); }); });
    function restart() { clearInterval(timer); if (!reduceMotion) timer = setInterval(function () { go(i + 1); }, 6500); }
    el.addEventListener("mouseenter", function () { clearInterval(timer); });
    el.addEventListener("mouseleave", restart);
    /* Touch swipe for slider */
    let sx = null;
    el.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", function (e) {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) { go(i + (dx < 0 ? 1 : -1)); restart(); }
      sx = null;
    });
    restart();
  }

  /* ---------------- Horizontal scroller arrows ---------------- */
  document.querySelectorAll("[data-scroll]").forEach(function (b) {
    b.addEventListener("click", function () {
      const t = document.querySelector(b.dataset.scroll);
      if (!t) return;
      const card = t.firstElementChild;
      const step = card ? card.getBoundingClientRect().width + 28 : t.clientWidth * .8;
      t.scrollBy({ left: step * parseInt(b.dataset.dir, 10), behavior: reduceMotion ? "auto" : "smooth" });
    });
  });

  /* ---------------- FAQ accordion (uses <details>, one open at a time) ---------------- */
  document.querySelectorAll(".faq").forEach(function (faq) {
    faq.querySelectorAll("details").forEach(function (d) {
      d.addEventListener("toggle", function () {
        if (d.open) faq.querySelectorAll("details").forEach(function (o) { if (o !== d) o.open = false; });
      });
    });
  });

  /* ---------------- Filter tabs (programs page) ---------------- */
  document.querySelectorAll("[data-filter-group]").forEach(function (group) {
    const target = document.querySelector(group.dataset.filterGroup);
    group.addEventListener("click", function (e) {
      const btn = e.target.closest("button[data-filter]");
      if (!btn || !target) return;
      group.querySelectorAll("button").forEach(function (b) { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-pressed", String(b === btn)); });
      const f = btn.dataset.filter;
      target.querySelectorAll("[data-category]").forEach(function (c) { c.hidden = !(f === "all" || c.dataset.category === f); });
    });
    /* Keyboard navigation for filter tabs */
    group.addEventListener("keydown", function (e) {
      const buttons = group.querySelectorAll("button[data-filter]");
      const idx = Array.from(buttons).findIndex(function (b) { return b === document.activeElement; });
      if (idx === -1) return;
      let newIdx = idx;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); newIdx = (idx + 1) % buttons.length; }
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); newIdx = (idx - 1 + buttons.length) % buttons.length; }
      else if (e.key === "Home") { e.preventDefault(); newIdx = 0; }
      else if (e.key === "End") { e.preventDefault(); newIdx = buttons.length - 1; }
      if (newIdx !== idx) buttons[newIdx].focus();
    });
  });

  /* ---------------- Contact form validation (demo only) ---------------- */
  const form = document.getElementById("contact-form");
  if (form) {
    const rules = {
      name: function (v) { return v.trim().length >= 2 || "Please enter your full name."; },
      phone: function (v) {
        const val = v.trim();
        // Accept international format with +, spaces, dashes, parentheses
        return /^[\+]?[\d\s\-\(\)]{7,20}$/.test(val) || "Please enter a valid phone number.";
      },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Please enter a valid email address."; },
      program: function (v) { return v !== "" || "Please choose a program."; },
      message: function (v) { return v.trim().length >= 10 || "Please write a short message (at least 10 characters)."; }
    };
    function validate(field) {
      const rule = rules[field.name];
      if (!rule) return true;
      const res = rule(field.value);
      const err = form.querySelector("#" + field.name + "-error");
      const ok = res === true;
      field.setAttribute("aria-invalid", String(!ok));
      field.closest(".field").classList.toggle("has-error", !ok);
      if (err) err.textContent = ok ? "" : res;
      return ok;
    }
    form.querySelectorAll("input, select, textarea").forEach(function (f) {
      f.addEventListener("blur", function () { if (f.value) validate(f); });
      f.addEventListener("input", function () { if (f.getAttribute("aria-invalid") === "true") validate(f); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let firstBad = null;
      form.querySelectorAll("input, select, textarea").forEach(function (f) { if (!validate(f) && !firstBad) firstBad = f; });
      if (firstBad) { firstBad.focus(); return; }
      const v = function (n) { return form.elements[n].value.trim(); };
      const msg = "Namaste! My name is " + v("name") + ".\nI am interested in: " + v("program") + ".\nPhone: " + v("phone") + "\nEmail: " + v("email") + "\n\n" + v("message");
      const success = document.getElementById("form-success");
      success.querySelector("[data-wa-summary]").href = whatsappLink(msg);
      form.hidden = true;
      success.hidden = false;
      success.focus();
    });
    const again = document.getElementById("form-reset");
    if (again) again.addEventListener("click", function () {
      form.reset();
      form.querySelectorAll("[aria-invalid]").forEach(function (f) { f.removeAttribute("aria-invalid"); f.closest(".field").classList.remove("has-error"); });
      document.getElementById("form-success").hidden = true;
      form.hidden = false;
      form.elements.name.focus();
    });
  }

  /* ---------------- Counter animation for hero stats ---------------- */
  function initCounters() {
    const counters = document.querySelectorAll(".trust-number[data-count]");
    if (!counters.length || reduceMotion) {
      counters.forEach(function (c) { c.textContent = c.dataset.count; });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          const el = en.target;
          const target = parseInt(el.dataset.count, 10);
          const duration = 2000;
          const start = performance.now();
          function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target).toLocaleString();
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = target.toLocaleString();
          }
          requestAnimationFrame(tick);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { io.observe(c); });
  }
  initCounters();

  /* ---------------- Scroll reveal ---------------- */
  function initReveal() {
    const items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (reduceMotion || !("IntersectionObserver" in window)) { items.forEach(function (n) { n.classList.add("is-visible"); }); return; }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (n) { io.observe(n); });
  }
  window.initReveal = initReveal;
  document.documentElement.classList.add("js");
  initReveal();
})();
