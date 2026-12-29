import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Facebook,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Timer,
} from 'lucide-react';
import {
  BUSINESS,
  OPENING_HOURS,
  SERVICES,
  ServiceId,
  buildWhatsAppUrl,
  getLiveShopStatus,
} from '../data/storeData';
import { FaisalabadMiniMap } from './PrintVisuals';
import { handleSpotlightMove } from '../utils/motion';

interface AboutPageProps {
  onRequestQuote: (serviceId?: ServiceId) => void;
  onExploreProducts: () => void;
  onOpenStudio: () => void;
  onCopySuccess: (msg: string) => void;
}

const SERVICE_BADGE_ICONS: Record<ServiceId, string> = {
  'business-printing': '/assets/images/svc_business_ultra.jpg',
  'digital-printing': '/assets/images/svc_digital_ultra.jpg',
  'offset-printing': '/assets/images/svc_offset_ultra.jpg',
  'visiting-cards': '/assets/images/svc_cards_ultra.jpg',
  'brochures-flyers': '/assets/images/svc_brochures_ultra.jpg',
  'banners-flex': '/assets/images/svc_banners_ultra.jpg',
};

const COMMITMENTS = [
  {
    title: 'Sharp Color & Ink Fidelity',
    desc: 'Every batch is calibrated for crisp typography, deep blacks, and rich CMYK reproduction on paper and flex.',
  },
  {
    title: 'Honest Press Market Pricing',
    desc: 'Direct production rates with clear PKR estimates before printing starts — ideal for small orders and bulk runs.',
  },
  {
    title: 'Pre-Press File Verification',
    desc: 'We check resolution, margins, dimensions, and spelling cues before sending your artwork to the press.',
  },
  {
    title: 'Dedicated Onsite Service',
    desc: 'Walk into our Press Market counter near Clock Tower to inspect paper weights, laminates, and print samples firsthand.',
  },
];

const RATING_PILLARS = [
  {
    icon: Sparkles,
    title: 'Consistent Print Clarity',
    desc: 'Crisp detailing across visiting cards, promotional flyers, brochures, and wide-format banners.',
  },
  {
    icon: Timer,
    title: 'Reliable Turnaround',
    desc: 'Same-day options for urgent digital runs and predictable schedules for bulk offset jobs.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Local Counter',
    desc: 'Direct communication over the counter or WhatsApp with accountable finishing and trims.',
  },
];

const CRAFT_STEPS = [
  {
    num: '01',
    title: 'Pre-Press File Check',
    desc: 'Resolution, margins, and bleed are verified before any file goes to press.',
  },
  {
    num: '02',
    title: 'Calibrated Press Run',
    desc: 'Digital, offset, or large-format production tuned for crisp text and rich CMYK color.',
  },
  {
    num: '03',
    title: 'Finishing & Delivery',
    desc: 'Precision trimming, lamination, and ready pickup from our Press Market counter.',
  },
];

