import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Gift,
  MessageCircle,
  Package,
  PenTool,
  ShoppingCart,
  Tag,
  Truck,
} from 'lucide-react';
import {
  BUSINESS,
  CATEGORY_TABS,
  PRODUCTS,
  ProductCategory,
  ProductItem,
  ServiceId,
  buildWhatsAppUrl,
  formatPKR,
} from '../data/storeData';
import { ProductVisual } from './PrintVisuals';
import { handleCardTiltMove, handleSpotlightMove, resetCardTilt } from '../utils/motion';

interface OffersPageProps {
  onConfigureProduct: (product: ProductItem) => void;
  onQuickAddProduct: (product: ProductItem) => void;
  onAddBundleToCart: (item: {
    productId: string;
    name: string;
    summary: string;
    unitPrice: number;
  }) => void;
  onRequestQuote: (serviceId?: ServiceId) => void;
}

interface ComboOffer {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  price: number;
  compareAt: number;
  serviceId: ServiceId;
  featured?: boolean;
  items: string[];
}

const COMBO_OFFERS: ComboOffer[] = [
  {
    id: 'combo-startup',
    badge: 'Popular Starter',
    title: 'Business Identity Kit',
    subtitle: 'Everything a new Faisalabad office or shop needs to launch.',
    price: 4950,
    compareAt: 6400,
    serviceId: 'business-printing',
    items: [
      '500 Visiting Cards (350gsm Matte)',
      '100 A4 Letterheads (100gsm Bond)',
      '1 Invoice / Cash Memo Book (NCR)',
      'Free basic layout verification',
    ],
  },
  {
    id: 'combo-promo',
    badge: 'Best Value · Save 28%',
    title: 'Store Promo Campaign',
    subtitle: 'Built for sales launches, academies, restaurants, and clinics.',
    price: 6800,
    compareAt: 9500,
    serviceId: 'brochures-flyers',
    featured: true,
    items: [
      '1,000 A5 Full-Color Flyers (128gsm Art)',
      '50 A3 Display Posters (Gloss)',
      '1 Hanging Flex Banner (6 × 3 ft)',
      'Free Faisalabad City Delivery',
    ],
  },
  {
    id: 'combo-branding',
    badge: 'Retail & Events',
    title: 'Shopfront & Packaging Pack',
    subtitle: 'Stand out outdoors and seal your parcels with custom labels.',
    price: 5400,
    compareAt: 7400,
    serviceId: 'banners-flex',
    items: [
      '1 Roll-Up Standee (2 × 5 ft) + Print',
      '500 Die-Cut Vinyl Stickers (2 × 2 in)',
      '250 Product Hang Tags or Cards',
      'Same-day digital prepress check',
    ],
  },
];

