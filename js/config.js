/* ==========================================================================
   Site Configuration — Single Source of Truth
   Update WhatsApp number, Instagram handle, or domain here once to apply
   across every page and enquiry link on the website.
   ========================================================================== */

window.SITE_CONFIG = {
  brandName: "Vivek Viswan",
  wordmark: "VIVEK VISWAN",
  tagline: "Editorial & Contemporary Photographer",
  location: {
    city: "Kochi",
    state: "Kerala",
    country: "India",
    display: "Kochi, Kerala, India",
    serviceAreas: [
      "Kochi & Ernakulam",
      "Fort Kochi & Mattancherry",
      "Thrissur, Alappuzha & Kottayam",
      "Across Kerala, India & International Assignments"
    ]
  },
  contact: {
    // International format without '+' or spaces (replace with live number)
    whatsappNumber: "919847000000",
    whatsappDisplay: "+91 98470 00000",
    instagramHandle: "vivekviswan",
    instagramUrl: "https://www.instagram.com/vivekviswan/",
    defaultMessage:
      "Hi Vivek, I visited your portfolio and would love to discuss a photography project in Kochi."
  },
  siteUrl: "https://vivekviswan.com",
  navLinks: [
    { label: "Portfolio", href: "portfolio.html", id: "portfolio" },
    { label: "About", href: "about.html", id: "about" },
    { label: "Services", href: "services.html", id: "services" },
    { label: "Contact", href: "contact.html", id: "contact" }
  ]
};

/**
 * Builds a direct WhatsApp conversation URL with a pre-filled enquiry message.
 * @param {string} [customMessage]
 * @returns {string}
 */
window.getWhatsAppUrl = function (customMessage) {
  const num = window.SITE_CONFIG.contact.whatsappNumber;
  const msg = customMessage || window.SITE_CONFIG.contact.defaultMessage;
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
};