export function AboutPage({
  onRequestQuote,
  onExploreProducts,
  onOpenStudio,
  onCopySuccess,
}: AboutPageProps) {
  const [copied, setCopied] = useState(false);
  const [flippedCardId, setFlippedCardId] = useState<ServiceId | null>(null);
  const liveStatus = getLiveShopStatus();

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.fullAddress);
      setCopied(true);
      onCopySuccess('Address copied to clipboard');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onCopySuccess(BUSINESS.fullAddress);
    }
  };

  return (
    <div className="bg-white">
      {/* 1. ABOUT HERO */}
      <section className="relative overflow-hidden bg-[#051025] text-white">
        <div
          className="hidden lg:block absolute inset-y-0 right-0 w-[50%] opacity-45 pointer-events-none select-none"
          aria-hidden="true"
        >
          <img
            src="/assets/images/hero_printer_ultra.jpg"
            alt=""
            className="w-full h-full object-cover object-right"
            style={{
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 35%, black 100%)',
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 35%, black 100%)',
            }}
          />
        </div>
        <div
          className="hidden lg:block absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, #051025 0%, #07132B 45%, rgba(7,19,43,0.72) 68%, rgba(7,19,43,0.35) 100%)',
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 pt-14 pb-24 sm:pt-16 sm:pb-28">
          <div className="max-w-2xl space-y-5">
            <p className="hero-reveal hero-reveal-1 text-xs font-semibold text-[#F5B81A] tracking-wide">
              About Al Harm Printers · Press Market, Faisalabad
            </p>
            <h1
              className="hero-reveal hero-reveal-2 font-display font-extrabold tracking-tight leading-[1.06] text-white"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.45rem)', textWrap: 'balance' }}
            >
              Precision Digital Printing Built on Local Trust
            </h1>
            <p className="hero-reveal hero-reveal-3 text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
              Located in the heart of Faisalabad&apos;s Press Market near Clock Tower, Al Harm Printers
              delivers sharp, dependable printing for businesses, retailers, offices, and events — backed
              by a <strong className="text-[#F5B81A] tabular-nums">5.0-star rating</strong> across{' '}
              <strong className="text-white tabular-nums">161 reviews</strong>.
            </p>

            <div className="hero-reveal hero-reveal-4 flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onRequestQuote('digital-printing')}
                className="btn-sheen group inline-flex items-center gap-2 px-7 py-3 rounded-md bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(245,184,26,0.3)] active:translate-y-0 transition-all duration-200 whitespace-nowrap"
              >
                Request a Quote
                <ArrowRight className="arrow-nudge w-4 h-4" />
              </button>
              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-md border border-white/35 bg-white/5 text-white font-display font-bold text-xs uppercase tracking-wide hover:bg-white/10 hover:border-[#F5B81A] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
              >
                <Navigation className="w-3.5 h-3.5 text-[#F5B81A] transition-transform duration-200 group-hover:scale-110" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLOATING 4-FACT STRIP */}
      <section className="relative z-20 max-w-[1280px] mx-auto px-4 sm:px-6 -mt-12" data-reveal="">
        <div className="bg-white rounded-2xl shadow-[0_14px_38px_rgba(10,22,43,0.09)] border border-[#E6EAF0] p-5 sm:p-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 lg:divide-x lg:divide-[#ECEFF4]">
            <div className="lg:px-4 first:lg:pl-2 transition-transform duration-200 hover:-translate-y-0.5">
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A162B] tabular-nums inline-flex items-center gap-1.5">
                5.0
                <Star className="w-5 h-5 fill-[#F5B81A] text-[#F5B81A]" />
              </p>
              <p className="text-xs font-semibold text-slate-600 mt-1">Customer Rating</p>
              <p className="text-[11px] text-slate-400">Google business listing</p>
            </div>

            <div className="lg:px-6 transition-transform duration-200 hover:-translate-y-0.5">
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A162B] tabular-nums">
                {BUSINESS.reviewCount}
              </p>
              <p className="text-xs font-semibold text-slate-600 mt-1">Verified Reviews</p>
              <p className="text-[11px] text-slate-400">Local Faisalabad clients</p>
            </div>

            <div className="lg:px-6 transition-transform duration-200 hover:-translate-y-0.5">
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A162B] tabular-nums">
                6 Days
              </p>
              <p className="text-xs font-semibold text-slate-600 mt-1">10 AM – 10 PM (PKT)</p>
              <p className="text-[11px] text-red-600 font-medium">Closed on Fridays</p>
            </div>

            <div className="lg:px-6 transition-transform duration-200 hover:-translate-y-0.5">
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A162B]">
                Onsite
              </p>
              <p className="text-xs font-semibold text-slate-600 mt-1">Counter Service</p>
              <p className="text-[11px] text-slate-400">Press Market, Aminpur Bazar</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHO WE ARE & PRINT PHILOSOPHY */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6" data-reveal="">
            <div className="space-y-4">
              <div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A162B] tracking-tight">
                  Dependable Printing at the Heart of Faisalabad
                </h2>
                <span className="block w-10 h-[3px] bg-[#F5B81A] rounded-full mt-2" />
              </div>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Operating from <strong className="text-[#0A162B]">3, Press Market, Aminpur Bazar, Clock Tower</strong>,
                Al Harm Printers serves business owners, textile brands, schools, clinics, and walk-in
                customers looking for crisp print production without guesswork.
              </p>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Whether you need a sharp set of 350gsm matte visiting cards the same day, folded brochures
                for a product launch, weatherproof outdoor flex banners, or die-cut vinyl stickers for
                packaging, our team checks your files carefully and guides you toward the right paper
                stock, finishing, and quantity for your budget.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#E4E9F1]">
              {COMMITMENTS.map((item) => (
                <div key={item.title} className="group space-y-1 transition-transform duration-200 hover:translate-x-1">
                  <h3 className="font-display font-bold text-sm text-[#0A162B] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D99B06] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed pl-6">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            onPointerMove={handleSpotlightMove}
            data-reveal=""
            style={{ transitionDelay: '90ms' }}
            className="anim-card lg:col-span-6 bg-[#F3F5F8] border border-[#E5E9F0] rounded-2xl p-5 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div className="relative z-10 space-y-5">
              {/* Crisp Studio Editorial Banner — blends CMYK ink splash seamlessly on pure white */}
              <div className="preserve-light group relative bg-white rounded-xl border border-[#E5E9F0] dark:border-white/15 overflow-hidden shadow-[0_6px_20px_rgba(10,22,43,0.06)] h-40 sm:h-44 flex items-center">
                <div className="relative z-10 pl-5 sm:pl-6 pr-2 max-w-[58%] space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B47D00]">
                    Our Craft
                  </p>
                  <h3 className="preserve-light font-display font-extrabold text-xl sm:text-2xl text-[#0A162B] leading-[1.12] tracking-tight">
                    Print · Design · Deliver
                  </h3>
                  <div className="flex items-center gap-1.5 pt-1" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00AEEF]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#EC008C]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFF200] ring-1 ring-black/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#111827]" />
                  </div>
                </div>

                <div className="absolute inset-y-0 right-0 w-[56%] sm:w-[54%] pointer-events-none select-none overflow-hidden">
                  <img
                    src="/assets/images/why_choose_ink_ultra.jpg"
                    alt="Vibrant cyan, magenta, yellow and black printing ink pots splash"
                    className="w-full h-full object-cover object-[68%_32%] block transition-transform duration-500 ease-out group-hover:scale-105"
                    style={{
                      WebkitMaskImage:
                        'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.65) 18%, black 38%)',
                      maskImage:
                        'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.65) 18%, black 38%)',
                    }}
                  />
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                From first file check to final trim and lamination, every order follows a clear
                workflow so what you approve on screen matches what leaves our press.
              </p>

              {/* Compact 3-step print workflow */}
              <ol className="space-y-3">
                {CRAFT_STEPS.map((step) => (
                  <li
                    key={step.num}
                    className="group/step flex items-start gap-3.5 rounded-xl bg-white border border-[#E5E9F0] px-4 py-3 hover:-translate-y-0.5 hover:border-[#F5B81A] transition-all duration-200"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#FFF8E6] border border-[#F5B81A]/40 text-[#B47D00] dark:text-[#F5B81A] font-display font-extrabold text-xs flex items-center justify-center shrink-0 tabular-nums mt-0.5 transition-all duration-200 group-hover/step:bg-[#F5B81A] group-hover/step:text-[#0A162B] group-hover/step:scale-105">
                      {step.num}
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <h4 className="font-display font-bold text-sm text-[#0A162B] leading-snug">
                        {step.title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#DFE5EE]">
              <button
                type="button"
                onClick={onOpenStudio}
                className="btn-sheen group inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#F5B81A] text-[#0A162B] text-xs font-display font-extrabold uppercase tracking-wide hover:bg-[#E0A30C] hover:-translate-y-0.5 shadow-[0_6px_18px_rgba(245,184,26,0.25)] transition-all duration-200 whitespace-nowrap"
              >
                Try Online Card Studio
                <ArrowRight className="arrow-nudge w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onExploreProducts}
                className="inline-flex items-center justify-center py-3 px-4 rounded-lg bg-white border border-slate-300 dark:border-white/25 text-[#0A162B] text-xs font-display font-bold uppercase tracking-wide hover:border-[#F5B81A] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
              >
                Browse Print Catalog
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE CAPABILITIES */}
      <section className="bg-[#FAFBFD] border-y border-[#E6EAF0] py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9" data-reveal="">
            <div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A162B] tracking-tight">
                What We Print
              </h2>
              <span className="block w-10 h-[3px] bg-[#F5B81A] rounded-full mt-2" />
              <p className="text-sm text-slate-600 mt-2">
                Full-spectrum digital, offset, and large-format printing under one roof in Press Market.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRequestQuote('digital-printing')}
              className="group self-start sm:self-auto text-xs font-display font-bold uppercase tracking-wide text-[#0A162B] hover:text-[#D99B06] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              Get Custom Quote
              <ArrowRight className="arrow-nudge w-4 h-4 text-[#F5B81A]" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-reveal="">
            {SERVICES.map((svc, idx) => {
              const isFlipped = flippedCardId === svc.id;
              return (
                <div
                  key={svc.id}
                  className="flip-card h-[350px] sm:h-[360px] cursor-pointer"
                  data-flipped={isFlipped ? 'true' : 'false'}
                  onClick={() => setFlippedCardId((prev) => (prev === svc.id ? null : svc.id))}
                >
                  <div className="flip-card-inner">
                    {/* FRONT FACE */}
                    <div className="flip-card-face bg-white rounded-2xl border border-[#E5E9F0] shadow-[0_8px_24px_rgba(10,22,43,0.04)] p-6 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-display font-extrabold text-[#D99B06] tabular-nums">
                            0{idx + 1}.
                          </span>
                          <span className="px-2.5 py-1 rounded-full border border-[#E4E9F1] bg-[#F8FAFC] text-[11px] font-semibold text-[#0A162B]">
                            {svc.turnaround}
                          </span>
                        </div>

                        <div className="pt-1">
                          <p className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#D99B06]">
                            {svc.subtitle}
                          </p>
                          <h3 className="font-display font-extrabold text-xl text-[#0A162B] mt-0.5 leading-tight">
                            {svc.title}
                          </h3>
                        </div>

                        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-3">
                          {svc.description}
                        </p>

                        <ul className="space-y-1.5 pt-1">
                          {svc.highlights.slice(0, 2).map((point) => (
                            <li key={point} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#F5B81A] shrink-0" />
                              <span className="truncate">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-[#F0F3F7] flex items-center justify-between gap-2">
                        <span className="text-[11px] text-slate-500 truncate">
                          <strong className="text-[#0A162B]">Best for:</strong> {svc.bestFor}
                        </span>
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0A162B] text-white text-[11px] font-bold whitespace-nowrap shrink-0">
                          Details
                          <ArrowRight className="w-3 h-3 text-[#F5B81A]" />
                        </span>
                      </div>
                    </div>

                    {/* BACK FACE (Glowing Navy + Al Harm Gold Reveal) */}
                    <div
                      className="flip-card-face flip-card-back rounded-2xl bg-[#07132B] border-[1.5px] border-[#F5B81A] shadow-[0_0_28px_rgba(245,184,26,0.24)] p-6 flex flex-col items-center justify-center text-center relative overflow-hidden"
                    >
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 42%, rgba(245,184,26,0.12) 0%, rgba(7,19,43,0) 68%)',
                        }}
                        aria-hidden="true"
                      />

                      <div className="relative z-10 flex flex-col items-center gap-3">
                        <span className="preserve-light w-14 h-14 rounded-full bg-white shadow-[0_6px_18px_rgba(0,0,0,0.28)] flex items-center justify-center p-1">
                          <img
                            src={SERVICE_BADGE_ICONS[svc.id]}
                            alt={svc.title}
                            className="w-full h-full object-contain mix-blend-multiply"
                          />
                        </span>

                        <div className="space-y-1">
                          <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#F5B81A] tabular-nums">
                            0{idx + 1} · {svc.turnaround}
                          </p>
                          <h3 className="font-display font-extrabold text-[22px] sm:text-2xl uppercase tracking-tight text-white leading-[1.1]">
                            {svc.title}
                          </h3>
                        </div>

                        <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed max-w-[265px] line-clamp-3">
                          {svc.description}
                        </p>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onRequestQuote(svc.id);
                          }}
                          className="mt-1.5 inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-full bg-[#F5B81A] text-[#07132B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] shadow-[0_6px_20px_rgba(245,184,26,0.35)] transition-colors whitespace-nowrap"
                        >
                          Request Quote
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. VERIFIED RATING OVERVIEW (No fabricated quotes) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            onPointerMove={handleSpotlightMove}
            data-reveal=""
            className="anim-card lg:col-span-4 bg-[#0A162B] text-white rounded-2xl p-7 flex flex-col justify-between gap-5"
          >
            <div className="relative z-10 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F5B81A]">
                Customer Rating
              </p>
              <div className="flex items-baseline gap-3">
                <span className="font-display font-extrabold text-5xl text-white tabular-nums">
                  {BUSINESS.rating.toFixed(1)}
                </span>
                <div className="space-y-1">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-4 h-4 fill-[#F5B81A] text-[#F5B81A]" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-300 tabular-nums">
                    Based on {BUSINESS.reviewCount} reviews
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed pt-1">
                Consistently top-rated digital printing service at Press Market, Aminpur Bazar,
                Clock Tower, Faisalabad.
              </p>
            </div>

            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen relative z-10 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] hover:-translate-y-0.5 transition-all duration-200"
            >
              View on Google Maps
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {RATING_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  onPointerMove={handleSpotlightMove}
                  data-reveal=""
                  style={{ transitionDelay: `${(idx + 1) * 70}ms` }}
                  className="anim-card group bg-[#F3F5F8] border border-[#E5E9F0] rounded-2xl p-6 flex flex-col justify-between gap-3"
                >
                  <span className="relative z-10 w-10 h-10 rounded-lg bg-white border border-[#E4E9F1] flex items-center justify-center text-[#0A162B] transition-all duration-200 group-hover:scale-110 group-hover:border-[#F5B81A] group-hover:bg-[#FFF8E6]">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="relative z-10 space-y-1.5">
                    <h3 className="font-display font-bold text-base text-[#0A162B] group-hover:text-[#B47D00] transition-colors">{pillar.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. LOCATION, MAP & FULL OPENING HOURS */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-14">
        <div className="mb-8" data-reveal="">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A162B] tracking-tight">
            Visit Our Press Market Shop
          </h2>
          <span className="block w-10 h-[3px] bg-[#F5B81A] rounded-full mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Map + Contact Details */}
          <div
            onPointerMove={handleSpotlightMove}
            data-reveal=""
            className="anim-card lg:col-span-7 bg-white border border-[#E5E9F0] rounded-2xl p-6 flex flex-col justify-between gap-5"
          >
            <div className="relative z-10 flex flex-col justify-between gap-5 flex-1">
              <FaisalabadMiniMap />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-slate-500">Address</p>
                  <p className="font-semibold text-[#0A162B] leading-snug">
                    {BUSINESS.addressLine1}
                    <br />
                    {BUSINESS.addressLine2}
                  </p>
                  <p className="text-xs text-slate-500 tabular-nums">Plus Code: {BUSINESS.plusCode}</p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-slate-500">Direct Contact</p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="block font-bold text-[#0A162B] hover:text-[#D99B06] tabular-nums transition-colors"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                    <a
                      href={BUSINESS.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#0A162B] font-medium transition-colors"
                    >
                      <Facebook className="w-3.5 h-3.5 text-[#F5B81A]" />
                      facebook.com
                    </a>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Store className="w-3.5 h-3.5 text-[#F5B81A]" />
                      Onsite services
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-3 border-t border-[#F0F3F7]">
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0A162B] text-white text-xs font-bold hover:bg-[#162747] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Navigation className="w-4 h-4 text-[#F5B81A]" />
                  Get Directions
                </a>
                <a
                  href={buildWhatsAppUrl('Hello Al Harm Printers! I would like to visit your shop or request printing.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F5B81A] text-[#0A162B] text-xs font-bold hover:bg-[#E0A30C] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E4E9F1] text-slate-700 text-xs font-semibold hover:bg-slate-50 hover:border-[#F5B81A] hover:-translate-y-0.5 transition-all duration-200"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Address Copied' : 'Copy Address'}
                </button>
              </div>
            </div>
          </div>

          {/* Full Opening Hours Card */}
          <div
            onPointerMove={handleSpotlightMove}
            data-reveal=""
            style={{ transitionDelay: '80ms' }}
            className="anim-card lg:col-span-5 bg-white border border-[#E5E9F0] rounded-2xl p-6 flex flex-col justify-between gap-4"
          >
            <div className="relative z-10 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#0A162B]">Opening Hours</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Pakistan Standard Time (PKT)</p>
                </div>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                    liveStatus.isOpen ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'
                  }`}
                >
                  {liveStatus.label}
                </span>
              </div>

              <ul className="divide-y divide-[#F0F3F7] text-sm">
                {OPENING_HOURS.map((entry) => {
                  const isToday = entry.dayIndex === liveStatus.currentDayIndex;
                  return (
                    <li
                      key={entry.day}
                      className={`flex items-center justify-between py-2.5 ${
                        isToday ? 'font-bold text-[#0A162B]' : 'text-slate-600'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <span>{entry.day}</span>
                        {isToday && (
                          <span className="text-[11px] font-semibold text-amber-700">Today</span>
                        )}
                      </span>
                      <span
                        className={`tabular-nums text-xs sm:text-sm ${
                          entry.isClosed ? 'text-red-600 font-semibold' : ''
                        }`}
                      >
                        {entry.hours}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="relative z-10 rounded-xl bg-[#F3F5F8] border border-[#E4E9F1] p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Clock className="w-5 h-5 text-[#F5B81A] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#0A162B]">Urgent print job?</p>
                  <p className="text-[11px] text-slate-500 truncate">{liveStatus.detail}</p>
                </div>
              </div>
              <a
                href={BUSINESS.phoneHref}
                className="btn-sheen px-3.5 py-2 rounded-lg bg-[#0A162B] text-white text-xs font-bold hover:bg-[#162747] hover:-translate-y-0.5 transition-all duration-200 shrink-0 inline-flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#F5B81A]" />
                Call
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLOSING CTA STRIP */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-8" data-reveal="">
        <div
          onPointerMove={handleSpotlightMove}
          className="anim-card rounded-2xl bg-[#0A162B] text-white px-6 py-8 sm:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="relative z-10 space-y-1.5 max-w-xl">
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white">
              Ready to Start Your Next Print Run?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Share your file on WhatsApp, request a quote online, or visit our counter at 3, Press Market, Faisalabad.
            </p>
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onRequestQuote('digital-printing')}
              className="btn-sheen px-6 py-3 rounded-md bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
            >
              Get a Quote
            </button>
            <button
              type="button"
              onClick={onExploreProducts}
              className="px-6 py-3 rounded-md border border-white/30 text-white font-display font-bold text-xs uppercase tracking-wide hover:bg-white/10 hover:border-[#F5B81A] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
            >
              View Products
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