export function OffersPage({
  onConfigureProduct,
  onQuickAddProduct,
  onAddBundleToCart,
  onRequestQuote,
}: OffersPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');

  const discountedProducts = useMemo(() => {
    return PRODUCTS.filter(
      (p) => selectedCategory === 'all' || p.category === selectedCategory
    );
  }, [selectedCategory]);

  const maxDiscount = useMemo(
    () => Math.max(...PRODUCTS.map((p) => p.discountPercent)),
    []
  );

  return (
    <div className="bg-white">
      {/* 1. OFFERS HERO */}
      <section className="relative overflow-hidden bg-[#051025] text-white">
        <div
          className="hidden lg:block absolute inset-y-0 right-0 w-[52%] opacity-45 pointer-events-none select-none"
          aria-hidden="true"
        >
          <img
            src="/assets/images/hero_printer_ultra.jpg"
            alt=""
            className="w-full h-full object-cover object-right"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 35%, black 100%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 35%, black 100%)',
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
            <p className="hero-reveal hero-reveal-1 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F5B81A]">
              <Gift className="w-4 h-4" />
              Special Print Deals · Direct Press Market Rates
            </p>
            <h1
              className="hero-reveal hero-reveal-2 font-display font-extrabold tracking-tight leading-[1.06] text-white"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', textWrap: 'balance' }}
            >
              Save Up To <span className="text-[#F5B81A]">{maxDiscount}% Off</span> on Printing Essentials
            </h1>
            <p className="hero-reveal hero-reveal-3 text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
              Lock in discounted PKR pricing on visiting cards, flyers, brochures, posters, flex
              banners, and value combo packs — printed fresh at 3, Press Market, Faisalabad.
            </p>

            <div className="hero-reveal hero-reveal-4 flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('offers-combos');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-sheen group inline-flex items-center gap-2 px-7 py-3 rounded-md bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(245,184,26,0.3)] active:translate-y-0 transition-all duration-200 whitespace-nowrap"
              >
                Explore Combo Packs
                <ArrowRight className="arrow-nudge w-4 h-4" />
              </button>
              <a
                href={buildWhatsAppUrl(
                  'Assalam-o-Alaikum Al Harm Printers! I would like to ask about your current printing offers and bulk discounts.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-md border border-white/35 bg-white/5 text-white font-display font-bold text-xs uppercase tracking-wide hover:bg-white/10 hover:border-[#F5B81A] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#F5B81A] transition-transform duration-200 group-hover:scale-110" />
                WhatsApp Bulk Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLOATING 4-PERK STRIP */}
      <section className="relative z-20 max-w-[1280px] mx-auto px-4 sm:px-6 -mt-12" data-reveal="">
        <div className="bg-white rounded-2xl shadow-[0_14px_38px_rgba(10,22,43,0.09)] border border-[#E6EAF0] p-5 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 lg:divide-x lg:divide-[#ECEFF4]">
            <div className="group flex items-start gap-3 lg:px-3 transition-transform duration-200 hover:-translate-y-0.5">
              <Tag className="w-6 h-6 text-[#F5B81A] shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6" />
              <div>
                <p className="font-display font-extrabold text-sm text-[#0A162B]">Up to {maxDiscount}% Off</p>
                <p className="text-xs text-slate-500 mt-0.5">Discounted base rates in PKR</p>
              </div>
            </div>
            <div className="group flex items-start gap-3 lg:px-4 transition-transform duration-200 hover:-translate-y-0.5">
              <PenTool className="w-6 h-6 text-[#F5B81A] shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6" />
              <div>
                <p className="font-display font-extrabold text-sm text-[#0A162B]">Free File Check</p>
                <p className="text-xs text-slate-500 mt-0.5">Pre-press review before printing</p>
              </div>
            </div>
            <div className="group flex items-start gap-3 lg:px-4 transition-transform duration-200 hover:-translate-y-0.5">
              <Truck className="w-6 h-6 text-[#F5B81A] shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110 group-hover:translate-x-0.5" />
              <div>
                <p className="font-display font-extrabold text-sm text-[#0A162B]">Free Local Delivery</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  On orders above {formatPKR(BUSINESS.freeDeliveryThreshold)}
                </p>
              </div>
            </div>
            <div className="group flex items-start gap-3 lg:px-4 transition-transform duration-200 hover:-translate-y-0.5">
              <Package className="w-6 h-6 text-[#F5B81A] shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3" />
              <div>
                <p className="font-display font-extrabold text-sm text-[#0A162B]">Bulk Offset Savings</p>
                <p className="text-xs text-slate-500 mt-0.5">Extra trade discount on large runs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VALUE COMBO BUNDLES */}
      <section id="offers-combos" className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9" data-reveal="">
          <div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A162B] tracking-tight">
              Ready-Made Combo Packs
            </h2>
            <span className="block w-10 h-[3px] bg-[#F5B81A] rounded-full mt-2" />
            <p className="text-sm text-slate-600 mt-2">
              Bundle essential print items together for lower unit rates and unified color quality.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRequestQuote('offset-printing')}
            className="group self-start sm:self-auto text-xs font-display font-bold uppercase tracking-wide text-[#0A162B] hover:text-[#D99B06] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
          >
            Need a Custom Bundle?
            <ArrowRight className="arrow-nudge w-4 h-4 text-[#F5B81A]" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {COMBO_OFFERS.map((combo, idx) => {
            const savings = combo.compareAt - combo.price;
            return (
              <div
                key={combo.id}
                onPointerMove={(e) => handleCardTiltMove(e, 3)}
                onPointerLeave={resetCardTilt}
                data-reveal=""
                style={{ transitionDelay: `${idx * 70}ms` }}
                className={`anim-card rounded-2xl p-7 flex flex-col justify-between gap-6 border ${
                  combo.featured
                    ? 'bg-[#07132B] text-white border-[#F5B81A] shadow-[0_14px_34px_rgba(245,184,26,0.18)]'
                    : 'bg-white border-[#E5E9F0]'
                }`}
              >
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        combo.featured ? 'text-[#F5B81A]' : 'text-[#D99B06]'
                      }`}
                    >
                      {combo.badge}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#FFD74B] text-[#0A162B] text-[10px] font-extrabold tabular-nums">
                      Save {formatPKR(savings)}
                    </span>
                  </div>

                  <div>
                    <h3
                      className={`font-display font-extrabold text-xl ${
                        combo.featured ? 'text-white' : 'text-[#0A162B]'
                      }`}
                    >
                      {combo.title}
                    </h3>
                    <p
                      className={`text-xs sm:text-sm mt-1 leading-relaxed ${
                        combo.featured ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {combo.subtitle}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-2.5 pt-1">
                    <span
                      className={`font-display font-extrabold text-3xl tabular-nums ${
                        combo.featured ? 'text-[#F5B81A]' : 'text-[#0A162B]'
                      }`}
                    >
                      {formatPKR(combo.price)}
                    </span>
                    <span
                      className={`text-sm line-through tabular-nums ${
                        combo.featured ? 'text-slate-400' : 'text-slate-400'
                      }`}
                    >
                      {formatPKR(combo.compareAt)}
                    </span>
                  </div>

                  <ul
                    className={`space-y-2.5 pt-4 border-t text-xs sm:text-sm ${
                      combo.featured
                        ? 'border-white/15 text-slate-200'
                        : 'border-[#F0F3F7] text-slate-700'
                    }`}
                  >
                    {combo.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F5B81A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 flex items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onAddBundleToCart({
                        productId: combo.id,
                        name: combo.title,
                        summary: combo.items.slice(0, 3).join(' · '),
                        unitPrice: combo.price,
                      })
                    }
                    className={`btn-sheen flex-1 py-3 px-4 rounded-lg font-display font-extrabold text-xs uppercase tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 inline-flex items-center justify-center gap-2 ${
                      combo.featured
                        ? 'bg-[#F5B81A] text-[#0A162B] hover:bg-[#E0A30C]'
                        : 'bg-[#0A162B] text-white hover:bg-[#162747]'
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add Bundle
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestQuote(combo.serviceId)}
                    className={`py-3 px-4 rounded-lg text-xs font-bold border transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap ${
                      combo.featured
                        ? 'border-white/25 text-white hover:bg-white/10 hover:border-[#F5B81A]'
                        : 'border-[#CBD3DF] text-[#0A162B] hover:border-[#F5B81A]'
                    }`}
                  >
                    Customize
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. DISCOUNTED CATALOG ITEMS */}
      <section className="bg-[#FAFBFD] border-y border-[#E6EAF0] py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8" data-reveal="">
            <div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A162B] tracking-tight">
                All Discounted Products
              </h2>
              <span className="block w-10 h-[3px] bg-[#F5B81A] rounded-full mt-2" />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORY_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 ${
                    selectedCategory === tab.id
                      ? 'bg-[#0A162B] text-white shadow-sm'
                      : 'bg-white border border-[#E4E9F1] text-slate-600 hover:text-[#0A162B] hover:border-[#F5B81A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {discountedProducts.map((product, idx) => (
              <article
                key={product.id}
                onPointerMove={handleSpotlightMove}
                data-reveal=""
                style={{ transitionDelay: `${(idx % 3) * 65}ms` }}
                className="anim-card group bg-white border border-[#E5E9F0] rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_4px_14px_rgba(10,22,43,0.03)]"
              >
                <div className="relative z-10">
                  <button
                    type="button"
                    onClick={() => onConfigureProduct(product)}
                    className="block w-full relative overflow-hidden"
                  >
                    <ProductVisual type={product.visualType} />
                    <span className="absolute top-3 right-3 px-2 py-1 rounded bg-[#FFD74B] text-[#0A162B] text-[10px] font-extrabold tabular-nums shadow-sm transition-transform duration-200 group-hover:scale-105">
                      {product.discountPercent}% OFF
                    </span>
                  </button>
                  <div className="p-5 pb-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-base text-[#0A162B] group-hover:text-[#B47D00] transition-colors">
                        {product.name}
                      </h3>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {product.turnaround}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 px-5 pb-5 pt-2 space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display font-extrabold text-lg text-[#0A162B] tabular-nums">
                      {formatPKR(product.basePrice)}
                    </span>
                    <span className="text-xs text-slate-400 line-through tabular-nums">
                      {formatPKR(product.compareAtPrice)}
                    </span>
                  </div>

                  <div className="flex items-stretch rounded-lg border border-[#F2C94C] overflow-hidden bg-white">
                    <button
                      type="button"
                      onClick={() => onConfigureProduct(product)}
                      className="flex-1 py-2.5 px-3 text-[#0A162B] text-xs font-display font-extrabold uppercase tracking-wide hover:bg-[#0A162B] hover:text-white transition-colors"
                    >
                      Configure &amp; Order
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAddProduct(product)}
                      className="px-3.5 border-l border-[#F2C94C] text-[#0A162B] hover:bg-[#F5B81A] active:scale-95 transition-all flex items-center justify-center"
                      aria-label={`Add ${product.name} to cart`}
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BULK OFFSET QUOTE BANNER */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12" data-reveal="">
        <div
          onPointerMove={handleSpotlightMove}
          className="anim-card rounded-2xl bg-[#0A162B] text-white px-6 py-8 sm:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="relative z-10 space-y-1.5 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F5B81A]">
              Wholesale &amp; Trade Rates
            </p>
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white">
              Ordering 5,000+ Flyers, Tags or Boxes?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Send us your quantity and size for custom offset pricing directly from our Press Market floor.
            </p>
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onRequestQuote('offset-printing')}
              className="btn-sheen px-6 py-3 rounded-md bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
            >
              Get Bulk Quote
            </button>
            <a
              href={BUSINESS.phoneHref}
              className="px-6 py-3 rounded-md border border-white/30 text-white font-display font-bold text-xs uppercase tracking-wide hover:bg-white/10 hover:border-[#F5B81A] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap tabular-nums"
            >
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
