import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Eye,
  Facebook,
  FileText,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  ShieldCheck,
  Star,
  Store,
  X,
} from 'lucide-react';
import {
  BUSINESS,
  OPENING_HOURS,
  ServiceId,
  buildWhatsAppUrl,
  getLiveShopStatus,
} from '../data/storeData';
import { FaisalabadMiniMap } from './PrintVisuals';
import { handleCardTiltMove, handleSpotlightMove, resetCardTilt } from '../utils/motion';

export interface ShowcaseService {
  id: string;
  image: string;
  imageAlt: string;
  category: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  turnaround: string;
  specs: string[];
  bestFor: string;
  quoteServiceId: ServiceId;
}

export const SHOWCASE_SERVICES: ShowcaseService[] = [
  {
    id: 'svc-visiting-cards',
    image: '/assets/aistudio/image_a7544d29.png',
    imageAlt: 'Double-sided business cards printed in navy, magenta and yellow with QR code',
    category: 'Cards & Stationery',
    title: 'Business Cards Printing',
    shortDesc: 'Sharp double-sided visiting cards with matte, gloss, textured, or QR code finishes.',
    fullDesc:
      'High-resolution visiting cards printed on thick card stock with accurate CMYK color reproduction, crisp edge trimming, and custom single or double-sided layouts.',
    turnaround: 'Same day – 24 hrs',
    specs: ['300–350gsm card stock', 'Matte or gloss lamination', 'Custom QR & double-sided layouts'],
    bestFor: 'Founders, offices, sales teams, clinics, shops',
    quoteServiceId: 'visiting-cards',
  },
  {
    id: 'svc-flyers-brochures',
    image: '/assets/aistudio/image_b5559e60.png',
    imageAlt: 'Folded tri-fold brochures and full-color promotional flyers',
    category: 'Marketing Print',
    title: 'Flyer & Brochure Printing',
    shortDesc: 'Vibrant A5/A4 flyers, pamphlets, bi-fold and tri-fold brochures with clean folds.',
    fullDesc:
      'Promotional handbills and scored corporate brochures produced on bright coated art paper for clear photography, readable typography, and consistent bulk quality.',
    turnaround: '1–2 working days',
    specs: ['128–250gsm art paper', 'Single or both-side printing', 'Bi-fold & tri-fold creasing'],
    bestFor: 'Product launches, academies, gyms, restaurants',
    quoteServiceId: 'brochures-flyers',
  },
  {
    id: 'svc-flex-banners',
    image: '/assets/aistudio/image_a085c1ae.png',
    imageAlt: 'Large-format roll-to-roll digital printer printing vivid outdoor flex banner',
    category: 'Large Format',
    title: 'Flex & Banner Printing',
    shortDesc: 'Wide-format shopfront flex, panaflex boards, standees, and event backdrops.',
    fullDesc:
      'Durable outdoor and indoor large-format flex banners printed with rich UV-resistant inks, reinforced edges, and optional eyelets or pole pockets ready to mount.',
    turnaround: 'Same day',
    specs: ['Standard & heavy star flex', 'Rich outdoor-ready inks', 'Eyelets & custom sizes'],
    bestFor: 'Shop signage, exhibitions, sales banners, backdrops',
    quoteServiceId: 'banners-flex',
  },
  {
    id: 'svc-invitation-cards',
    image: '/assets/aistudio/image_9f9131c1.png',
    imageAlt: 'Floral burgundy and gold printed wedding invitation card',
    category: 'Events & Invites',
    title: 'Wedding & Invitation Cards',
    shortDesc: 'Elegant floral wedding invites, event cards, and custom ceremony stationery.',
    fullDesc:
      'Refined digital printing for wedding invitations, nikah cards, reception inserts, and family event stationery on smooth textured or matte card stock.',
    turnaround: '1–2 working days',
    specs: ['Smooth matte & textured cards', 'Sharp gold-tone & floral detail', 'Custom sizes & matching inserts'],
    bestFor: 'Weddings, nikah, birthdays, formal gatherings',
    quoteServiceId: 'digital-printing',
  },
  {
    id: 'svc-stickers-labels',
    image: '/assets/aistudio/image_c621bdde.png',
    imageAlt: 'Printed roll stickers and cut-to-size die-cut vinyl brand labels',
    category: 'Labels & Seals',
    title: 'Stickers & Roll Labels',
    shortDesc: 'Custom roll stickers and cut-to-size vinyl labels for jars, boxes, and branding.',
    fullDesc:
      'Easy-peel product labels and die-cut logo stickers available on rolls or sheets — crisp waterproof finishes tailored for cosmetics, food packs, and retail parcels.',
    turnaround: '1 working day',
    specs: ['Roll & sheet formats', 'Paper or waterproof vinyl', 'Round, square & custom die-cuts'],
    bestFor: 'Packaging seals, jars, bottles, e-commerce brands',
    quoteServiceId: 'digital-printing',
  },
  {
    id: 'svc-packaging-boxes',
    image: '/assets/aistudio/image_52a599a9.png',
    imageAlt: 'Assorted custom printed retail and mailer packaging boxes',
    category: 'Packaging',
    title: 'Custom Packaging & Boxes',
    shortDesc: 'Branded mailer boxes, bakery boxes, and rigid retail cartons printed cleanly.',
    fullDesc:
      'Custom-sized product boxes and branded cartons produced for bakeries, cosmetics, electronics, apparel, and delivery brands looking for cohesive shelf appeal.',
    turnaround: '3–5 working days',
    specs: ['Kraft, white & matte board', 'Logo & full-color exterior print', 'Die-cut locking flaps'],
    bestFor: 'Bakeries, apparel, gift boxes, online stores',
    quoteServiceId: 'offset-printing',
  },
  {
    id: 'svc-mug-printing',
    image: '/assets/aistudio/image_b98f4b83.png',
    imageAlt: 'Custom printed ceramic photo and corporate logo mug next to heat press',
    category: 'Promotional Gifts',
    title: 'Custom Mug Printing',
    shortDesc: 'Vivid photo and company logo printing on ceramic mugs for gifts and promotions.',
    fullDesc:
      'Full-wrap sublimation mug printing for corporate giveaways, brand merchandise, birthdays, and personalized family gifts with bright, lasting colors.',
    turnaround: 'Same day – 24 hrs',
    specs: ['Glossy white ceramic mugs', 'Full-wrap photo & logo print', 'Single piece or bulk runs'],
    bestFor: 'Corporate gifts, birthdays, promotional merchandise',
    quoteServiceId: 'digital-printing',
  },
  {
    id: 'svc-tshirt-printing',
    image: '/assets/aistudio/image_4de07b32.png',
    imageAlt: 'Screen-printed custom logo T-shirt on manual screen printing press',
    category: 'Apparel Print',
    title: 'T-Shirt & Apparel Printing',
    shortDesc: 'Custom logo and graphic screen printing for team shirts, events, and brands.',
    fullDesc:
      'Crisp garment printing for staff uniforms, university societies, sports events, and promotional campaigns with bold multi-color graphics that hold up to wear.',
    turnaround: '2–3 working days',
    specs: ['Screen & heat-transfer options', 'Multi-color brand logos', 'Uniform & event batch runs'],
    bestFor: 'Staff uniforms, societies, sports teams, events',
    quoteServiceId: 'business-printing',
  },
];

