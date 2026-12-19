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

  // ── Service locations ───────────────────────────────────────────────────────
  // The site shows a Wisconsin / Arizona toggle; everything (prices, booking
  // links, address) follows the chosen location.
  //   • comingSoon:true  → location shows "Launching Soon"; Book buttons route to
  //     the phone instead of Cal.com (used until that location's Cal.com exists).
  //   • carPrices/boatPrices + booking links are per-location.
  // ⚠️ ARIZONA VALUES BELOW ARE PLACEHOLDER ("comp") — confirm & replace the
  //    prices, address, and (once created) the Cal.com booking links.
  defaultLocation: "wisconsin",
  locations: {
    wisconsin: {
      id: "wisconsin",
      name: "Wisconsin",
      short: "WI",
      comingSoon: false,
      dropOffAddress: "W8594 Dunneisen Lane, Waterloo, WI 53594",
      mobileFee: "$20",
      phoneDisplay: "602-935-0547",
      phoneHref: "tel:6029350547",
      booking: {
        dropOff: "https://cal.com/stephen-davis-tcn1d6/car-detailing-booking-drop-off",
        mobile: "https://cal.com/stephen-davis-tcn1d6/mobile-booking",
        boat: "https://cal.com/stephen-davis-tcn1d6/boat-detailing",
      },
      carPrices: {
        "Exterior Refresh": { base: "$75", mobile: "$95", sizes: ["+$20", "+$40"] },
        "Complete Detail": { base: "$140", mobile: "$160", sizes: ["+$30", "+$50"] },
        "Interior Restoration": { base: "$85", mobile: "$105", sizes: ["+$20", "+$40"] },
      },
      boatPrices: { Small: "$200", "Mid-Size": "$350", Large: "$500" },
    },
    arizona: {
      id: "arizona",
      name: "Arizona",
      short: "AZ",
      comingSoon: false,
      dropOffAddress: "Arizona — address confirmed at booking",
      mobileFee: "$25",
      phoneDisplay: "602-935-0547",
      phoneHref: "tel:6029350547",
      booking: {
        dropOff: "https://cal.com/stephen-davis-tcn1d6/arizona-car-detailing-drop-off",
        mobile: "https://cal.com/stephen-davis-tcn1d6/arizona-mobile-detailing",
        boat: "https://cal.com/stephen-davis-tcn1d6/arizona-boat-detailing",
      },
      // Placeholder "comp" prices (~15% over Wisconsin) — confirm & replace
      carPrices: {
        "Exterior Refresh": { base: "$90", mobile: "$115", sizes: ["+$25", "+$45"] },
        "Complete Detail": { base: "$160", mobile: "$185", sizes: ["+$35", "+$55"] },
        "Interior Restoration": { base: "$99", mobile: "$124", sizes: ["+$25", "+$45"] },
      },
      boatPrices: { Small: "$240", "Mid-Size": "$410", Large: "$590" },
    },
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
