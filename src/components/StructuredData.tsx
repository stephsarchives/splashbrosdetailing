import { siteConfig } from "@/config/site";

// Renders JSON-LD structured data for Google. Lives in the body (Google reads
// JSON-LD anywhere in the DOM). Blank config fields are omitted so the markup
// never contains placeholder/false data.

const faqs: { q: string; a: string }[] = [
  {
    q: "How long does each service take?",
    a: "Exterior Refresh typically runs 1.5–2 hours. Interior Restoration takes 2–2.5 hours. The Complete Detail (our most popular) runs 3–4 hours depending on vehicle size and condition.",
  },
  {
    q: "What's the difference between Drop-Off and Mobile?",
    a: "Drop-Off means you bring your vehicle to us — the more affordable option. Mobile means we come to your home or workplace, with a small travel fee added at completion. We serve Waterloo, WI and the Buckeye / Phoenix, AZ area.",
  },
  {
    q: "Do I need to be home during mobile service?",
    a: "Not necessarily. You just need to make sure we have access to your vehicle and an outdoor water spigot nearby.",
  },
  {
    q: "Does vehicle size affect the price?",
    a: "Yes — all packages start at a base price for sedans and coupes. SUVs and trucks add $20–30, and large SUVs or 3-row vehicles add $40–50.",
  },
  {
    q: "How does the $25 deposit work?",
    a: "A $25 deposit secures your time slot and goes directly toward your final balance.",
  },
  {
    q: "What payment methods do you accept?",
    a: "All major credit and debit cards through Stripe, plus cash at the time of service.",
  },
  {
    q: "What if it rains on my appointment day?",
    a: "If rain is expected we'll reach out to reschedule exterior service at no extra charge. Interior services can usually still go ahead.",
  },
];

function buildLocalBusiness() {
  const c = siteConfig;
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    streetAddress: c.dropOffAddress,
  };
  if (c.city) address.addressLocality = c.city;
  if (c.state) address.addressRegion = c.state;
  if (c.postalCode) address.postalCode = c.postalCode;

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "AutoWash",
    name: c.name,
    image: `${c.url}/opengraph.jpg`,
    url: `${c.url}/`,
    telephone: `+1-${c.phoneDisplay}`,
    priceRange: "$$",
    address,
    sameAs: [c.instagram],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "17:00",
      },
    ],
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Car Detailing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Boat Detailing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile Detailing" } },
    ],
  };

  if (c.latitude && c.longitude) {
    data.geo = {
      "@type": "GeoCoordinates",
      latitude: c.latitude,
      longitude: c.longitude,
    };
  }
  // Serves the Waterloo, WI area + the Buckeye / Phoenix-metro area in Arizona.
  data.areaServed = [
    c.city || "Waterloo",
    "Marshall",
    "Lake Mills",
    "Watertown",
    "Jefferson",
    "Buckeye",
    "Goodyear",
    "Avondale",
    "Litchfield Park",
    "Phoenix",
  ].map((name) => ({ "@type": "City", name }));
  return data;
}

function buildFaqPage() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function StructuredData() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildLocalBusiness()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqPage()) }}
      />
    </>
  );
}