interface PortfolioWork {
  id: string;
  category: 'Cards & Invites' | 'Marketing' | 'Large Format' | 'Packaging & Merch';
  code: string;
  title: string;
  material: string;
  finish: string;
  summary: string;
  serviceId: ServiceId;
}

const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 'work-01',
    category: 'Cards & Invites',
    code: 'PRINT-01',
    title: 'Executive Visiting Card Suite',
    material: '350gsm Heavy Art Card',
    finish: 'Soft-Touch Matte & QR Ready',
    summary: 'Precision-cut double-sided identity cards prepared for corporate offices and retail counters in Faisalabad.',
    serviceId: 'visiting-cards',
  },
  {
    id: 'work-02',
    category: 'Marketing',
    code: 'PRINT-02',
    title: 'Tri-Fold Product Catalog & Flyers',
    material: '150gsm Coated Art Paper',
    finish: 'Machine Scored & Bi/Tri-Fold',
    summary: 'High-volume promotional handouts and corporate foldouts with balanced color calibration.',
    serviceId: 'brochures-flyers',
  },
  {
    id: 'work-03',
    category: 'Large Format',
    code: 'PRINT-03',
    title: 'Shopfront Panaflex & Standee Signage',
    material: 'Heavy Star Flex Media',
    finish: 'UV Outdoor Ink + Metal Eyelets',
    summary: 'Wide-format exterior banners and portable display stands built for visibility across Aminpur Bazar and city markets.',
    serviceId: 'banners-flex',
  },
  {
    id: 'work-04',
    category: 'Cards & Invites',
    code: 'PRINT-04',
    title: 'Wedding & Event Invitation Sets',
    material: 'Textured Matte Card Stock',
    finish: 'Crisp Floral & Fine Typography',
    summary: 'Coordinated invitation cards and reception inserts tailored for formal ceremonies and family celebrations.',
    serviceId: 'digital-printing',
  },
  {
    id: 'work-05',
    category: 'Packaging & Merch',
    code: 'PRINT-05',
    title: 'Branded Roll Labels & Mailer Boxes',
    material: 'Waterproof Vinyl / Kraft Board',
    finish: 'Kiss-Cut Rolls & Die-Cut Flaps',
    summary: 'Cohesive packaging seals and exterior-printed boxes for growing retail and online parcel businesses.',
    serviceId: 'offset-printing',
  },
  {
    id: 'work-06',
    category: 'Packaging & Merch',
    code: 'PRINT-06',
    title: 'Corporate Mugs & Event Apparel',
    material: 'Ceramic Sublimation / Cotton Tees',
    finish: 'Vibrant Multi-Color Transfer',
    summary: 'Promotional giveaways, team shirts, and gift mugs produced for offices, academies, and brand launches.',
    serviceId: 'business-printing',
  },
];

