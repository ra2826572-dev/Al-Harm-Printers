import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Star,
} from 'lucide-react';
import {
  BUSINESS,
  SERVICES,
  ServiceId,
} from '../data/storeData';
import { handleSpotlightMove } from '../utils/motion';

interface AboutPageProps {
  onRequestQuote: (serviceId?: ServiceId) => void;
  onExploreProducts: () => void;
  onOpenStudio: () => void;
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
  'Calibrated CMYK Ink & Sharp Typography',
  'Honest Press Market Pricing in PKR',
  'Pre-Press File Verification Before Print',
  'Onsite Paper & Sample Inspection',
];

const CRAFT_STEPS = [
  { num: '01', title: 'Pre-Press Check', desc: 'Resolution & bleed verified before press.' },
  { num: '02', title: 'Calibrated Press Run', desc: 'Crisp digital, offset & wide-format prints.' },
  { num: '03', title: 'Finishing & Pickup', desc: 'Clean trim, lamination & counter pickup.' },
];

export function AboutPage({
  onRequestQuote,
  onExploreProducts,
  onOpenStudio,
}: AboutPageProps) {
  const [flippedCardId, setFlippedCardId] = useState<ServiceId | null>(null);

  return (
    <div className="bg-white">
      {/* 1. COMPACT ABOUT HERO */}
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

        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 pt-12 pb-20 sm:pt-14 sm:pb-24">
          <div className="max-w-2xl space-y-4">
            <p className="hero-reveal hero-reveal-1 text-xs font-semibold text-[#F5B81A] tracking-wide">
              About Al Harm Printers · Press Market, Faisalabad
            </p>
            <h1
              className="hero-reveal hero-reveal-2 font-display font-extrabold tracking-tight leading-[1.06] text-white"
              style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.2rem)', textWrap: 'balance' }}
            >
              Precision Printing Built on Local Trust
            </h1>
            <p className="hero-reveal hero-reveal-3 text-sm sm:text-base text-slate-200 leading-relaxed max-w-lg">
              Serving Faisalabad from Press Market near Clock Tower — rated{' '}
              <strong className="text-[#F5B81A] tabular-nums">5.0★</strong> across{' '}
              <strong className="text-white tabular-nums">{BUSINESS.reviewCount} reviews</strong>.
            </p>

            <div className="hero-reveal hero-reveal-4 flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onRequestQuote('digital-printing')}
                className="btn-sheen group inline-flex items-center gap-2 px-7 py-3 rounded-md bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(245,184,26,0.3)] active:translate-y-0 transition-all duration-200 whitespace-nowrap"
              >
                Request a Quote
                <ArrowRight className="arrow-nudge w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onExploreProducts}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-md border border-white/35 bg-white/5 text-white font-display font-bold text-xs uppercase tracking-wide hover:bg-white/10 hover:border-[#F5B81A] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
              >
                Browse Products
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLOATING 4-FACT STRIP */}
      <section className="relative z-20 max-w-[1280px] mx-auto px-4 sm:px-6 -mt-10" data-reveal="">
        <div className="bg-white rounded-2xl shadow-[0_14px_38px_rgba(10,22,43,0.09)] border border-[#E6EAF0] p-4 sm:p-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 lg:divide-x lg:divide-[#ECEFF4]">
            <div className="lg:px-4 first:lg:pl-2 transition-transform duration-200 hover:-translate-y-0.5">
              <p className="font-display font-extrabold text-2xl text-[#0A162B] tabular-nums inline-flex items-center gap-1.5">
                5.0
                <Star className="w-5 h-5 fill-[#F5B81A] text-[#F5B81A]" />
              </p>
              <p className="text-xs font-semibold text-slate-600 mt-0.5">Google Rating</p>
            </div>

            <div className="lg:px-6 transition-transform duration-200 hover:-translate-y-0.5">
              <p className="font-display font-extrabold text-2xl text-[#0A162B] tabular-nums">
                {BUSINESS.reviewCount}
              </p>
              <p className="text-xs font-semibold text-slate-600 mt-0.5">Verified Reviews</p>
            </div>

            <div className="lg:px-6 transition-transform duration-200 hover:-translate-y-0.5">
              <p className="font-display font-extrabold text-2xl text-[#0A162B] tabular-nums">
                Sat–Thu
              </p>
              <p className="text-xs font-semibold text-slate-600 mt-0.5">10 AM – 10 PM · Fri Closed</p>
            </div>

            <div className="lg:px-6 transition-transform duration-200 hover:-translate-y-0.5">
              <p className="font-display font-extrabold text-2xl text-[#0A162B]">
                Onsite
              </p>
              <p className="text-xs font-semibold text-slate-600 mt-0.5">Press Market Counter</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHO WE ARE & PRINT CRAFT */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-5" data-reveal="">
            <div className="space-y-3">
              <div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A162B] tracking-tight">
                  Dependable Printing in Faisalabad
                </h2>
                <span className="block w-10 h-[3px] bg-[#F5B81A] rounded-full mt-2" />
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                At <strong className="text-[#0A162B]">3, Press Market, Aminpur Bazar</strong>, we deliver
                same-day visiting cards, flyers, brochures, flex banners, and custom packaging with
                careful pre-press checking and fair PKR pricing.
              </p>
            </div>

            <ul className="space-y-2.5 pt-3 border-t border-[#E4E9F1]">
              {COMMITMENTS.map((point) => (
                <li
                  key={point}
                  className="group flex items-center gap-2.5 text-sm font-semibold text-[#0A162B] transition-transform duration-200 hover:translate-x-1"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#D99B06] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            onPointerMove={handleSpotlightMove}
            data-reveal=""
            style={{ transitionDelay: '90ms' }}
            className="anim-card lg:col-span-6 bg-[#F3F5F8] border border-[#E5E9F0] rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
          >
            <div className="relative z-10 space-y-4">
              <div className="preserve-light group relative bg-white rounded-xl border border-[#E5E9F0] dark:border-white/15 overflow-hidden shadow-[0_6px_20px_rgba(10,22,43,0.06)] h-36 flex items-center">
                <div className="relative z-10 pl-5 pr-2 max-w-[58%] space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B47D00]">
                    Our Craft
                  </p>
                  <h3 className="preserve-light font-display font-extrabold text-xl sm:text-2xl text-[#0A162B] leading-[1.12] tracking-tight">
                    Print · Design · Deliver
                  </h3>
                  <div className="flex items-center gap-1.5 pt-0.5" aria-hidden="true">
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

              <ol className="space-y-2.5">
                {CRAFT_STEPS.map((step) => (
                  <li
                    key={step.num}
                    className="group/step flex items-center gap-3 rounded-xl bg-white border border-[#E5E9F0] px-3.5 py-2.5 hover:-translate-y-0.5 hover:border-[#F5B81A] transition-all duration-200"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#FFF8E6] border border-[#F5B81A]/40 text-[#B47D00] dark:text-[#F5B81A] font-display font-extrabold text-xs flex items-center justify-center shrink-0 tabular-nums transition-all duration-200 group-hover/step:bg-[#F5B81A] group-hover/step:text-[#0A162B] group-hover/step:scale-105">
                      {step.num}
                    </span>
                    <div className="min-w-0">
                      <span className="font-display font-bold text-sm text-[#0A162B]">{step.title}</span>
                      <span className="text-xs text-slate-500 ml-2">— {step.desc}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#DFE5EE]">
              <button
                type="button"
                onClick={onOpenStudio}
                className="btn-sheen group inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#F5B81A] text-[#0A162B] text-xs font-display font-extrabold uppercase tracking-wide hover:bg-[#E0A30C] hover:-translate-y-0.5 shadow-[0_6px_18px_rgba(245,184,26,0.25)] transition-all duration-200 whitespace-nowrap"
              >
                Try Card Studio
                <ArrowRight className="arrow-nudge w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onExploreProducts}
                className="inline-flex items-center justify-center py-2.5 px-4 rounded-lg bg-white border border-slate-300 dark:border-white/25 text-[#0A162B] text-xs font-display font-bold uppercase tracking-wide hover:border-[#F5B81A] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
              >
                Browse Products
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE CAPABILITIES */}
      <section className="bg-[#FAFBFD] border-y border-[#E6EAF0] py-11">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7" data-reveal="">
            <div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A162B] tracking-tight">
                What We Print
              </h2>
              <span className="block w-10 h-[3px] bg-[#F5B81A] rounded-full mt-2" />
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" data-reveal="">
            {SERVICES.map((svc, idx) => {
              const isFlipped = flippedCardId === svc.id;
              return (
                <div
                  key={svc.id}
                  className="flip-card h-[290px] sm:h-[300px] cursor-pointer"
                  data-flipped={isFlipped ? 'true' : 'false'}
                  onClick={() => setFlippedCardId((prev) => (prev === svc.id ? null : svc.id))}
                >
                  <div className="flip-card-inner">
                    {/* FRONT FACE */}
                    <div className="flip-card-face bg-white rounded-2xl border border-[#E5E9F0] shadow-[0_8px_24px_rgba(10,22,43,0.04)] p-5 flex flex-col justify-between">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-display font-extrabold text-[#D99B06] tabular-nums">
                            0{idx + 1}.
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full border border-[#E4E9F1] bg-[#F8FAFC] text-[11px] font-semibold text-[#0A162B]">
                            {svc.turnaround}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-display font-extrabold text-xl text-[#0A162B] leading-tight">
                            {svc.title}
                          </h3>
                          <p className="text-[11px] font-semibold text-[#D99B06] mt-0.5">
                            {svc.subtitle}
                          </p>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                          {svc.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#F0F3F7] flex items-center justify-between gap-2">
                        <span className="text-[11px] text-slate-500 truncate">{svc.bestFor}</span>
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0A162B] text-white text-[11px] font-bold whitespace-nowrap shrink-0">
                          Details
                          <ArrowRight className="w-3 h-3 text-[#F5B81A]" />
                        </span>
                      </div>
                    </div>

                    {/* BACK FACE */}
                    <div className="flip-card-face flip-card-back rounded-2xl bg-[#07132B] border-[1.5px] border-[#F5B81A] shadow-[0_0_28px_rgba(245,184,26,0.24)] p-5 flex flex-col items-center justify-center text-center relative overflow-hidden">
                      <div className="relative z-10 flex flex-col items-center gap-3">
                        <span className="preserve-light w-12 h-12 rounded-full bg-white shadow-[0_6px_18px_rgba(0,0,0,0.28)] flex items-center justify-center p-1">
                          <img
                            src={SERVICE_BADGE_ICONS[svc.id]}
                            alt={svc.title}
                            className="w-full h-full object-contain mix-blend-multiply"
                          />
                        </span>
                        <div>
                          <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#F5B81A] tabular-nums">
                            0{idx + 1} · {svc.turnaround}
                          </p>
                          <h3 className="font-display font-extrabold text-xl uppercase tracking-tight text-white mt-0.5">
                            {svc.title}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onRequestQuote(svc.id);
                          }}
                          className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded-full bg-[#F5B81A] text-[#07132B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] shadow-[0_6px_20px_rgba(245,184,26,0.35)] transition-colors whitespace-nowrap"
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
    </div>
  );
}
