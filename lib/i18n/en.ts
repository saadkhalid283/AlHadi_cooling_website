export const en = {
  dir: "ltr" as "ltr" | "rtl",
  nav: {
    services: "Services",
    whyUs: "Why Us",
    reviews: "Reviews",
    faq: "FAQ",
    contact: "Contact",
  },
  cta: {
    call: "Call Now",
    whatsapp: "WhatsApp",
    bookNow: "Book Now",
    getQuote: "Get a Free Quote",
    book: (service: string) => `Book ${service}`,
  },
  common: {
    callUs: "Call us",
    messageUs: "Message us on WhatsApp",
    langLabel: "العربية",
    emergency: "24/7 Emergency",
  },
  menu: {
    open: "Menu",
    search: "Search",
    close: "Close",
    title: "Find what you need",
    placeholder: "AC, fridge, washing machine…",
    clear: "Clear",
    noResults: "Nothing matched that. Message us and we will help.",
    groups: {
      sections: "Go to",
      services: "Services",
      questions: "Questions",
    },
  },
  hero: {
    status: "Open now. We answer 24/7 across Jeddah.",
    problems: ["AC not cooling?", "Fridge warm?", "Washer stuck?"],
    titleSolve: "One Jeddah team fixes all three. Today.",
    subtitle:
      "16+ years repairing air conditioning, refrigerators and washing machines across Jeddah. You get a clear price before we start, and every repair is backed by our written guarantee.",
    priceNote:
      "We agree the price with you before any work begins. No hidden charges and no surprises on the bill.",
    imageAlt:
      "An AlHadi Cooling technician servicing a refrigerator in a Jeddah home, with a wall mounted air conditioner and a washing machine in the same room",
    imageCaption: "One technician, one visit: AC, refrigeration and laundry.",
    responseValue: "Under 60 min",
    responseLabel: "Typical emergency response time",
    guaranteeValue: "Written guarantee",
    guaranteeLabel: "On every repair we carry out",
    certifiedValue: "Certified technicians",
    certifiedLabel: "Trained and qualified, not subcontracted",
    experienceValue: "16+ years experience",
    appliances: {
      heading: "What needs fixing?",
      cta: "Get help now",
      cur: "SAR",
      visit: "Visit and full check",
      seal: "Visit + check",
      fee: "A fixed fee. We then tell you the repair price before we start.",
      assure: "Repair price agreed before we start",
      items: [
        {
          label: "Air Conditioning",
          symptoms: ["Not cooling", "Water leak", "Loud noise", "Needs gas"],
          waMessage:
            "Hi AlHadi Cooling, I have a problem with my air conditioner. Can you help?",
        },
        {
          label: "Fridge & Freezer",
          symptoms: ["Warm inside", "Not freezing", "Leaking", "Running loud"],
          waMessage:
            "Hi AlHadi Cooling, I have a problem with my refrigerator/freezer. Can you help?",
        },
        {
          label: "Washing Machine",
          symptoms: ["Will not drain", "Will not spin", "Error code", "Leaking"],
          waMessage:
            "Hi AlHadi Cooling, I have a problem with my washing machine. Can you help?",
        },
      ],
    },
    stats: {
      years: "16+ years in Jeddah",
      jobs: "2,000+ jobs completed",
      area: "All Jeddah districts",
      guarantee: "Licensed & guaranteed",
    },
  },
  services: {
    eyebrow: "What we do",
    title: "AC, fridges and washing machines",
    subtitle:
      "One trusted team for every appliance in your home or business across Jeddah, with fast response and guaranteed work.",
    categories: [
      {
        name: "Air Conditioning",
        tagline: "Split, window and central units. Any brand.",
      },
      {
        name: "Refrigeration",
        tagline: "Fridges, freezers and water coolers, home or commercial.",
      },
      {
        name: "Washing Machines",
        tagline: "Front and top load machines, all major brands.",
      },
    ],
    items: [
      {
        title: "AC Installation",
        desc: "Professional split, window and central AC installation, sized and fitted right the first time.",
      },
      {
        title: "AC Repair",
        desc: "Fast diagnosis and repair for weak cooling, leaks, noises and breakdowns, any brand.",
      },
      {
        title: "AC Maintenance",
        desc: "Scheduled servicing and deep cleaning that keeps your units efficient and your bills low.",
      },
      {
        title: "AC Gas Refill",
        desc: "Refrigerant top up and leak fixing so your AC cools cold again, fast.",
      },
      {
        title: "Duct Cleaning",
        desc: "Thorough duct and vent cleaning for cleaner air and healthier airflow at home or work.",
      },
      {
        title: "Refrigerator Repair",
        desc: "Cooling, compressor and thermostat repairs for all refrigerator brands.",
      },
      {
        title: "Washing Machine Repair",
        desc: "Drainage, drum and electronics fixes for front and top load machines.",
      },
      {
        title: "Freezer Repair",
        desc: "Restore proper freezing for home and commercial freezers, quickly.",
      },
      {
        title: "Water Cooler Repair",
        desc: "Repairs and servicing for water coolers and dispensers of every type.",
      },
    ],
    more: {
      text: "Need something not listed here?",
      cta: "Ask us on WhatsApp",
    },
  },
  process: {
    eyebrow: "What happens next",
    title: "From your message to a working machine",
    subtitle:
      "No call centre, no waiting on a quote you never asked for. Four steps, and you know the price before anyone picks up a tool.",
    steps: [
      {
        title: "Tell us what is wrong",
        desc: "Call or send one WhatsApp message. A photo of the unit or the error code helps us arrive with the right parts.",
      },
      {
        title: "We agree the price",
        desc: "You get a clear quote for the work before we start. If you do not want to go ahead, that is fine.",
      },
      {
        title: "A technician comes to you",
        desc: "Same day across Jeddah wherever we can, and within the hour for emergencies. We arrive with tools and common parts.",
      },
      {
        title: "Fixed, and guaranteed",
        desc: "We test the repair with you, clean up, and back the work with our written guarantee.",
      },
    ],
  },
  why: {
    eyebrow: "Why AlHadi",
    title: "Why Jeddah trusts AlHadi Cooling",
    subtitle:
      "Honest work, fast response, and a guarantee on every job. Here is what sets us apart.",
    items: [
      {
        title: "Fast, same day service",
        desc: "We answer 24/7 and aim to reach you the same day, often within the hour for emergencies.",
      },
      {
        title: "Certified, experienced technicians",
        desc: "Qualified technicians on our own team, not subcontractors. 16+ years and 2,000+ jobs across Jeddah, trained on every major AC and appliance brand.",
      },
      {
        title: "Transparent pricing",
        desc: "Clear quotes before we start. No hidden charges and no surprises on the bill.",
      },
      {
        title: "Guaranteed workmanship",
        desc: "Every repair is backed by our written guarantee. If it is not fixed right, we make it right.",
      },
      {
        title: "Genuine spare parts",
        desc: "We fit quality, genuine parts so your repair lasts and keeps performing.",
      },
      {
        title: "All of Jeddah covered",
        desc: "From Al Safa to the whole city, our team comes to your home or business.",
      },
    ],
    stats: [
      { value: "16+", label: "Years of experience" },
      { value: "2,000+", label: "Jobs completed" },
      { value: "<60 min", label: "Typical response" },
      { value: "24/7", label: "Emergency service" },
    ],
    cta: {
      title: "Ready to get cool again?",
      subtitle: "Talk to a real technician now, no call centers.",
    },
  },
  // ⚠️ PLACEHOLDER TESTIMONIALS: the names and quotes below were written as
  // filler, not collected from real customers. Replace with real Google
  // reviews before running paid traffic: invented testimonials breach Google
  // Ads policy and are the fastest way to lose a skeptical buyer.
  reviews: {
    eyebrow: "Customer stories",
    title: "Loved by homes and businesses in Jeddah",
    subtitle:
      "What people across Jeddah say after we have been out to fix something.",
    items: [
      {
        rating: 5,
        text: "My AC stopped cooling on the hottest day of the year. I called in the morning and a technician was here by noon, fixed fast, fair price, very professional.",
        name: "Mohammed Al Harbi",
        meta: "AC Repair · Al Safa",
      },
      {
        rating: 5,
        text: "They installed two split units in my apartment with clean work and no mess left behind. They explained everything and the price was exactly as quoted.",
        name: "Sara Al Ghamdi",
        meta: "AC Installation · Al Rawdah",
      },
      {
        rating: 5,
        text: "I called close to midnight when our AC failed with kids at home. They actually answered and came the same night. Real lifesavers.",
        name: "Khalid Al Zahrani",
        meta: "Emergency Service · Al Naeem",
      },
      {
        rating: 5,
        text: "My fridge stopped and I expected to buy a new one. Their technician found the fault and repaired it for a reasonable cost. Honest people.",
        name: "Fatimah Al Otaibi",
        meta: "Refrigerator Repair · Al Hamra",
      },
      {
        rating: 5,
        text: "We use AlHadi for regular maintenance across our offices. Always on time, always reliable, and the units run noticeably better.",
        name: "Abdullah Nasser",
        meta: "Maintenance · Business owner",
      },
      {
        rating: 5,
        text: "Quick response, polite technician, and they fixed my washing machine in the same visit. I will definitely call them again.",
        name: "Noura Al Shehri",
        meta: "Washing Machine Repair · Al Safa",
      },
    ],
    ctaText: "Want service like this? We are one message away.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions, answered",
    subtitle:
      "Everything you need to know before you call. Still unsure? Message us anytime.",
    items: [
      {
        q: "Do you charge for a quote?",
        a: "We give you a clear quote before any work begins, with no hidden charges. Tell us the issue and we will share an estimate, and for most jobs the price is agreed upfront.",
      },
      {
        q: "How fast can you come?",
        a: "We answer 24/7 and aim to reach you the same day anywhere in Jeddah, often within the hour for emergencies. WhatsApp is the quickest way to reach us.",
      },
      {
        q: "Which areas of Jeddah do you cover?",
        a: "We serve all of Jeddah, from Al Safa and the surrounding districts to the wider city. If you are in Jeddah, we can help.",
      },
      {
        q: "Do you work on all brands?",
        a: "Yes. Our technicians are trained on all major AC and home appliance brands for installation, repair and maintenance.",
      },
      {
        q: "Is your work guaranteed?",
        a: "Every repair is backed by our written guarantee. If the same issue comes back, we put it right.",
      },
      {
        q: "Do you offer emergency service at night?",
        a: "Yes, we provide 24/7 emergency service. If your AC fails late at night or on a weekend, call us and we will do our best to reach you quickly.",
      },
      {
        q: "How can I pay?",
        a: "We accept convenient options including cash and bank transfer. Just ask us about payment when you book.",
      },
      {
        q: "What services do you provide?",
        a: "AC installation, repair, maintenance and gas refill, duct cleaning, plus refrigerator, washing machine, freezer and water cooler repair across Jeddah.",
      },
    ],
    help: {
      title: "Still have questions?",
      subtitle: "Talk to us directly, we are happy to help.",
    },
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Talk to AlHadi Cooling",
    subtitle:
      "Call, message, or visit us. We are ready to help across Jeddah, day or night.",
    emergencyTitle: "AC emergency?",
    emergencySubtitle: "We provide 24/7 emergency call out across Jeddah.",
    labels: {
      phone: "Call us",
      whatsapp: "Chat on WhatsApp",
      email: "Email us",
      address: "Visit us",
      hours: "Working hours",
      directions: "Get directions",
      areaTitle: "We come to you",
      areaText: "Our technicians visit homes and businesses across Jeddah. Call or send a WhatsApp message and tell us your district.",
    },
  },
  gallery: {
    eyebrow: "How we work",
    title: "Every job, done properly",
    subtitle:
      "A glimpse of the services we deliver across Jeddah, from quick fixes to full installations and tune ups.",
    captions: [
      "AC Maintenance",
      "AC Gas Refill",
      "AC Installation",
      "Refrigerator Repair",
      "Washing Machine Repair",
    ],
  },
};