const PORTFOLIO_FILTERS = ['All', 'Cards & Invites', 'Marketing', 'Large Format', 'Packaging & Merch'] as const;

interface PrintingServicesSectionProps {
  onViewDetails: (service: ShowcaseService) => void;
  onGetQuote: (serviceId: ServiceId) => void;
}

export function PrintingServicesSection({ onViewDetails, onGetQuote }: PrintingServicesSectionProps) {
  return (
    <section id="all-printing-services" className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12">
      <div data-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#D99B06] mb-1">
            Full-Service Press Floor
          </p>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-[#0A162B]">
            Our Printing Services
          </h2>
          <span className="block w-10 h-[3px] bg-[#F5B81A] rounded-full mt-2" />
          <p className="text-sm text-slate-600 mt-2 max-w-2xl">
            Explore every printing category we handle onsite at 3, Press Market, Faisalabad. View
            specifications, request a custom quote, or order directly on WhatsApp.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onGetQuote('digital-printing')}
          className="btn-sheen self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0A162B] text-white font-display font-bold text-xs uppercase tracking-wide hover:bg-[#162747] whitespace-nowrap"
        >
          Custom Quote
          <ArrowRight className="w-3.5 h-3.5 text-[#F5B81A] arrow-nudge" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SHOWCASE_SERVICES.map((svc, idx) => (
          <article
            key={svc.id}
            data-reveal
            style={{ '--reveal-delay': `${(idx % 4) * 65}ms` } as React.CSSProperties}
            onPointerMove={(e) => handleCardTiltMove(e, 3)}
            onPointerLeave={resetCardTilt}
            className="anim-card group bg-white border border-[#E5E9F0] rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_4px_16px_rgba(10,22,43,0.04)]"
          >
            <div className="relative z-10">
              {/* Preserved Original User-Provided Image (full frame, zero crop, eager load) */}
              <div className="relative aspect-square w-full bg-white dark:bg-[#0D192E] border-b border-[#F0F3F7] overflow-hidden flex items-center justify-center p-2">
                <img
                  src={svc.image}
                  alt={svc.imageAlt}
                  className="w-full h-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.06] rounded-lg"
                />
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#07132B]/90 backdrop-blur-sm text-white text-[10px] font-bold tracking-wide shadow-sm transition-transform duration-200 group-hover:translate-x-0.5">
                  {svc.category}
                </span>
              </div>

              <div className="p-4 pb-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[10.5px] font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#F5B81A]" />
                    {svc.turnaround}
                  </span>
                </div>
                <h3 className="font-display font-extrabold text-[15px] text-[#0A162B] group-hover:text-[#D99B06] transition-colors leading-snug">
                  {svc.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{svc.shortDesc}</p>
              </div>
            </div>

            {/* 3 Functional Action Buttons per Service */}
            <div className="relative z-10 p-4 pt-2 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onViewDetails(svc)}
                  className="py-2 px-2 rounded-lg border border-[#DFE5EE] text-[#0A162B] text-[11px] font-bold hover:border-[#F5B81A] hover:-translate-y-0.5 transition-all duration-150 inline-flex items-center justify-center gap-1 whitespace-nowrap"
                >
                  <Eye className="w-3.5 h-3.5 text-[#D99B06]" />
                  View Details
                </button>
                <button
                  type="button"
                  onClick={() => onGetQuote(svc.quoteServiceId)}
                  className="py-2 px-2 rounded-lg bg-[#0A162B] text-white text-[11px] font-bold hover:bg-[#162747] hover:-translate-y-0.5 transition-all duration-150 inline-flex items-center justify-center gap-1 whitespace-nowrap"
                >
                  <FileText className="w-3.5 h-3.5 text-[#F5B81A]" />
                  Get a Quote
                </button>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Assalam-o-Alaikum Al Harm Printers! I would like to order or ask pricing for: ${svc.title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen w-full py-2 px-3 rounded-lg bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-[11px] uppercase tracking-wide hover:bg-[#E0A30C] inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Order on WhatsApp
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ServiceDetailsModal({
  service,
  onClose,
  onGetQuote,
}: {
  service: ShowcaseService | null;
  onClose: () => void;
  onGetQuote: (serviceId: ServiceId) => void;
}) {
  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#051025]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-[#E4E9F1] shadow-2xl overflow-hidden animate-modal-in max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 sm:h-72 bg-white dark:bg-[#091326] border-b border-[#E4E9F1] shrink-0 flex items-center justify-center p-3">
          <img
            src={service.image}
            alt={service.imageAlt}
            className="w-full h-full object-contain object-center rounded-lg"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#07132B]/85 text-white hover:bg-[#F5B81A] hover:text-[#07132B] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <span className="absolute bottom-3 left-4 px-3 py-1 rounded-md bg-[#07132B]/88 text-[#F5B81A] text-xs font-bold uppercase tracking-wider">
            {service.category}
          </span>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 id="service-modal-title" className="font-display font-extrabold text-2xl text-[#0A162B]">
                {service.title}
              </h3>
              <p className="text-xs font-semibold text-slate-500 mt-1 inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#F5B81A]" />
                Typical turnaround: {service.turnaround}
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">{service.fullDesc}</p>

          <div className="rounded-xl bg-[#F3F5F8] border border-[#E4E9F1] p-4 space-y-2.5">
            <p className="font-display font-bold text-xs uppercase tracking-wider text-[#0A162B]">
              Specifications &amp; Options
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
              {service.specs.map((spec) => (
                <li key={spec} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#F5B81A] shrink-0" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-500 pt-1">
              <strong className="text-[#0A162B]">Ideal for:</strong> {service.bestFor}
            </p>
          </div>

          <p className="text-xs text-slate-500">
            Pricing depends on exact quantity, paper weight, size, and finishing. Request a custom
            quote or message us on WhatsApp for exact Press Market rates.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                onClose();
                onGetQuote(service.quoteServiceId);
              }}
              className="flex-1 min-w-[160px] py-3 px-4 rounded-lg bg-[#0A162B] text-white font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#162747] transition-colors inline-flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4 text-[#F5B81A]" />
              Get a Quote
            </button>
            <a
              href={buildWhatsAppUrl(
                `Assalam-o-Alaikum Al Harm Printers! Please share pricing and details for ${service.title}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[160px] py-3 px-4 rounded-lg bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PortfolioSection({ onGetQuote }: { onGetQuote: (serviceId: ServiceId) => void }) {
  const [activeFilter, setActiveFilter] = useState<(typeof PORTFOLIO_FILTERS)[number]>('All');

  const visibleWorks = useMemo(
    () =>
      activeFilter === 'All'
        ? PORTFOLIO_WORKS
        : PORTFOLIO_WORKS.filter((item) => item.category === activeFilter),
    [activeFilter]
  );

  return (
    <section id="portfolio" className="bg-[#FAFBFD] border-y border-[#E6EAF0] py-14">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-9">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#D99B06] mb-1">
              Print Quality &amp; Capabilities
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-[#0A162B]">
              Previous Work Portfolio
            </h2>
            <span className="block w-10 h-[3px] bg-[#F5B81A] rounded-full mt-2" />
            <p className="text-sm text-slate-600 mt-2 max-w-xl">
              Production specs we regularly deliver for Faisalabad businesses. Visit our counter to
              inspect physical paper and finishing samples firsthand.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {PORTFOLIO_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
                  activeFilter === filter
                    ? 'bg-[#0A162B] text-white'
                    : 'bg-white border border-[#E4E9F1] text-slate-600 hover:text-[#0A162B]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleWorks.map((work) => (
            <div
              key={work.id}
              className="bg-white rounded-2xl border border-[#E5E9F0] p-6 flex flex-col justify-between gap-5 shadow-[0_4px_14px_rgba(10,22,43,0.03)] hover:border-[#F5B81A] transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-display font-extrabold text-[#D99B06] tracking-wider">
                    {work.code}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-[#F3F5F8] text-[#0A162B] font-semibold">
                    {work.category}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-[#0A162B] leading-snug">
                  {work.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{work.summary}</p>

                <dl className="pt-2 border-t border-[#F0F3F7] space-y-1.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-500">Stock / Media</dt>
                    <dd className="font-semibold text-[#0A162B] text-right">{work.material}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-500">Finishing</dt>
                    <dd className="font-semibold text-[#0A162B] text-right">{work.finish}</dd>
                  </div>
                </dl>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onGetQuote(work.serviceId)}
                  className="flex-1 py-2.5 px-3 rounded-lg bg-[#0A162B] text-white text-xs font-bold hover:bg-[#162747] transition-colors"
                >
                  Request Similar Job
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Al Harm Printers! I would like to see samples similar to: ${work.title} (${work.material}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-lg border border-[#F2C94C] text-[#0A162B] text-xs font-bold hover:bg-[#F5B81A] transition-colors inline-flex items-center gap-1"
                  aria-label={`Ask on WhatsApp for ${work.title} samples`}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Samples
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section id="reviews" className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Verified Google Rating Summary */}
        <div className="lg:col-span-5 rounded-2xl bg-[#07132B] text-white p-7 sm:p-8 flex flex-col justify-between gap-6 border border-[#1E3152]">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F5B81A]">
              Customer Reviews &amp; Ratings
            </p>
            <div className="flex items-center gap-4">
              <span className="font-display font-extrabold text-5xl sm:text-6xl text-white tabular-nums leading-none">
                {BUSINESS.rating.toFixed(1)}
              </span>
              <div className="space-y-1">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-[#F5B81A] text-[#F5B81A]" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 tabular-nums">
                  Based on <strong className="text-white">{BUSINESS.reviewCount}</strong> Google reviews
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">
              Al Harm Printers maintains a 5.0-star rating on Google Maps for digital printing
              services in Press Market, Aminpur Bazar, Clock Tower, Faisalabad.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] transition-colors"
            >
              Read Reviews on Google
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Transparent Verified Note + Real Trust Pillars (no fabricated customer quotes) */}
        <div className="lg:col-span-7 bg-[#F3F5F8] border border-[#E5E9F0] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-display font-extrabold text-2xl text-[#0A162B] tracking-tight">
              Verified Local Feedback — Zero Fake Testimonials
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To keep every detail authentic, we link directly to our live Google Maps listing
              instead of displaying invented quotes or sample reviewer names.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl border border-[#E5E9F0] p-4 space-y-1.5">
              <Store className="w-5 h-5 text-[#F5B81A]" />
              <h3 className="font-display font-bold text-sm text-[#0A162B]">Onsite Service</h3>
              <p className="text-xs text-slate-600 leading-snug">
                Inspect paper weights and finished proofs directly at our Press Market desk.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-[#E5E9F0] p-4 space-y-1.5">
              <ShieldCheck className="w-5 h-5 text-[#F5B81A]" />
              <h3 className="font-display font-bold text-sm text-[#0A162B]">5.0 Star Record</h3>
              <p className="text-xs text-slate-600 leading-snug">
                Backed by 161 verified ratings on our public Google business profile.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-[#E5E9F0] p-4 space-y-1.5">
              <MessageCircle className="w-5 h-5 text-[#F5B81A]" />
              <h3 className="font-display font-bold text-sm text-[#0A162B]">Direct Support</h3>
              <p className="text-xs text-slate-600 leading-snug">
                Speak directly with our team via phone or WhatsApp before printing starts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EnquirySection({ onNotify }: { onNotify: (msg: string) => void }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState(SHOWCASE_SERVICES[0].title);
  const [quantity, setQuantity] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [refCode, setRefCode] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !details.trim()) {
      setError('Please enter your name, phone/WhatsApp number, and printing details.');
      return;
    }

    setError('');
    const ref = `AHP-${Math.floor(10000 + Math.random() * 90000)}`;
    const record = {
      ref,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      service: selectedService,
      quantity: quantity.trim(),
      details: details.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('ahp_inquiries') || '[]');
      localStorage.setItem(
        'ahp_inquiries',
        JSON.stringify([record, ...(Array.isArray(existing) ? existing : [])])
      );
    } catch {
      // Ignore storage errors
    }

    setRefCode(ref);
    onNotify(`Enquiry saved (${ref})`);
  };

  const waText = `Assalam-o-Alaikum Al Harm Printers! (Ref: ${refCode ?? 'NEW'})\nName: ${name || '-'}\nPhone: ${phone || '-'}\nService: ${selectedService}\nQuantity/Size: ${quantity || 'To discuss'}\nDetails: ${details || 'Please share quote details.'}`;

  return (
    <section id="enquiry" className="bg-[#FAFBFD] border-y border-[#E6EAF0] py-14">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#D99B06] mb-1">
                Request Pricing
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-[#0A162B]">
                Customer Enquiry Form
              </h2>
              <span className="block w-10 h-[3px] bg-[#F5B81A] rounded-full mt-2" />
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Tell us which printing service you need, your size, quantity, and preferred timeline.
              We will confirm exact Press Market pricing directly with you — no hidden charges.
            </p>

            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#F5B81A] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-700">
                  Direct quotes for short-run digital prints, bulk offset, packaging, and merch.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#F5B81A] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-700">
                  One-click WhatsApp handoff so you can attach PDF, CDR, AI, or PNG files easily.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#F5B81A] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-700">
                  Onsite counter support Sat–Thu, 10:00 AM – 10:00 PM (Closed Friday).
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E5E9F0] rounded-2xl p-6 sm:p-8 shadow-[0_8px_24px_rgba(10,22,43,0.04)]">
            {refCode ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#0A162B]">
                      Enquiry Received ({refCode})
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      Thank you, <strong>{name}</strong>. Send this summary on WhatsApp for the
                      fastest reply from our Press Market desk.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={buildWhatsAppUrl(waText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setRefCode(null);
                      setName('');
                      setPhone('');
                      setEmail('');
                      setQuantity('');
                      setDetails('');
                    }}
                    className="px-5 py-3 rounded-lg border border-[#CBD3DF] text-xs font-bold text-[#0A162B] hover:border-[#F5B81A]"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enq-name" className="block text-xs font-bold text-[#0A162B] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#DFE5EE] text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-phone" className="block text-xs font-bold text-[#0A162B] mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 3XX XXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#DFE5EE] text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enq-service" className="block text-xs font-bold text-[#0A162B] mb-1.5">
                      Printing Service
                    </label>
                    <select
                      id="enq-service"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#DFE5EE] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                    >
                      {SHOWCASE_SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                      <option value="Custom / Other Print Job">Custom / Other Print Job</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="enq-qty" className="block text-xs font-bold text-[#0A162B] mb-1.5">
                      Quantity / Size (Optional)
                    </label>
                    <input
                      id="enq-qty"
                      type="text"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="e.g. 500 cards, 6x3 ft banner"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#DFE5EE] text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="enq-email" className="block text-xs font-bold text-[#0A162B] mb-1.5">
                    Email (Optional)
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#DFE5EE] text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                  />
                </div>

                <div>
                  <label htmlFor="enq-details" className="block text-xs font-bold text-[#0A162B] mb-1.5">
                    Project Details *
                  </label>
                  <textarea
                    id="enq-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Paper preference, colors, finishing, or delivery deadline..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#DFE5EE] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                  />
                </div>

                {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0A162B] text-white font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#162747] transition-colors"
                  >
                    <Send className="w-4 h-4 text-[#F5B81A]" />
                    Submit Enquiry
                  </button>
                  <a
                    href={buildWhatsAppUrl(waText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order on WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeContactSection({ onNotify }: { onNotify: (msg: string) => void }) {
  const [copied, setCopied] = useState(false);
  const liveStatus = getLiveShopStatus();

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.fullAddress);
      setCopied(true);
      onNotify('Address copied to clipboard');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify(BUSINESS.fullAddress);
    }
  };

  return (
    <section id="home-contact" className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14">
      <div data-reveal className="mb-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#D99B06] mb-1">
          Visit or Call Us
        </p>
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-[#0A162B]">
          Contact &amp; Location
        </h2>
        <span className="block w-10 h-[3px] bg-[#F5B81A] rounded-full mt-2" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Real Google Map */}
        <div
          data-reveal
          onPointerMove={handleSpotlightMove}
          className="anim-card lg:col-span-7 bg-white border border-[#E5E9F0] rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-[0_8px_24px_rgba(10,22,43,0.04)]"
        >
          <div className="relative z-10">
            <FaisalabadMiniMap />
          </div>
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-start gap-2.5 min-w-0">
              <MapPin className="w-4 h-4 text-[#F5B81A] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="font-bold text-[#0A162B] leading-snug">{BUSINESS.fullAddress}</p>
                <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                  Plus Code: {BUSINESS.plusCode}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyAddress}
              className="px-3.5 py-2 rounded-lg border border-[#E4E9F1] text-xs font-bold text-[#0A162B] hover:border-[#F5B81A] hover:-translate-y-0.5 transition-all duration-150 inline-flex items-center gap-1.5 shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#F5B81A]" />}
              {copied ? 'Copied' : 'Copy Address'}
            </button>
          </div>
        </div>

        {/* Right: Contact Actions & Hours */}
        <div
          data-reveal
          style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
          onPointerMove={handleSpotlightMove}
          className="anim-card lg:col-span-5 bg-white border border-[#E5E9F0] rounded-2xl p-6 flex flex-col justify-between gap-5 shadow-[0_8px_24px_rgba(10,22,43,0.04)]"
        >
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-bold text-lg text-[#0A162B]">Direct Contact</h3>
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                  liveStatus.isOpen ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'
                }`}
              >
                {liveStatus.label}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={BUSINESS.phoneHref}
                className="btn-sheen py-2.5 px-3.5 rounded-lg bg-[#0A162B] text-white text-xs font-bold hover:bg-[#162747] inline-flex items-center justify-center gap-2 tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#F5B81A]" />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl('Hello Al Harm Printers! I would like to discuss a printing job.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen py-2.5 px-3.5 rounded-lg bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] inline-flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold hover:text-[#0A162B]"
              >
                <Facebook className="w-3.5 h-3.5 text-[#F5B81A]" />
                facebook.com
              </a>
              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold hover:text-[#0A162B]"
              >
                <Navigation className="w-3.5 h-3.5 text-[#F5B81A]" />
                Get Directions
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Store className="w-3.5 h-3.5 text-[#F5B81A]" />
                Onsite services
              </span>
            </div>

            <ul className="divide-y divide-[#F0F3F7] text-xs pt-1 border-t border-[#F0F3F7]">
              {OPENING_HOURS.map((entry) => {
                const isToday = entry.dayIndex === liveStatus.currentDayIndex;
                return (
                  <li
                    key={entry.day}
                    className={`flex items-center justify-between py-1.5 ${
                      isToday ? 'font-bold text-[#0A162B]' : 'text-slate-600'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span>{entry.day}</span>
                      {isToday && (
                        <span className="text-[10px] font-bold text-[#D99B06]">Today</span>
                      )}
                    </span>
                    <span className={`tabular-nums ${entry.isClosed ? 'text-red-600 font-semibold' : ''}`}>
                      {entry.hours}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
