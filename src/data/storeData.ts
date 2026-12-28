export const BUSINESS = {
  name: 'Al Harm Printers',
  tagline: 'Digital Printing Service',
  rating: 5.0,
  reviewCount: 161,
  addressLine1: '3, Press Market, Aminpur Bazar',
  addressLine2: 'Clock Tower, Faisalabad, 38000, Pakistan',
  fullAddress: '3, Press Market, Aminpur Bazar, Clock Tower, Faisalabad, 38000, Pakistan',
  plusCode: 'C3CH+62 Faisalabad, Pakistan',
  phoneDisplay: '+92 333 6509512',
  phoneHref: 'tel:+923336509512',
  whatsappNumber: '923336509512',
  facebookUrl: 'https://www.facebook.com',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Al+Harm+Printers+3+Press+Market+Aminpur+Bazar+Clock+Tower+Faisalabad+38000+Pakistan',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=C3CH%2B62+Faisalabad%2C+Pakistan',
  serviceOptions: ['Onsite services'],
  freeDeliveryThreshold: 5000,
};

export interface OpeningHour {
  day: string;
  dayIndex: number; // 0 = Sun, 1 = Mon, ... 5 = Fri, 6 = Sat
  hours: string;
  isClosed: boolean;
  openHour?: number;
  closeHour?: number;
}

export const OPENING_HOURS: OpeningHour[] = [
  { day: 'Monday', dayIndex: 1, hours: '10:00 AM – 10:00 PM', isClosed: false, openHour: 10, closeHour: 22 },
  { day: 'Tuesday', dayIndex: 2, hours: '10:00 AM – 10:00 PM', isClosed: false, openHour: 10, closeHour: 22 },
  { day: 'Wednesday', dayIndex: 3, hours: '10:00 AM – 10:00 PM', isClosed: false, openHour: 10, closeHour: 22 },
  { day: 'Thursday', dayIndex: 4, hours: '10:00 AM – 10:00 PM', isClosed: false, openHour: 10, closeHour: 22 },
  { day: 'Friday', dayIndex: 5, hours: 'Closed', isClosed: true },
  { day: 'Saturday', dayIndex: 6, hours: '10:00 AM – 10:00 PM', isClosed: false, openHour: 10, closeHour: 22 },
  { day: 'Sunday', dayIndex: 0, hours: '10:00 AM – 10:00 PM', isClosed: false, openHour: 10, closeHour: 22 },
];

export interface LiveShopStatus {
  isOpen: boolean;
  label: string;
  detail: string;
  currentDayIndex: number;
}

export function getLiveShopStatus(now: Date = new Date()): LiveShopStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Karachi',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '10';
  const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '0';

  const dayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const currentDayIndex = dayMap[weekdayStr] ?? 1;
  const hour = Number(hourStr) === 24 ? 0 : Number(hourStr);
  const minute = Number(minuteStr);
  const currentMinutes = hour * 60 + minute;
  const todayRule = OPENING_HOURS.find((h) => h.dayIndex === currentDayIndex) ?? OPENING_HOURS[0];

  if (todayRule.isClosed) {
    return {
      isOpen: false,
      label: 'Closed today',
      detail: 'Opens Saturday 10:00 AM (PKT)',
      currentDayIndex,
    };
  }

  const openMinutes = (todayRule.openHour ?? 10) * 60;
  const closeMinutes = (todayRule.closeHour ?? 22) * 60;

  if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
    return {
      isOpen: true,
      label: 'Open now',
      detail: 'Closes 10:00 PM (PKT)',
      currentDayIndex,
    };
  }

  if (currentMinutes < openMinutes) {
    return {
      isOpen: false,
      label: 'Closed now',
      detail: 'Opens today 10:00 AM (PKT)',
      currentDayIndex,
    };
  }

  const tomorrowIndex = (currentDayIndex + 1) % 7;
  const tomorrowRule = OPENING_HOURS.find((h) => h.dayIndex === tomorrowIndex);
  const nextOpenText = tomorrowRule?.isClosed
    ? 'Opens Saturday 10:00 AM (PKT)'
    : 'Opens tomorrow 10:00 AM (PKT)';

  return {
    isOpen: false,
    label: 'Closed now',
    detail: nextOpenText,
    currentDayIndex,
  };
}

export type ServiceId =
  | 'business-printing'
  | 'digital-printing'
  | 'offset-printing'
  | 'visiting-cards'
  | 'brochures-flyers'
  | 'banners-flex';

