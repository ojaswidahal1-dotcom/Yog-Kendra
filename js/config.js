/* ==========================================================================
   SITE CONFIGURATION — edit this file to update contact details site-wide.
   Every value marked [PLACEHOLDER] must be replaced with real information.
   ========================================================================== */
window.SITE_CONFIG = {
  name: "Shree Samaj Yog Kendra",
  tagline: "Breathe · Balance · Belong",

  // WhatsApp number in international format, digits only (no +, spaces or dashes).
  // [PLACEHOLDER] Replace with the real WhatsApp number, e.g. "9779812345678".
  whatsappNumber: "9770000000000",
  whatsappDefaultMessage: "Namaste! I would like to know more about Shree Samaj Yog Kendra.",

  // [PLACEHOLDER] contact details shown in header, footer and contact page
  phoneDisplay: "+977 XXX-XXXXXXX",
  phoneLink: "+9770000000000",
  email: "info@your-domain.com",
  address: "[Your street address], [City], Nepal",

  // [PLACEHOLDER] opening hours
  hours: [
    { days: "Sunday – Friday", time: "[Opening time] – [Closing time]" },
    { days: "Saturday", time: "[Opening time] – [Closing time]" }
  ],

  // [PLACEHOLDER] Google Maps embed URL. Leave empty to show a map placeholder.
  // In Google Maps: Share → Embed a map → copy the src="..." value here.
  mapEmbedUrl: "",

  // [PLACEHOLDER] Google Maps directions URL. Leave empty to hide "Get Directions" link.
  // In Google Maps: Search location → Share → Send a link → copy the URL here.
  mapDirectionsUrl: "",

  // [PLACEHOLDER] social media links. Leave a value empty ("") to hide that icon.
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/",
    tiktok: ""
  },

  announcement: "Namaste and welcome to Shree Samaj Yog Kendra — classes for every age and every level."
};

/** Build a WhatsApp click-to-chat link with a prefilled message. */
window.whatsappLink = function (message) {
  const cfg = window.SITE_CONFIG;
  const text = encodeURIComponent(message || cfg.whatsappDefaultMessage);
  return "https://wa.me/" + cfg.whatsappNumber + "?text=" + text;
};
