/* ==========================================================================
   SHARED COMPONENTS — announcement bar, header, footer, WhatsApp button.
   Each page sets <body data-root="./" or "../" data-page="home|about|...">.
   ========================================================================== */
(function () {
  const cfg = window.SITE_CONFIG;
  const body = document.body;
  const root = body.dataset.root || "./";
  const page = body.dataset.page || "";

  const ICONS = {
    whatsapp: '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3Z" fill="currentColor"/>',
    facebook: '<path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.3A22 22 0 0 0 14.6 2C12.3 2 10.7 3.4 10.7 6v2.5H8V12h2.7v10H14V12h2.7l.4-3.5Z" fill="currentColor"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/>',
    youtube: '<path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.8A27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8ZM10 15V9l5.2 3Z" fill="currentColor"/>',
    tiktok: '<path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.8a5.7 5.7 0 1 0 4.9 5.6V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6Z" fill="currentColor"/>',
    phone: '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1Z" fill="currentColor"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m3.5 6 8.5 7 8.5-7" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    pin: '<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" fill="currentColor"/>',
    clock: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    lotus: '<path d="M12 4c1.8 2 2.7 4.2 2.7 6.4 0 2.3-1 4.4-2.7 6-1.7-1.6-2.7-3.7-2.7-6C9.3 8.2 10.2 6 12 4Z M4 9.5c2.6.2 4.8 1.4 6.3 3.4.7 1 1.2 2.2 1.4 3.5-3.7-.1-6.9-2.8-7.7-6.9Z M20 9.5c-.8 4.1-4 6.8-7.7 6.9.2-1.3.7-2.5 1.4-3.5 1.5-2 3.7-3.2 6.3-3.4Z M3 18.5c2.8 1.3 5.8 2 9 2s6.2-.7 9-2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>'
  };
  window.icon = function (name, size) {
    const s = size || 20;
    return '<svg class="icon" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONS[name] || "") + "</svg>";
  };

  const NAV = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "about", label: "About Us", href: "pages/about.html" },
    { id: "programs", label: "Yoga Programs", href: "pages/yoga-programs.html" },
    { id: "retreats", label: "Retreats & Events", href: "pages/retreats.html" },
    { id: "gallery", label: "Gallery", href: "pages/gallery.html" },
    { id: "blog", label: "Blog", href: "pages/blog.html" },
    { id: "contact", label: "Contact Us", href: "pages/contact.html" }
  ];
  window.sitePath = function (p) { return root + p; };

  function socialLinks() {
    const labels = { facebook: "Facebook", instagram: "Instagram", youtube: "YouTube", tiktok: "TikTok" };
    return Object.keys(cfg.social).filter(function (k) { return cfg.social[k]; }).map(function (k) {
      return '<a href="' + cfg.social[k] + '" target="_blank" rel="noopener" aria-label="' + labels[k] + '">' + icon(k, 18) + "</a>";
    }).join("") + '<a href="' + whatsappLink() + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + icon("whatsapp", 18) + "</a>";
  }
  window.socialLinksHTML = socialLinks;

  const logo =
    '<a class="logo" href="' + root + 'index.html" aria-label="' + cfg.name + ' home">' +
    '<span class="logo-mark">' + icon("lotus", 26) + "</span>" +
    '<span class="logo-text"><span class="logo-name">Shree Samaj</span><span class="logo-sub">Yog Kendra</span></span></a>';

  const navLinks = NAV.map(function (n) {
    const current = n.id === page ? ' aria-current="page"' : "";
    return '<li><a href="' + root + n.href + '"' + current + ">" + n.label + "</a></li>";
  }).join("");

  const bookMsg = "Namaste! I would like to book a session at Shree Samaj Yog Kendra.";

  const header =
    '<a class="skip-link" href="#main">Skip to content</a>' +
    '<div class="announcement"><div class="container announcement-inner">' +
    "<p>" + cfg.announcement + "</p>" +
    '<p class="announcement-contact"><a href="tel:' + cfg.phoneLink + '">' + icon("phone", 14) + " " + cfg.phoneDisplay + "</a>" +
    '<a href="mailto:' + cfg.email + '">' + icon("mail", 14) + " " + cfg.email + "</a></p></div></div>" +
    '<header class="site-header" id="site-header"><div class="container header-inner">' + logo +
    '<nav class="main-nav" aria-label="Main navigation"><ul>' + navLinks + "</ul></nav>" +
    '<a class="btn btn-primary btn-sm header-cta" href="' + whatsappLink(bookMsg) + '" target="_blank" rel="noopener">Book a Session</a>' +
    '<button class="menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span><span></span></button>' +
    "</div></header>" +
    '<div class="mobile-menu" id="mobile-menu" aria-hidden="true"><nav aria-label="Mobile navigation"><ul>' + navLinks + "</ul></nav>" +
    '<a class="btn btn-primary" href="' + whatsappLink(bookMsg) + '" target="_blank" rel="noopener">' + icon("whatsapp", 18) + " Book a Session</a>" +
    '<div class="mobile-menu-contact"><a href="tel:' + cfg.phoneLink + '">' + cfg.phoneDisplay + '</a><a href="mailto:' + cfg.email + '">' + cfg.email + "</a></div>" +
    '<div class="social">' + socialLinks() + "</div></div>";

  const footer =
    '<footer class="site-footer"><div class="container footer-grid">' +
    '<div class="footer-brand">' + logo +
    "<p>A peaceful space for traditional yoga, meditation and mindful living — open to every age and every level.</p>" +
    '<div class="social">' + socialLinks() + "</div></div>" +
    '<div class="footer-links-col"><h2 class="footer-title">Explore</h2><ul class="footer-links">' +
    NAV.map(function (n) { return '<li><a href="' + root + n.href + '">' + n.label + "</a></li>"; }).join("") + "</ul></div>" +
    '<div class="footer-links-col"><h2 class="footer-title">Programs</h2><ul class="footer-links">' +
    window.SITE_DATA.programs.slice(0, 6).map(function (p) { return '<li><a href="' + root + "pages/yoga-programs.html#" + p.id + '">' + p.title + "</a></li>"; }).join("") + "</ul></div>" +
    '<div class="footer-contact-col"><h2 class="footer-title">Contact</h2><ul class="footer-contact">' +
    "<li>" + icon("pin", 18) + "<span>" + cfg.address + "</span></li>" +
    '<li>' + icon("phone", 18) + '<a href="tel:' + cfg.phoneLink + '">' + cfg.phoneDisplay + "</a></li>" +
    '<li>' + icon("mail", 18) + '<a href="mailto:' + cfg.email + '">' + cfg.email + "</a></li>" +
    cfg.hours.map(function (h) { return "<li>" + icon("clock", 18) + "<span>" + h.days + "<br>" + h.time + "</span></li>"; }).join("") +
    '<li>' + icon("whatsapp", 18) + '<a href="' + whatsappLink("Namaste! I have a question about Shree Samaj Yog Kendra.") + '" target="_blank" rel="noopener">Chat on WhatsApp</a></li>' +
    "</ul></div>" +
    '<div class="footer-map-col"><h2 class="footer-title">Find Us</h2>' +
    '<div class="map-slot" id="footer-map-slot">' +
    '<div class="map-pattern" aria-hidden="true"></div>' +
    '<div class="map-placeholder" style="position:relative"><div class="feature-icon">' + icon("pin", 26) + '</div>' +
    '<h3>Find Us</h3><p>Add Google Maps embed URL to <code>mapEmbedUrl</code> in <code>js/config.js</code> to show location.</p></div></div></div>' +
    '<div class="footer-bottom container"><p>&copy; <span id="year"></span> ' + cfg.name + ". All rights reserved.</p><p>" + cfg.tagline + "</p></div></footer>" +
    '<a class="wa-float" href="' + whatsappLink() + '" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">' + icon("whatsapp", 30) + '<span class="wa-float-label">Chat with us</span></a>' +
    '<button class="to-top" id="to-top" aria-label="Back to top">' + icon("arrow", 18) + "</button>";

  const headerSlot = document.getElementById("header-slot");
  const footerSlot = document.getElementById("footer-slot");
  if (headerSlot) headerSlot.outerHTML = header;
  if (footerSlot) footerSlot.outerHTML = footer;
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Fill any [data-config] element with a config value (e.g. data-config="email")
  document.querySelectorAll("[data-config]").forEach(function (el) {
    const v = cfg[el.dataset.config];
    if (typeof v === "string") el.textContent = v;
  });

  // Render Google Map in footer if configured
  function renderFooterMap() {
    const mapSlot = document.getElementById("footer-map-slot");
    if (!mapSlot) return;
    if (cfg.mapEmbedUrl && typeof cfg.mapEmbedUrl === "string" && cfg.mapEmbedUrl.trim()) {
      const url = cfg.mapEmbedUrl.trim();
      // Basic validation: ensure it's a Google Maps embed URL
      const isGoogleMaps = url.includes("google.com/maps") || url.includes("google.com/maps/embed");
      if (isGoogleMaps) {
        mapSlot.innerHTML = '<iframe src="' + url + '" title="Map showing the location of ' + cfg.name + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen style="width:100%;height:100%;border:0;border-radius:var(--radius-lg);"></iframe>' +
          (cfg.mapDirectionsUrl && cfg.mapDirectionsUrl.trim() ?
            '<div class="map-directions"><a href="' + cfg.mapDirectionsUrl.trim() + '" target="_blank" rel="noopener">' + icon("arrow", 16) + ' Get Directions</a></div>' : '');
        mapSlot.classList.add("has-map");
      } else {
        console.warn("mapEmbedUrl does not appear to be a valid Google Maps embed URL");
      }
    }
  }
  renderFooterMap();
})();
