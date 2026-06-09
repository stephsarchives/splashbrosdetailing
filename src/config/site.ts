// ─────────────────────────────────────────────────────────────────────────────
// Splash Bros Detailing — single source of truth for business info.
// Edit values here and they update everywhere on the site (and in the SEO data).
// Fields marked TODO are left blank on purpose — fill them in to strengthen your
// local Google ranking. Blank fields are simply omitted from the SEO data so
// nothing false is ever published.
// ─────────────────────────────────────────────────────────────────────────────

export const siteConfig = {
  name: "Splash Bros Detailing",
  // Your live domain, no trailing slash. Used for canonical URL + SEO.
  url: "https://splashbrosdetailing.com",

  phoneDisplay: "602-935-0547",
  phoneHref: "tel:6029350547",

  instagram: "https://www.instagram.com/splashbrosdetailco/",
  instagramHandle: "@splashbrosdetailco",

  // Drop-off location.
  dropOffAddress: "W8594 Dunneisen Lane",

  // TODO: fill these in to power local SEO (Google "near me" results).
  // Leave as "" if unknown — blanks are safely omitted, never faked.
  city: "",
  state: "", // 2-letter, e.g. "WI"
  postalCode: "",
  latitude: "", // e.g. "44.1234"
  longitude: "", // e.g. "-88.1234"

  hours: {
    dropOff: "Mon–Fri, 9am–5pm",
    mobile: "Mon–Fri, 7am–4pm",
  },

  booking: {
    dropOff: "https://cal.com/stephen-davis-tcn1d6/car-detailing-booking-drop-off",
    mobile: "https://cal.com/stephen-davis-tcn1d6/mobile-booking",
    boat: "https://cal.com/stephen-davis-tcn1d6/boat-detailing",
    boatDeposit: "https://buy.stripe.com/cNi7sEgbLe0Q7015Py3oA00",
  },
} as const;

export type SiteConfig = typeof siteConfig;