export interface ServiceItem {
  id: ServiceId;
  title: string;
  subtitle: string;
  description: string;
  turnaround: string;
  bestFor: string;
  highlights: string[];
  linkedCategory: ProductCategory;
}

export type ProductCategory = 'all' | 'stationery' | 'marketing' | 'large-format' | 'stickers';

export interface ProductOption {
  label: string;
  priceMultiplier: number;
}

export interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  category: Exclude<ProductCategory, 'all'>;
  visualType: 'business-cards' | 'flyers' | 'brochures' | 'posters' | 'banners' | 'stickers';
  basePrice: number; // PKR for minimum quantity
  compareAtPrice: number;
  discountPercent: number;
  unitLabel: string;
  quantities: { qty: number; multiplier: number }[];
  sizes: ProductOption[];
  papers: ProductOption[];
  finishes: ProductOption[];
  turnaround: string;
  featured: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-printing',
    title: 'Business Printing',
    subtitle: 'Professional Prints for Your Business',
    description:
      'Complete office printing packages including letterheads, envelopes, invoice books, NCR carbonless pads, and presentation folders tailored for Faisalabad businesses.',
    turnaround: '1–2 working days',
    bestFor: 'Textile mills, offices, clinics, retailers',
    highlights: ['Matching brand color calibration', 'Single or double-sided stock', 'Bulk trade pricing available'],
    linkedCategory: 'stationery',
  },
  {
    id: 'digital-printing',
    title: 'Digital Printing',
    subtitle: 'High Quality Digital Printing',
    description:
      'Crisp full-color digital press output ideal when you need fast turnaround on low to medium quantities with vivid photographic detail and exact text sharpness.',
    turnaround: 'Same day – 24 hours',
    bestFor: 'Urgent runs, proofs, event invites, catalogs',
    highlights: ['Zero plate setup delay', 'Variable data & numbering ready', 'Up to 350gsm art card support'],
    linkedCategory: 'marketing',
  },
  {
    id: 'offset-printing',
    title: 'Offset Printing',
    subtitle: 'Perfect for Large Volume Orders',
    description:
      'Commercial multi-color offset runs engineered for thousands of flyers, brochures, tags, and packaging inserts with unmatched ink density and low per-piece rates.',
    turnaround: '2–4 working days',
    bestFor: 'Large campaigns, garment tags, catalogs',
    highlights: ['Lowest cost per piece at volume', 'Consistent Pantone-matched ink', 'Wide choice of GSM weights'],
    linkedCategory: 'marketing',
  },
  {
    id: 'visiting-cards',
    title: 'Visiting Cards',
    subtitle: 'Premium Quality Visiting Cards',
    description:
      'Make an unmistakable first impression with precision-trimmed visiting cards on thick 300–350gsm card stock, with optional soft-touch matte, spot UV, or gold foil.',
    turnaround: 'Same day – 24 hours',
    bestFor: 'Founders, executives, sales teams, shops',
    highlights: ['Standard 3.5 × 2 in precision cut', 'Double-sided full CMYK', 'Corner rounding option available'],
    linkedCategory: 'stationery',
  },
  {
    id: 'brochures-flyers',
    title: 'Brochures & Flyers',
    subtitle: 'Marketing Materials That Impress',
    description:
      'Attention-grabbing A5/A4 flyers, pamphlets, bi-fold and tri-fold brochures printed on glossy or matte art paper with crisp automated creasing and folding.',
    turnaround: '1–2 working days',
    bestFor: 'Product launches, academies, restaurants',
    highlights: ['128gsm to 250gsm art paper', 'Clean scored tri-fold & bi-fold', 'Sharp typography & image fidelity'],
    linkedCategory: 'marketing',
  },
  {
    id: 'banners-flex',
    title: 'Banners & Flex',
    subtitle: 'Eye-Catching Prints in Large Formats',
    description:
      'Large-format vibrant flex prints, shopfront fascias, X-standees, roll-up banners, and panaflex boards engineered for outdoor durability in Faisalabad weather.',
    turnaround: 'Same day',
    bestFor: 'Shop signage, exhibitions, sales events',
    highlights: ['Star flex & vinyl media', 'UV-resistant outdoor inks', 'Metal eyelets & pole pockets'],
    linkedCategory: 'large-format',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'prod-business-cards',
    name: 'Business Cards',
    subtitle: '350gsm matte or gloss visiting cards',
    description:
      'Premium double-sided visiting cards printed in high resolution with sharp edge trimming and smooth lamination options for executives and growing businesses.',
    category: 'stationery',
    visualType: 'business-cards',
    basePrice: 1200,
    compareAtPrice: 1650,
    discountPercent: 27,
    unitLabel: 'cards',
    quantities: [
      { qty: 100, multiplier: 0.65 },
      { qty: 250, multiplier: 0.85 },
      { qty: 500, multiplier: 1 },
      { qty: 1000, multiplier: 1.75 },
    ],
    sizes: [
      { label: 'Standard (3.5 × 2 in)', priceMultiplier: 1 },
      { label: 'Square (2.5 × 2.5 in)', priceMultiplier: 1.15 },
      { label: 'Rounded Corners', priceMultiplier: 1.12 },
    ],
    papers: [
      { label: '300gsm Art Card', priceMultiplier: 1 },
      { label: '350gsm Heavy Card', priceMultiplier: 1.2 },
      { label: 'Textured Ivory Stock', priceMultiplier: 1.35 },
    ],
    finishes: [
      { label: 'Matte Lamination', priceMultiplier: 1 },
      { label: 'Gloss Lamination', priceMultiplier: 1 },
      { label: 'Spot UV Highlight', priceMultiplier: 1.35 },
      { label: 'Gold Foil Accent', priceMultiplier: 1.6 },
    ],
    turnaround: 'Same day – 24 hrs',
    featured: true,
  },
  {
    id: 'prod-flyers',
    name: 'Flyers & Pamphlets',
    subtitle: 'A5 / A4 full-color promo flyers',
    description:
      'Vibrant promotional flyers printed on bright coated art paper — ideal for store openings, tuition academies, menus, and city-wide distribution campaigns.',
    category: 'marketing',
    visualType: 'flyers',
    basePrice: 2800,
    compareAtPrice: 3800,
    discountPercent: 26,
    unitLabel: 'flyers',
    quantities: [
      { qty: 250, multiplier: 0.6 },
      { qty: 500, multiplier: 0.8 },
      { qty: 1000, multiplier: 1 },
      { qty: 2500, multiplier: 2.15 },
    ],
    sizes: [
      { label: 'A5 (5.8 × 8.3 in)', priceMultiplier: 1 },
      { label: 'A4 (8.3 × 11.7 in)', priceMultiplier: 1.65 },
      { label: 'DL (3.9 × 8.3 in)', priceMultiplier: 0.85 },
    ],
    papers: [
      { label: '128gsm Gloss Art', priceMultiplier: 1 },
      { label: '150gsm Matte Art', priceMultiplier: 1.18 },
      { label: '200gsm Heavy Art', priceMultiplier: 1.35 },
    ],
    finishes: [
      { label: 'Single Side Print', priceMultiplier: 1 },
      { label: 'Both Sides Print', priceMultiplier: 1.35 },
    ],
    turnaround: '1–2 working days',
    featured: true,
  },
  {
    id: 'prod-brochures',
    name: 'Brochures',
    subtitle: 'Bi-fold & tri-fold scored spreads',
    description:
      'Professionally creased multi-panel brochures for textile collections, corporate profiles, medical centers, and real estate developments.',
    category: 'marketing',
    visualType: 'brochures',
    basePrice: 4500,
    compareAtPrice: 6200,
    discountPercent: 27,
    unitLabel: 'brochures',
    quantities: [
      { qty: 100, multiplier: 0.55 },
      { qty: 250, multiplier: 0.8 },
      { qty: 500, multiplier: 1 },
      { qty: 1000, multiplier: 1.78 },
    ],
    sizes: [
      { label: 'A4 Tri-Fold', priceMultiplier: 1 },
      { label: 'A4 Bi-Fold', priceMultiplier: 0.95 },
      { label: 'A3 Folded to A4', priceMultiplier: 1.6 },
    ],
    papers: [
      { label: '150gsm Matte Art', priceMultiplier: 1 },
      { label: '200gsm Silk Card', priceMultiplier: 1.25 },
      { label: '250gsm Cover Card', priceMultiplier: 1.45 },
    ],
    finishes: [
      { label: 'Uncoated Natural', priceMultiplier: 1 },
      { label: 'Matte Lamination', priceMultiplier: 1.22 },
      { label: 'Gloss Lamination', priceMultiplier: 1.2 },
    ],
    turnaround: '2 working days',
    featured: true,
  },
  {
    id: 'prod-posters',
    name: 'Posters',
    subtitle: 'Rich color A3 & A2 display sheets',
    description:
      'Sharp large-sheet posters for retail windows, events, educational charts, and showroom walls with rich blacks and accurate saturated tones.',
    category: 'large-format',
    visualType: 'posters',
    basePrice: 950,
    compareAtPrice: 1450,
    discountPercent: 34,
    unitLabel: 'posters',
    quantities: [
      { qty: 10, multiplier: 0.5 },
      { qty: 25, multiplier: 0.8 },
      { qty: 50, multiplier: 1 },
      { qty: 100, multiplier: 1.7 },
    ],
    sizes: [
      { label: 'A3 (11.7 × 16.5 in)', priceMultiplier: 1 },
      { label: 'A2 (16.5 × 23.4 in)', priceMultiplier: 1.85 },
      { label: '13 × 19 in Digital Sheet', priceMultiplier: 1.15 },
    ],
    papers: [
      { label: '170gsm Gloss Poster', priceMultiplier: 1 },
      { label: '250gsm Matte Card', priceMultiplier: 1.28 },
      { label: 'Synthetic Tear-Free', priceMultiplier: 1.55 },
    ],
    finishes: [
      { label: 'Standard Satin', priceMultiplier: 1 },
      { label: 'Anti-Glare Matte', priceMultiplier: 1.15 },
      { label: 'High Gloss Coat', priceMultiplier: 1.15 },
    ],
    turnaround: 'Same day',
    featured: true,
  },
  {
    id: 'prod-banners',
    name: 'Banners & Flex',
    subtitle: 'Outdoor vinyl flex & event standees',
    description:
      'Weather-resistant panaflex banners, roll-up standees, and custom backdrop printing with reinforced edges and clean metal eyelets ready to hang.',
    category: 'large-format',
    visualType: 'banners',
    basePrice: 1850,
    compareAtPrice: 2650,
    discountPercent: 30,
    unitLabel: 'unit',
    quantities: [
      { qty: 1, multiplier: 1 },
      { qty: 2, multiplier: 1.9 },
      { qty: 5, multiplier: 4.5 },
      { qty: 10, multiplier: 8.6 },
    ],
    sizes: [
      { label: '6 × 3 ft Hanging Flex', priceMultiplier: 1 },
      { label: '2 × 5 ft Standee + Print', priceMultiplier: 1.45 },
      { label: '10 × 4 ft Shopfront Flex', priceMultiplier: 2.1 },
    ],
    papers: [
      { label: 'Standard China Flex', priceMultiplier: 1 },
      { label: 'Heavy Star Flex (Frontlit)', priceMultiplier: 1.38 },
      { label: 'Indoor Matte Vinyl', priceMultiplier: 1.65 },
    ],
    finishes: [
      { label: 'Metal Eyelets (Grommets)', priceMultiplier: 1 },
      { label: 'Pole Pockets Top/Bottom', priceMultiplier: 1.1 },
      { label: 'Aluminum Roll-Up Frame', priceMultiplier: 1.85 },
    ],
    turnaround: 'Same day',
    featured: true,
  },
  {
    id: 'prod-stickers',
    name: 'Stickers & Labels',
    subtitle: 'Custom die-cut vinyl & product seals',
    description:
      'Water-resistant vinyl stickers, jar labels, box seals, and die-cut logo decals precision-kiss-cut on easy-peel sheets for packaging and branding.',
    category: 'stickers',
    visualType: 'stickers',
    basePrice: 1100,
    compareAtPrice: 1600,
    discountPercent: 31,
    unitLabel: 'stickers',
    quantities: [
      { qty: 100, multiplier: 0.65 },
      { qty: 250, multiplier: 0.85 },
      { qty: 500, multiplier: 1 },
      { qty: 1000, multiplier: 1.72 },
    ],
    sizes: [
      { label: '2 × 2 in Round / Square', priceMultiplier: 1 },
      { label: '3 × 3 in Custom Die-Cut', priceMultiplier: 1.35 },
      { label: '4 × 2 in Packaging Label', priceMultiplier: 1.4 },
    ],
    papers: [
      { label: 'White Paper Sticker', priceMultiplier: 1 },
      { label: 'Waterproof Matte Vinyl', priceMultiplier: 1.45 },
      { label: 'Clear Transparent Vinyl', priceMultiplier: 1.55 },
    ],
    finishes: [
      { label: 'Kiss-Cut on Sheets', priceMultiplier: 1 },
      { label: 'Individual Die-Cut', priceMultiplier: 1.2 },
      { label: 'Gloss Waterproof Coat', priceMultiplier: 1.18 },
    ],
    turnaround: '1 working day',
    featured: true,
  },
];

