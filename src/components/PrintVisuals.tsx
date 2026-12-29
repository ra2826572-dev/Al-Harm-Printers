import React from 'react';
import { ProductItem } from '../data/storeData';

export const OFFICIAL_LOGO_SRC = '/assets/aistudio/image_e670f3e2.png';
export const LOGO_LIGHT_TRANSPARENT_SRC = '/assets/images/logo_light_transparent.png';
export const LOGO_DARK_TRANSPARENT_SRC = '/assets/images/logo_dark_transparent.png';

export function BrandMark({ light = false, size = 'md' }: { light?: boolean; size?: 'sm' | 'md' | 'lg' }) {
  const heightClass =
    size === 'lg' ? 'h-14 sm:h-16' : size === 'sm' ? 'h-9 sm:h-10' : 'h-12 sm:h-[54px]';

  if (light) {
    return (
      <span className="preserve-light inline-flex items-center justify-center bg-white rounded-xl px-3.5 py-2 shadow-[0_8px_22px_rgba(0,0,0,0.26)] ring-1 ring-white/20 shrink-0 select-none">
        <img
          src={OFFICIAL_LOGO_SRC}
          alt="Al Harm Printers — Print, Design, Deliver"
          className={`${heightClass} w-auto object-contain block`}
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center shrink-0 select-none py-1 bg-transparent">
      <img
        src={LOGO_LIGHT_TRANSPARENT_SRC}
        alt="Al Harm Printers — Print, Design, Deliver"
        className={`${heightClass} w-auto object-contain block dark:hidden transition-transform duration-200 hover:scale-[1.03]`}
      />
      <img
        src={LOGO_DARK_TRANSPARENT_SRC}
        alt="Al Harm Printers — Print, Design, Deliver"
        className={`${heightClass} w-auto object-contain hidden dark:block transition-transform duration-200 hover:scale-[1.03]`}
      />
    </span>
  );
}

export function HeroPressIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-end select-none">
      <img
        src="/assets/images/hero_printer_ultra.jpg"
        alt="Commercial digital printing press outputting full-color prints with vibrant CMYK ink splashes"
        className="anim-hero-press w-full h-full object-cover object-center lg:object-right block"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 10%, rgba(0,0,0,0.85) 24%, black 38%, black 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 10%, rgba(0,0,0,0.85) 24%, black 38%, black 100%)',
        }}
      />
    </div>
  );
}

const PRODUCT_IMAGE_MAP: Record<ProductItem['visualType'], { src: string; alt: string }> = {
  'business-cards': {
    src: '/assets/images/prod_business_cards_ultra.jpg',
    alt: 'Stacked navy gold-foil and white business cards printed by Al Harm Printers',
  },
  flyers: {
    src: '/assets/images/prod_flyers_ultra.jpg',
    alt: 'A5 and A4 promotional flyers and pamphlets',
  },
  brochures: {
    src: '/assets/images/prod_brochures_ultra.jpg',
    alt: 'Bi-fold and tri-fold glossy printed brochures',
  },
  posters: {
    src: '/assets/images/prod_posters_ultra.jpg',
    alt: 'High quality full-color fanned posters',
  },
  banners: {
    src: '/assets/images/prod_banners_ultra.jpg',
    alt: 'Vinyl and flex banner on display stand',
  },
  stickers: {
    src: '/assets/images/prod_stickers_ultra.jpg',
    alt: 'Custom die-cut shape vinyl stickers',
  },
};

export function ProductVisual({ type }: { type: ProductItem['visualType'] }) {
  const img = PRODUCT_IMAGE_MAP[type];
  return (
    <div className="relative w-full aspect-[186/156] bg-[#EAEDF1] rounded-t-xl overflow-hidden">
      <img
        src={img.src}
        alt={img.alt}
        className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.03]"
      />
    </div>
  );
}

export function InkSplashVisual() {
  return (
    <span className="preserve-light block w-full h-full dark:bg-white dark:rounded-2xl dark:p-2 transition-colors">
      <img
        src="/assets/images/why_choose_ink_ultra.jpg"
        alt="Vibrant cyan, magenta, yellow and black printing ink pots splash"
        className="w-full h-full object-contain mix-blend-multiply select-none block"
      />
    </span>
  );
}

export function FaisalabadMiniMap() {
  const embedSrc =
    'https://maps.google.com/maps?q=Al%20Harm%20Printers%2C%203%2C%20Press%20Market%2C%20Aminpur%20Bazar%2C%20Clock%20Tower%2C%20Faisalabad%2C%2038000%2C%20Pakistan&t=&z=16&ie=UTF8&iwloc=&output=embed';
  const directionsUrl =
    'https://www.google.com/maps/dir/?api=1&destination=C3CH%2B62+Faisalabad%2C+Pakistan';

  return (
    <div className="relative w-full h-64 sm:h-72 rounded-xl overflow-hidden border border-[#E4E9F1] dark:border-[#1E3152] bg-[#EDF1F6] dark:bg-[#091326] shadow-inner group">
      {/* Real Interactive Map (auto-styled into dark architectural mode when html.dark is active) */}
      <iframe
        title="Al Harm Printers location map — 3, Press Market, Aminpur Bazar, Clock Tower, Faisalabad"
        src={embedSrc}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full border-0 block transition-all duration-300 dark:invert-[0.9] dark:hue-rotate-[185deg] dark:brightness-90 dark:contrast-[1.08] dark:saturate-[0.8]"
        allowFullScreen
      />

      {/* Subtle inner vignette for crisp edge integration */}
      <div
        className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-black/10 dark:ring-white/10"
        aria-hidden="true"
      />

      {/* Top-Right Compact Open Map Pill */}
      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#07132B]/90 backdrop-blur-md text-white text-[11px] font-display font-bold tracking-wide border border-white/15 shadow-md hover:bg-[#F5B81A] hover:text-[#07132B] hover:border-[#F5B81A] transition-colors"
      >
        <span>Directions</span>
        <svg
          className="w-3.5 h-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 17 17 7" />
          <path d="M7 7h10v10" />
        </svg>
      </a>

      {/* Bottom-Left Floating Brand Pin Card */}
      <div className="pointer-events-none absolute bottom-3 left-3 max-w-[calc(100%-24px)] rounded-xl bg-[#07132B]/92 backdrop-blur-md border border-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.32)] px-3.5 py-2.5 flex items-center gap-2.5">
        <span className="w-8 h-8 rounded-lg bg-[#F5B81A] text-[#07132B] flex items-center justify-center shrink-0 shadow-sm">
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        </span>
        <div className="min-w-0 leading-tight">
          <div className="flex items-center gap-2">
            <p className="font-display font-extrabold text-xs text-white truncate">
              Al Harm Printers
            </p>
            <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#F5B81A] tabular-nums shrink-0">
              ★ 5.0
            </span>
          </div>
          <p className="text-[10.5px] text-slate-300 truncate mt-0.5">
            3, Press Market · C3CH+62 Faisalabad
          </p>
        </div>
      </div>
    </div>
  );
}
