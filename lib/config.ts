/**
 * Platform & Lead Generation Configuration
 * Centralizes brand naming, contact channels, lead routing, and expansion cities.
 *
 * Riding is a Shitlas product: a rental aggregator where local bike, scooty and car
 * rental partners list their fleets and customers compare rates in one place.
 */

export const siteConfig = {
  name: "Riding",
  parentBrand: "Shitlas",
  brandSubtitle: "by Shitlas",
  fullBrandName: "Riding • by Shitlas",
  platformTagline: "Compare and book bike, scooty and car rentals from local partners",
  description: "Riding by Shitlas compares bike, scooty and car rentals from verified local partners in Varanasi. See the best daily rates, doorstep delivery and 24/7 support in one place.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://riding.shitlas.com",
  currentCity: "Varanasi",
  expansionCities: ["Ayodhya", "Prayagraj", "Rishikesh", "Jaipur"],
  
  contact: {
    phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+917348745464",
    phoneDisplay: "+91 7348745464",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917348745464",
    email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "contact@awakenais.com",
    address: "Near Varanasi Cantonment Railway Station, Mahmoorganj, Varanasi, UP 221002",
    coordinates: {
      latitude: 25.3176,
      longitude: 82.9739
    },
    businessHours: {
      open: "07:00",
      close: "21:00",
      display: "7:00 AM – 9:00 PM (Everyday)"
    }
  },

  // Where customers go to search and book. Set NEXT_PUBLIC_BOOKING_URL once the dynamic
  // booking web app is live; until then customers are routed to WhatsApp.
  booking: {
    webUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
  },

  // Mobile app store links, shown to mobile visitors once set.
  app: {
    playStoreUrl: process.env.NEXT_PUBLIC_PLAY_STORE_URL || "",
    appStoreUrl: process.env.NEXT_PUBLIC_APP_STORE_URL || "",
  },

  // Conversion mode: WhatsApp now, switches to the booking web app when NEXT_PUBLIC_BOOKING_URL is set
  leadRouting: {
    mode: (process.env.NEXT_PUBLIC_BOOKING_URL ? "web_endpoint" : "whatsapp") as "whatsapp" | "web_endpoint" | "app",
    fallbackUrl: "/contact"
  }
};

/**
 * Where a "search / book" button should send a customer: the booking web app when it is
 * configured, otherwise a pre-filled WhatsApp chat.
 */
export function getBookingUrl(params?: {
  vehicle?: string;
  location?: string;
  duration?: string | number;
  customText?: string;
}): string {
  const base = siteConfig.booking.webUrl;
  if (!base) return getWhatsAppBookingUrl(params);

  const query = new URLSearchParams({ city: siteConfig.currentCity.toLowerCase() });
  if (params?.vehicle) query.set("vehicle", params.vehicle);
  if (params?.location) query.set("pickup", params.location);
  if (params?.duration) query.set("days", String(params.duration));
  query.set("utm_source", "landing");
  return `${base}${base.includes("?") ? "&" : "?"}${query.toString()}`;
}

/** True when at least one app store link is configured. */
export function hasAppLinks(): boolean {
  return Boolean(siteConfig.app.playStoreUrl || siteConfig.app.appStoreUrl);
}

/**
 * Generates a pre-filled WhatsApp lead URL for vehicle bookings
 */
export function getWhatsAppBookingUrl(params?: {
  vehicle?: string;
  location?: string;
  duration?: string | number;
  customText?: string;
}): string {
  const number = siteConfig.contact.whatsappNumber;
  let text = "Hi! I want to rent a bike/scooty/car in Varanasi.";

  if (params?.customText) {
    text = params.customText;
  } else if (params?.vehicle || params?.location) {
    const parts: string[] = ["Hi! I'd like to book a ride on Riding (by Shitlas):"];
    if (params.vehicle) parts.push(`• Vehicle: ${params.vehicle}`);
    if (params.location) parts.push(`• Pickup Hub: ${params.location}`);
    if (params.duration) parts.push(`• Duration: ${params.duration} day(s)`);
    parts.push("Please share the best available rate.");
    text = parts.join("\n");
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/**
 * Generates a pre-filled WhatsApp lead URL for fleet partners and vehicle owners
 */
export function getWhatsAppPartnerUrl(): string {
  const number = siteConfig.contact.whatsappNumber;
  const text = `Hi! I want to become a rental partner on Riding (by Shitlas) in Varanasi. Please share partner onboarding details and terms.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
