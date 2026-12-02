/**
 * Single source of truth for business contact details.
 * Change a number/address here and it updates everywhere on the site.
 */

const PHONE_E164 = "+966580294257"; // calls + WhatsApp (same number)
const WHATSAPP_DIGITS = "966580294257"; // wa.me requires no '+'

export const site = {
  name: {
    en: "AlHadi Cooling",
    ar: "الهادي للتبريد",
  },
  tagline: {
    en: "AC, Fridge & Washing Machine Repair in Jeddah",
    ar: "صيانة المكيفات والثلاجات والغسالات في جدة",
  },
  phoneE164: PHONE_E164,
  phoneDisplay: "+966 58 029 4257",
  telHref: `tel:${PHONE_E164}`,
  whatsappDigits: WHATSAPP_DIGITS,
  /** Pre-filled WhatsApp message; pass a service to deep-link a booking intent. */
  whatsappHref: (message?: string) =>
    `https://wa.me/${WHATSAPP_DIGITS}${
      message ? `?text=${encodeURIComponent(message)}` : ""
    }`,
  email: "alhadicooling@gmail.com",
  emailHref: "mailto:alhadicooling@gmail.com",
  address: {
    en: "2863 Amr Bin Ghaziyah St, Al Safa District, Jeddah 23452, Saudi Arabia",
    ar: "2863 شارع عمرو بن غزية، حي الصفا، جدة 23452، المملكة العربية السعودية",
  },
  city: { en: "Jeddah", ar: "جدة" },
  hours: {
    en: "8:00 AM to 12:00 AM, every day",
    ar: "٨:٠٠ صباحًا حتى ١٢:٠٠ منتصف الليل، طوال الأسبوع",
  },
  emergency: {
    en: "24/7 emergency service available",
    ar: "خدمة طوارئ متوفرة على مدار الساعة",
  },
  /** Fixed fee for the visit and full check, in Saudi riyals. Shown on the appliance cards. */
  checkPrice: { ac: 50, fridge: 100, washer: 100 },
  stats: {
    yearsExperience: 16,
    jobsDone: 2000,
  },
  mapDirectionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=21.5898380279541,39.20042419433594",
} as const;