export const CATEGORY_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'stationery', label: 'Stationery' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'large-format', label: 'Large Format' },
  { id: 'stickers', label: 'Stickers' },
];

export const PROCESS_STEPS = [
  {
    number: '1',
    title: 'Choose Product',
    description: 'Select your print item, size, paper weight, and quantity.',
  },
  {
    number: '2',
    title: 'Upload or Design',
    description: 'Attach artwork, visit our desk, or build a card online.',
  },
  {
    number: '3',
    title: 'Confirm Order',
    description: 'Review pricing in PKR and confirm online or via WhatsApp.',
  },
  {
    number: '4',
    title: 'Print & Collect',
    description: 'Pickup onsite at Press Market or arrange Faisalabad delivery.',
  },
];

export const WHY_CHOOSE_POINTS = [
  '5.0-star rated service across 161 local reviews',
  'Sharp high-resolution digital & offset presses',
  'Premium 300–350gsm card & weatherproof flex stock',
  'Competitive Press Market direct pricing',
  'Fast turnaround & dedicated onsite counter support',
];

export const POLICY_DOCS: Record<string, { title: string; sections: { heading: string; body: string }[] }> = {
  faq: {
    title: 'Frequently Asked Questions',
    sections: [
      {
        heading: 'Where is Al Harm Printers located?',
        body: 'We are located at 3, Press Market, Aminpur Bazar, Clock Tower, Faisalabad, 38000, Pakistan (Plus Code: C3CH+62 Faisalabad).',
      },
      {
        heading: 'Are you open on Fridays?',
        body: 'No, our Press Market shop is closed on Fridays. We are open Monday through Thursday, Saturday, and Sunday from 10:00 AM to 10:00 PM.',
      },
      {
        heading: 'What file formats should I share for printing?',
        body: 'Print-ready PDF, CDR (CorelDRAW), AI, PSD, or high-resolution PNG/JPG files at 300 DPI with 3mm bleed work best. Our onsite counter can also assist with layout adjustments.',
      },
      {
        heading: 'Do you offer urgent same-day printing?',
        body: 'Yes. Digital prints, visiting cards, posters, and flex banners can often be produced same day depending on order queue and artwork readiness.',
      },
    ],
  },
  shipping: {
    title: 'Pickup & Delivery Information',
    sections: [
      {
        heading: 'Onsite Pickup at Press Market',
        body: 'Orders can be inspected and picked up directly at our counter: 3, Press Market, Aminpur Bazar, Clock Tower, Faisalabad during open hours (Sat–Thu, 10 AM–10 PM).',
      },
      {
        heading: 'Local Faisalabad Delivery',
        body: 'Orders above Rs. 5,000 qualify for complimentary courier delivery within Faisalabad city limits. Smaller orders carry a modest flat rider charge confirmed before dispatch.',
      },
    ],
  },
  returns: {
    title: 'Quality Guarantee & Reprints',
    sections: [
      {
        heading: 'Pre-Press Proof Checking',
        body: 'Before bulk offset or large-format jobs go to press, we confirm spelling, dimensions, and finishing options with you via onsite counter review or WhatsApp.',
      },
      {
        heading: 'Defective Print Policy',
        body: 'If any finished order has a trimming defect, misprint, or damaged stock caused by our production process, bring the batch back within 48 hours for a prompt reprint.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    sections: [
      {
        heading: 'Artwork Responsibility',
        body: 'Customers are responsible for verifying spelling, phone numbers, and copyright permissions in submitted designs before approving final production.',
      },
      {
        heading: 'Color Variance',
        body: 'Minor tonal differences between backlit screens (RGB) and printed ink on paper/flex (CMYK) are normal in commercial printing. Proofing is available onsite for critical brand tones.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'How Order Information Is Used',
        body: 'Details you submit in the cart, quote form, or online card studio are stored locally in your browser or shared solely when you choose to message Al Harm Printers directly on WhatsApp or by phone.',
      },
      {
        heading: 'No Unsolicited Data Sharing',
        body: 'We do not sell or share customer phone numbers, emails, or business artwork with third parties.',
      },
    ],
  },
};

export function formatPKR(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString('en-PK')}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
