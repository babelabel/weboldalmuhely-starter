// src/config/client.ts
// ─── EDIT THIS FILE PER CLIENT ───────────────────────────────────────────────

export const client = {
  // Identity
  name: 'Weboldalműhely',
  tagline: 'Weboldalak, amik több ügyfelet hoznak',
  description:
    'Gyors, modern weboldalak fogászati rendelőknek és szépségszalonoknak Budapesten — fix áron, 10 munkanap alatt.',
  logo: '/images/logo.svg',

  // Contact
  phone: '+36 XX XXX XXXX', // TODO: replace placeholder with your real phone number (also update schema.telephone below)
  email: 'kov.abel.12@gmail.com',
  address: 'Budapest, Magyarország',
  mapEmbed: '', // paste Google Maps embed URL here

  // Booking
  bookingUrl: '', // Calendly / SimplyBook / etc. URL, or leave empty
  bookingLabel: 'Ajánlatot kérek',

  // Brand colours (override the CSS variables for this client)
  colors: {
    primary: '#1B4FE4',
    primaryDark: '#1340C0',
    accent: '#F97316',
  },

  // Navigation links
  nav: [
    { label: 'Szolgáltatások', href: '#services' },
    { label: 'Referenciák', href: '#portfolio' },
    { label: 'Rólunk', href: '#about' },
    { label: 'Kapcsolat', href: '#contact' },
  ],

  // Hero section
  hero: {
    badge: 'Fix ár · 10 munkanapos átadás',
    headline: 'A weboldal, ami\ntöbb ügyfelet hoz',
    subheadline:
      'Gyors, modern weboldalakat készítünk fogászati rendelőknek és szépségszalonoknak Budapesten — fix áron, 10 munkanap alatt.',
    ctaLabel: 'Ajánlatot kérek',
    ctaHref: 'mailto:kov.abel.12@gmail.com',
    secondaryLabel: 'Referenciáink',
    secondaryHref: '#portfolio',
    image: '/images/hero.jpg',
    highlights: ['Fix ár, meglepetések nélkül', '10 munkanap alatt kész', 'Mobilbarát & Google-kész'],
  },

  // Services section
  services: {
    heading: 'Amit kínálunk',
    subheading: 'Mindent egy helyen, amire egy ügyfeleket hozó weboldalhoz szükséged van.',
    items: [
      {
        icon: 'rocket',
        title: 'Gyors elkészítés',
        desc: 'Az oldalad 5–10 munkanap alatt élesben — nem kell hetekig vagy hónapokig várnod. Fix határidő, fix ár, meglepetések nélkül.',
      },
      {
        icon: 'mobile',
        title: 'Mobilbarát design',
        desc: 'Reszponzív, letisztult dizájn, ami telefonon, tableten és asztali gépen is tökéletesen mutat — ott, ahol az ügyfeleid több mint fele böngészik.',
      },
      {
        icon: 'search',
        title: 'Google-optimalizálás',
        desc: 'Helyi SEO, Google Cégprofil beállítás és strukturált adatok, hogy a páciensek és vendégek a környékeden is rád találjanak a keresőben.',
      },
      {
        icon: 'calendar',
        title: 'Online foglalás',
        desc: 'Beépítjük a foglalási vagy időpontkérő rendszert, így az ügyfeleid 0–24 órában foglalhatnak időpontot — neked pedig kevesebb telefonhívás.',
      },
    ],
  },

  // About section
  about: {
    heading: 'Miért minket válassz?',
    text: 'Modern technológiával és AI-eszközökkel dolgozunk, ezért gyorsabban és olcsóbban tudunk profi eredményt hozni, mint egy hagyományos ügynökség. Minden projektnél fix árat adunk — nincsenek rejtett költségek.',
    image: '~/assets/images/about.png',
  },

  // Portfolio / references section
  // Add more items here as you build demo sites — the grid fills remaining slots
  // with "Hamarosan" placeholders automatically.
  portfolio: {
    heading: 'Referenciáink',
    subheading: 'Kattints, és nézd meg élőben, hogyan dolgozunk.',
    items: [
      {
        title: 'Nexus AI',
        desc: 'MI-alapú alkalmazáskészítő és asszisztens — modern, konverzióra optimalizált landing oldal.',
        image: '~/assets/images/portfolio/nexus.png',
        url: 'https://portfolilumetra1.lovable.app/',
        tag: 'MI alkalmazás',
      },
      {
        title: 'Körömvirág & Tinta',
        desc: 'Meghitt irodalmi napló — lassú történetek és könyvajánlók meleg, olvasmányos dizájnnal.',
        image: '~/assets/images/portfolio/koromvirag.png',
        url: 'https://warm-script-sanctuary.lovable.app',
        tag: 'Irodalmi blog',
      },
      {
        title: 'Serenity',
        desc: 'Mindfulness és wellness coach oldala — nyugodt, letisztult design időpontfoglalásra hangolva.',
        image: '~/assets/images/portfolio/serenity.png',
        url: 'https://soft-light-designs.lovable.app',
        tag: 'Wellness coach',
      },
    ],
  },

  // Testimonials
  testimonials: {
    heading: 'Mit mondanak az ügyfeleink',
    subheading: 'Néhány vélemény azoktól, akikkel már együtt dolgoztunk.',
    items: [
      {
        quote:
          'Az oldal pontosan olyan lett, amilyenre vágytam — és sokkal gyorsabban, mint vártam. A foglalások száma az első hónapban érezhetően nőtt.',
        name: 'Kiss Éva',
        role: 'Szépségszalon tulajdonos',
        image: '/images/testimonials/eva.jpg',
      },
      {
        quote:
          'Profi, gyors és korrekt csapat. Minden a megbeszélt áron és határidőre készült el, a páciensek azóta online foglalnak időpontot.',
        name: 'Dr. Nagy Péter',
        role: 'Fogorvos, rendelővezető',
        image: '/images/testimonials/peter.jpg',
      },
      {
        quote:
          'Végre van egy weboldalam, amit büszkén megmutatok. Türelmesen végigvezettek mindenen, és bármikor fordulhattam hozzájuk kérdéssel.',
        name: 'Szabó Anna',
        role: 'Kozmetikus',
        image: '/images/testimonials/anna.jpg',
      },
    ],
  },

  // Pricing section
  pricing: {
    heading: 'Csomagok',
    subheading: 'Átlátható, fix árak — nincs rejtett költség, nincs meglepetés.',
    items: [
      {
        name: 'Bemutatkozó',
        price: '190 000',
        desc: 'Egyoldalas, mobilbarát weboldal',
        features: [
          '1 oldal (hero, szolgáltatások, kapcsolat)',
          'Mobilbarát design',
          'SSL + gyors betöltés',
          'Alap SEO',
          '1 módosítási kör',
          '~5 munkanap',
        ],
        cta: 'Ezt választom',
        highlighted: false,
      },
      {
        name: 'Vállalkozói',
        price: '320 000',
        desc: 'Ajánlott — több oldal, foglalás, SEO',
        features: [
          'Akár 5 oldal',
          'Online foglalás integráció',
          'Google Cégprofil beállítás',
          'Helyi SEO (séma, térkép)',
          'Galéria szekció',
          '2 módosítási kör',
          '~10 munkanap',
        ],
        cta: 'Ezt választom',
        highlighted: true,
      },
      {
        name: 'Prémium',
        price: '480 000+',
        desc: 'Egyedi, teljeskörű megoldás',
        features: [
          'Korlátlan oldal (egyeztetett)',
          'Egyedi animációk',
          'Blog / hírek szekció',
          'Szövegírás segítség',
          '3 módosítási kör',
          '~3 hét',
        ],
        cta: 'Egyeztessünk',
        highlighted: false,
      },
    ],
    carePlan: {
      name: 'Gondoskodás csomag',
      price: '12 000',
      period: 'hó',
      features: [
        'Managed tárhely',
        'Heti biztonsági mentés',
        'SSL megújítás',
        'Havi 30 perc szerkesztés',
        'Havi státuszjelentés',
      ],
    },
  },

  // Contact section
  contact: {
    heading: 'Kérj ingyenes ajánlatot',
    subheading: 'Írd le pár sorban, mire van szükséged — 24 órán belül válaszolunk.',
    benefits: [
      'Válasz 24 órán belül',
      'Ingyenes, kötelezettség nélküli konzultáció',
      'Fix árajánlat, rejtett költségek nélkül',
    ],
    steps: [
      { title: 'Kapcsolatfelvétel', desc: 'Írd meg pár sorban, mire van szükséged — mi átnézzük.' },
      { title: 'Egyeztetés', desc: '24 órán belül jelentkezünk a részletekkel és a kérdéseinkkel.' },
      { title: 'Fix ajánlat', desc: 'Pontos árat és határidőt adunk — innen már csak rajtad múlik.' },
    ],
    // Formspree endpoint — submissions arrive in your email.
    formAction: 'https://formspree.io/f/mwvjdbeq',
  },

  // SEO (for Layout.astro)
  seo: {
    title: 'Weboldalműhely — Weboldal készítés fogászatoknak és szalonoknak Budapesten',
    description:
      'Gyors, modern és mobilbarát weboldalak fogászati rendelőknek és szépségszalonoknak. Fix ár, 10 munkanapos átadás, helyi SEO.',
    ogImage: '/images/og.jpg',
    lang: 'hu',
    locale: 'hu_HU',
    siteUrl: 'https://weboldalmuhely.hu', // TODO: update once your real domain is live
  },

  // LocalBusiness schema (for Google)
  schema: {
    type: 'ProfessionalService',
    name: 'Weboldalműhely',
    telephone: '', // TODO: add your real phone number in international format, e.g. +36-30-123-4567
    address: {
      streetAddress: '',
      addressLocality: 'Budapest',
      addressCountry: 'HU',
    },
    priceRange: '190000 HUF - 480000 HUF',
    openingHours: 'Mo-Fr 09:00-18:00',
  },
} as const;

export type ClientConfig = typeof client;
