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
  url: "https://www.splashbrosdetail.com",

  phoneDisplay: "602-935-0547",
  phoneHref: "tel:6029350547",

  instagram: "https://www.instagram.com/splashbrosdetailco/",
  instagramHandle: "@splashbrosdetailco",

  // Drop-off location.
  dropOffAddress: "W8594 Dunneisen Lane",

  // Powers local SEO (Google "near me" results).
  city: "Waterloo",
  state: "WI",
  postalCode: "53594",
  latitude: "43.1829",
  longitude: "-88.9834",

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

  // ── Promotion ──────────────────────────────────────────────────────────────
  // Set active:false to turn the whole sale off everywhere (banner + crossed-out
  // prices). percentOff drives the "regular" (was) price shown struck through —
  // keep it to a discount you'd genuinely honor so the sale is legit.
  sale: {
    active: false,
    label: "Summer Sale",
    percentOff: 20,
    blurb: "20% OFF every car & boat detail",
    cta: "Limited time — book now",
  },
} as const;

export type SiteConfig = typeof siteConfig;
