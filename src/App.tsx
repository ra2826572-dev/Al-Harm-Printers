import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Clock,
  Facebook,
  Gift,
  LayoutGrid,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Navigation,
  PenTool,
  Phone,
  Search,
  ShieldCheck,
  ShoppingCart,
  Store,
  Sun,
  Tag,
  Truck,
  X,
} from 'lucide-react';
import {
  BUSINESS,
  CATEGORY_TABS,
  PRODUCTS,
  ProductCategory,
  ProductItem,
  SERVICES,
  ServiceId,
  buildWhatsAppUrl,
  formatPKR,
  getLiveShopStatus,
} from './data/storeData';
import {
  BrandMark,
  HeroPressIllustration,
  InkSplashVisual,
  ProductVisual,
} from './components/PrintVisuals';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { ProductConfigModal } from './components/ProductConfigModal';
import { QuoteModal } from './components/QuoteModal';
import { DesignStudioModal } from './components/DesignStudioModal';
import { PolicyModal } from './components/PolicyModal';
import { ShopInfoModal } from './components/ShopInfoModal';
import { AboutPage } from './components/AboutPage';
import { OffersPage } from './components/OffersPage';
import { ContactPage } from './components/ContactPage';
import {
  HomeContactSection,
  PrintingServicesSection,
  ServiceDetailsModal,
  ShowcaseService,
} from './components/ShowcaseSections';
import { handleSpotlightMove, useScrollReveals } from './utils/motion';

const SERVICE_ICON_IMAGES: Record<ServiceId, string> = {
  'business-printing': '/assets/images/svc_business_ultra.jpg',
  'digital-printing': '/assets/images/svc_digital_ultra.jpg',
  'offset-printing': '/assets/images/svc_offset_ultra.jpg',
  'visiting-cards': '/assets/images/svc_cards_ultra.jpg',
  'brochures-flyers': '/assets/images/svc_brochures_ultra.jpg',
  'banners-flex': '/assets/images/svc_banners_ultra.jpg',
};

const HOW_IT_WORKS_ITEMS = [
  { num: '1', title: 'CHOOSE PRODUCT', desc: 'Select the product you need' },
  { num: '2', title: 'UPLOAD / DESIGN', desc: 'Upload your file or design online' },
  { num: '3', title: 'PLACE ORDER', desc: 'Review & place your order' },
  { num: '4', title: 'PRINT & DELIVER', desc: 'Pickup onsite or local delivery' },
];

const WHY_CHOOSE_ITEMS = [
  '5.0 Rated (161 Google Reviews)',
  'Latest Printing Technology',
  'Premium Quality Materials',
  'Competitive Market Pricing',
  'Onsite Service & Fast Delivery',
];

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem('ahp_cart_v1');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialTheme(): 'light' | 'dark' {
  try {
    return localStorage.getItem('ahp_theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(loadInitialTheme);
  const [activePage, setActivePage] = useState<'home' | 'about' | 'offers' | 'contact'>('home');
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openDropdown, setOpenDropdown] = useState<'services' | 'products' | null>(null);
  const [showAllServicesPanel, setShowAllServicesPanel] = useState(false);
  const [activeServiceId, setActiveServiceId] = useState<ServiceId | null>(null);

  const [configuringProduct, setConfiguringProduct] = useState<ProductItem | null>(null);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteInitialService, setQuoteInitialService] = useState<ServiceId>('digital-printing');
  const [studioOpen, setStudioOpen] = useState(false);
  const [policyKey, setPolicyKey] = useState<string | null>(null);
  const [shopInfoOpen, setShopInfoOpen] = useState(false);
  const [shopInfoTab, setShopInfoTab] = useState<'overview' | 'hours'>('overview');
  const [selectedShowcaseService, setSelectedShowcaseService] = useState<ShowcaseService | null>(null);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [toast, setToast] = useState<string | null>(null);
  const [liveStatus, setLiveStatus] = useState(() => getLiveShopStatus());
  const navRef = useRef<HTMLDivElement>(null);

  useScrollReveals(activePage);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('ahp_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('ahp_cart_v1', JSON.stringify(cart));
    } catch {
      // Ignore quota errors
    }
  }, [cart]);

  useEffect(() => {
    const timer = window.setInterval(() => setLiveStatus(getLiveShopStatus()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const showToast = (msg: string) => setToast(msg);
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat = selectedCategory === 'all' || product.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.subtitle.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const addToCart = (item: {
    productId: string;
    name: string;
    summary: string;
    unitPrice: number;
    artworkName?: string;
  }) => {
    const cartId = `${item.productId}::${item.summary}::${item.artworkName ?? ''}`;
    setCart((prev) => {
      const existing = prev.find((p) => p.cartId === cartId);
      if (existing) {
        return prev.map((p) => (p.cartId === cartId ? { ...p, quantity: p.quantity + 1 } : p));
      }
      return [...prev, { ...item, cartId, quantity: 1 }];
    });
    showToast(`Added ${item.name} to cart`);
  };

  const quickAddProduct = (product: ProductItem) => {
    const defaultQty = product.quantities[Math.min(2, product.quantities.length - 1)] ?? product.quantities[0];
    addToCart({
      productId: product.id,
      name: product.name,
      summary: `${defaultQty.qty} ${product.unitLabel} · ${product.sizes[0].label} · ${product.papers[0].label}`,
      unitPrice: product.basePrice,
    });
  };

  const updateCartQty = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.cartId === cartId ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const openQuoteFor = (serviceId: ServiceId = 'digital-printing') => {
    setOpenDropdown(null);
    setQuoteInitialService(serviceId);
    setQuoteModalOpen(true);
  };

  const openShopInfo = (tab: 'overview' | 'hours' = 'overview') => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setShopInfoTab(tab);
    setShopInfoOpen(true);
  };

  const goToPage = (page: 'home' | 'about' | 'offers' | 'contact') => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToAbout = () => goToPage('about');

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    if (activePage !== 'home') {
      setActivePage('home');
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 60);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectServiceTile = (serviceId: ServiceId) => {
    const svc = SERVICES.find((s) => s.id === serviceId);
    if (!svc) return;
    setActiveServiceId(serviceId);
    setShowAllServicesPanel(true);
    const el = document.getElementById('services-detail');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('success');
    try {
      localStorage.setItem('ahp_newsletter_email', trimmed);
    } catch {
      // Ignore storage errors
    }
    setNewsletterEmail('');
    showToast('Subscribed to Al Harm Printers updates');
  };

  const activeService = SERVICES.find((s) => s.id === activeServiceId) ?? null;

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* 1. EXACT WHITE MAIN NAVIGATION BAR (No top bar above, matching close-up screenshot) */}
      <header
        ref={navRef}
        className="sticky top-0 z-40 bg-white border-b border-[#EAECEF] shadow-[0_2px_10px_rgba(10,22,43,0.03)]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-[76px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            {/* Left: Official Al Harm Printers Logo */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setActivePage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B81A] rounded-lg"
              aria-label="Al Harm Printers Home"
            >
              <BrandMark />
            </a>

            {/* Center: Single-Line Uppercase Links */}
            <nav className="hidden lg:flex items-center gap-6 text-[12px] font-bold tracking-wide text-[#0A162B]">
              <button
                type="button"
                onClick={() => {
                  setActivePage('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative py-2 transition-colors whitespace-nowrap shrink-0 ${
                  activePage === 'home'
                    ? 'text-[#F5B81A] hover:text-[#D99B06]'
                    : 'nav-link-anim hover:text-[#F5B81A]'
                }`}
              >
                HOME
                {activePage === 'home' && (
                  <span className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#F5B81A] rounded-full" />
                )}
              </button>
              <button
                type="button"
                onClick={goToAbout}
                className={`relative py-2 transition-colors whitespace-nowrap shrink-0 ${
                  activePage === 'about'
                    ? 'text-[#F5B81A] hover:text-[#D99B06]'
                    : 'nav-link-anim hover:text-[#F5B81A]'
                }`}
              >
                ABOUT US
                {activePage === 'about' && (
                  <span className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#F5B81A] rounded-full" />
                )}
              </button>

              {/* Products Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenDropdown((v) => (v === 'products' ? null : 'products'))}
                  className="nav-link-anim py-2 inline-flex items-center gap-1 hover:text-[#F5B81A] transition-colors whitespace-nowrap shrink-0"
                >
                  PRODUCTS
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      openDropdown === 'products' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openDropdown === 'products' && (
                  <div className="absolute left-0 top-full mt-3 w-60 bg-white rounded-xl border border-[#E4E9F1] shadow-xl py-2 z-50 animate-modal-in">
                    {PRODUCTS.map((prod) => (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => {
                          setOpenDropdown(null);
                          setConfiguringProduct(prod);
                        }}
                        className="w-full text-left px-4 py-2 text-xs hover:bg-[#F3F5F8] hover:pl-5 transition-all duration-150 flex items-center justify-between"
                      >
                        <span className="font-bold text-[#0A162B]">{prod.name}</span>
                        <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                          {formatPKR(prod.basePrice)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setStudioOpen(true)}
                className="nav-link-anim py-2 hover:text-[#F5B81A] transition-colors whitespace-nowrap shrink-0"
              >
                DESIGN ONLINE
              </button>
              <button
                type="button"
                onClick={() => goToPage('offers')}
                className={`relative py-2 transition-colors whitespace-nowrap shrink-0 ${
                  activePage === 'offers'
                    ? 'text-[#F5B81A] hover:text-[#D99B06]'
                    : 'nav-link-anim hover:text-[#F5B81A]'
                }`}
              >
                OFFERS
                {activePage === 'offers' && (
                  <span className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#F5B81A] rounded-full" />
                )}
              </button>
              <button
                type="button"
                onClick={() => goToPage('contact')}
                className={`relative py-2 transition-colors whitespace-nowrap shrink-0 ${
                  activePage === 'contact'
                    ? 'text-[#F5B81A] hover:text-[#D99B06]'
                    : 'nav-link-anim hover:text-[#F5B81A]'
                }`}
              >
                CONTACT US
                {activePage === 'contact' && (
                  <span className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#F5B81A] rounded-full" />
                )}
              </button>
            </nav>
          </div>

          {/* Right: Minimal Action Icons (Search, Theme Toggle, Shop Info, Cart) */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              className="p-2 rounded-lg text-[#0A162B] hover:bg-[#F3F5F8] transition-colors"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            >
              {theme === 'dark' ? (
                <Sun className="w-[19px] h-[19px] text-[#F5B81A]" />
              ) : (
                <Moon className="w-[19px] h-[19px]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setSearchOpen((v) => !v);
                setShowFilters(true);
                scrollTo('products');
              }}
              className="p-2 rounded-lg text-[#0A162B] hover:bg-[#F3F5F8] transition-colors"
              aria-label="Search products"
            >
              <Search className="w-[19px] h-[19px]" />
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative p-2 rounded-lg text-[#0A162B] hover:bg-[#F3F5F8] transition-colors"
              aria-label={`Shopping cart with ${cartCount} items`}
            >
              <ShoppingCart className="w-[19px] h-[19px]" />
              <span className="absolute top-0.5 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#F5B81A] text-[#0A162B] text-[10px] font-extrabold leading-none flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-[#0A162B] hover:bg-[#F3F5F8]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E4E9F1] bg-white px-4 py-3 space-y-1 shadow-lg">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setActivePage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`block w-full text-left px-3 py-2 text-xs font-bold ${
                activePage === 'home' ? 'text-[#F5B81A]' : 'text-[#0A162B]'
              }`}
            >
              HOME
            </button>
            <button
              type="button"
              onClick={goToAbout}
              className={`block w-full text-left px-3 py-2 text-xs font-bold ${
                activePage === 'about' ? 'text-[#F5B81A]' : 'text-[#0A162B]'
              }`}
            >
              ABOUT US
            </button>
            <button
              type="button"
              onClick={() => scrollTo('services')}
              className="block w-full text-left px-3 py-2 text-xs font-bold text-[#0A162B]"
            >
              SERVICES
            </button>
            <button
              type="button"
              onClick={() => scrollTo('products')}
              className="block w-full text-left px-3 py-2 text-xs font-bold text-[#0A162B]"
            >
              PRODUCTS
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setStudioOpen(true);
              }}
              className="block w-full text-left px-3 py-2 text-xs font-bold text-[#0A162B]"
            >
              DESIGN ONLINE
            </button>
            <button
              type="button"
              onClick={() => goToPage('offers')}
              className={`block w-full text-left px-3 py-2 text-xs font-bold ${
                activePage === 'offers' ? 'text-[#F5B81A]' : 'text-[#0A162B]'
              }`}
            >
              OFFERS
            </button>
            <button
              type="button"
              onClick={() => goToPage('contact')}
              className={`block w-full text-left px-3 py-2 text-xs font-bold ${
                activePage === 'contact' ? 'text-[#F5B81A]' : 'text-[#0A162B]'
              }`}
            >
              CONTACT US
            </button>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {activePage === 'about' ? (
          <AboutPage
            onRequestQuote={(svc) => openQuoteFor(svc ?? 'digital-printing')}
            onExploreProducts={() => scrollTo('products')}
            onOpenStudio={() => setStudioOpen(true)}
            onCopySuccess={showToast}
          />
        ) : activePage === 'offers' ? (
          <OffersPage
            onConfigureProduct={(product) => setConfiguringProduct(product)}
            onQuickAddProduct={quickAddProduct}
            onAddBundleToCart={addToCart}
            onRequestQuote={(svc) => openQuoteFor(svc ?? 'offset-printing')}
          />
        ) : activePage === 'contact' ? (
          <ContactPage
            onCopySuccess={showToast}
            onRequestQuote={(svc) => openQuoteFor(svc ?? 'digital-printing')}
          />
        ) : (
        <>
        {/* 2. EXACT HERO BANNER (Matching image_8759e3a1.png HD layout) */}
        <section className="relative overflow-hidden bg-[#051025]">
          {/* Exact HD right-side printing press image */}
          <div className="hidden lg:block absolute inset-y-0 right-0 w-[64%] pointer-events-none select-none">
            <HeroPressIllustration />
          </div>
          {/* Smooth navy fade into curved printed paper & CMYK splashes */}
          <div
            className="hidden lg:block absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, #051025 0%, #061229 33%, rgba(6,18,41,0.92) 41%, rgba(6,18,41,0.18) 56%, transparent 69%)',
            }}
            aria-hidden="true"
          />

          <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Copy Block */}
              <div className="lg:col-span-6 space-y-5 text-white">
                <h1
                  className="hero-reveal hero-reveal-1 font-display font-extrabold uppercase tracking-tight leading-[1.02]"
                  style={{ fontSize: 'clamp(2.4rem, 4.3vw, 3.85rem)' }}
                >
                  <span className="block text-white text-[0.64em] tracking-[0.015em] mb-1">
                    WE PRINT YOUR
                  </span>
                  <span className="block text-[#F5B81A] text-[1.15em]">DREAMS</span>
                  <span className="block text-white">INTO REALITY</span>
                </h1>

                <p className="hero-reveal hero-reveal-2 text-sm sm:text-[16px] text-slate-200 leading-relaxed max-w-md">
                  High quality printing services for business, personal &amp; promotional needs.
                </p>

                {/* Exact 3 horizontal trust points */}
                <div className="hero-reveal hero-reveal-3 grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
                  <div className="group flex items-start gap-2.5 transition-transform duration-200 hover:-translate-y-0.5">
                    <Award className="w-6 h-6 text-[#F5B81A] shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6" strokeWidth={1.7} />
                    <div>
                      <p className="text-[11px] font-bold tracking-wide uppercase text-white leading-tight">
                        PREMIUM QUALITY
                      </p>
                      <p className="text-[11px] text-slate-300 mt-0.5 leading-tight">
                        High Resolution Prints
                      </p>
                    </div>
                  </div>
                  <div className="group flex items-start gap-2.5 transition-transform duration-200 hover:-translate-y-0.5">
                    <Truck className="w-6 h-6 text-[#F5B81A] shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110 group-hover:translate-x-0.5" strokeWidth={1.7} />
                    <div>
                      <p className="text-[11px] font-bold tracking-wide uppercase text-white leading-tight">
                        FAST DELIVERY
                      </p>
                      <p className="text-[11px] text-slate-300 mt-0.5 leading-tight">
                        On Time, Every Time
                      </p>
                    </div>
                  </div>
                  <div className="group flex items-start gap-2.5 transition-transform duration-200 hover:-translate-y-0.5">
                    <Tag className="w-6 h-6 text-[#F5B81A] shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6" strokeWidth={1.7} />
                    <div>
                      <p className="text-[11px] font-bold tracking-wide uppercase text-white leading-tight">
                        BEST PRICES
                      </p>
                      <p className="text-[11px] text-slate-300 mt-0.5 leading-tight">
                        Affordable for All
                      </p>
                    </div>
                  </div>
                </div>

                {/* Exact 2 Hero Buttons */}
                <div className="hero-reveal hero-reveal-4 flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollTo('products')}
                    className="btn-sheen inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-md bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] hover:shadow-[0_10px_24px_rgba(245,184,26,0.35)] whitespace-nowrap min-w-[162px]"
                  >
                    ORDER NOW
                    <ArrowRight className="w-4 h-4 arrow-nudge" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openQuoteFor('digital-printing')}
                    className="btn-sheen inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-md border border-white/45 bg-[#051025]/55 text-white font-display font-bold text-xs uppercase tracking-wide hover:bg-white/15 hover:border-[#F5B81A]/80 whitespace-nowrap min-w-[162px]"
                  >
                    GET A QUOTE
                  </button>
                </div>
              </div>

              {/* Mobile / Tablet Image Preview */}
              <div className="lg:hidden relative rounded-xl overflow-hidden shadow-2xl border border-white/10">
                <img
                  src="/assets/images/hero_printer_ultra.jpg"
                  alt="Commercial digital printing press with vibrant CMYK ink splashes"
                  className="w-full h-auto object-cover block"
                />
                <div className="anim-float-badge absolute bottom-3 right-3 w-[82px] h-[82px] rounded-full bg-[#07132B]/92 backdrop-blur-sm border-2 border-[#F5B81A] flex flex-col items-center justify-center text-center shadow-xl leading-none">
                  <span className="text-[8px] font-bold uppercase tracking-wider text-slate-200">UP TO</span>
                  <span className="font-display font-extrabold text-[22px] text-[#F5B81A] my-0.5 tabular-nums">30%</span>
                  <span className="text-[9px] font-extrabold uppercase tracking-wider text-white">OFF</span>
                </div>
              </div>
            </div>
          </div>

          {/* Crisp Vector Desktop "UP TO 30% OFF" Badge */}
          <div className="anim-float-badge hidden lg:flex absolute right-8 xl:right-12 bottom-16 z-10 w-[114px] h-[114px] rounded-full bg-[#07132B]/92 backdrop-blur-sm border-2 border-[#F5B81A] shadow-[0_14px_34px_rgba(0,0,0,0.45)] flex-col items-center justify-center text-center leading-none select-none hover:scale-105 hover:shadow-[0_0_28px_rgba(245,184,26,0.42)]">
            <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-200">
              UP TO
            </span>
            <span className="font-display font-extrabold text-[34px] text-[#F5B81A] my-1 tabular-nums">
              30%
            </span>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">
              OFF
            </span>
          </div>
        </section>

        {/* 3. EXACT FLOATING 7-ITEM SERVICES BAR (Hugging hero bottom edge) */}
        <section id="services" className="relative z-20 max-w-[1280px] mx-auto px-4 sm:px-6 -mt-8 sm:-mt-10">
          <div
            data-reveal
            className="bg-white rounded-2xl shadow-[0_14px_38px_rgba(10,22,43,0.10)] border border-[#E6EAF0] px-2.5 py-2.5 sm:px-3 sm:py-3"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-[repeat(6,1fr)_136px] items-stretch divide-y sm:divide-y-0 divide-[#E8ECF2]">
              {SERVICES.map((service, idx) => {
                const iconSrc = SERVICE_ICON_IMAGES[service.id];
                const isActive = activeServiceId === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleSelectServiceTile(service.id)}
                    className={`group flex flex-col items-center justify-start text-center px-3 py-3 sm:py-3.5 transition-all duration-200 hover:-translate-y-1 rounded-xl lg:rounded-none ${
                      idx < SERVICES.length - 1 ? 'lg:border-r lg:border-[#E8ECF2]' : ''
                    }`}
                  >
                    <span
                      className={`svc-icon-disc w-[72px] h-[72px] rounded-full flex items-center justify-center mb-2 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:shadow-[0_10px_22px_rgba(245,184,26,0.22)] ${
                        isActive ? 'ring-2 ring-[#F5B81A] bg-white' : ''
                      }`}
                    >
                      <img
                        src={iconSrc}
                        alt={service.title}
                        className="w-[72px] h-[72px] object-contain mix-blend-multiply select-none"
                      />
                    </span>
                    <span className="font-display font-extrabold text-[11.5px] uppercase tracking-[0.01em] text-[#0A162B] group-hover:text-[#D99B06] transition-colors leading-tight">
                      {service.title}
                    </span>
                    <span className="text-[11px] text-[#4B5563] mt-1 leading-[1.3] max-w-[138px]">
                      {service.subtitle}
                    </span>
                  </button>
                );
              })}

              {/* 7th Dark Navy Block: VIEW ALL SERVICES */}
              <div className="col-span-2 sm:col-span-4 lg:col-span-1 lg:pl-3 p-1.5 lg:p-0 flex items-stretch">
                <button
                  type="button"
                  onClick={() => {
                    setActiveServiceId(null);
                    setShowAllServicesPanel((v) => !v);
                  }}
                  className="btn-sheen group w-full rounded-xl bg-[#050E22] text-white hover:bg-[#102042] flex flex-row lg:flex-col items-center justify-center gap-2.5 px-4 py-4 shadow-[0_6px_16px_rgba(5,14,34,0.18)]"
                >
                  <LayoutGrid className="w-8 h-8 text-white transition-transform duration-300 group-hover:rotate-90 group-hover:text-[#F5B81A]" strokeWidth={1.6} />
                  <span className="font-display font-bold text-[12px] uppercase tracking-[0.03em] leading-[1.25] text-center">
                    VIEW ALL
                    <br className="hidden lg:block" /> SERVICES
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Expandable Details Drawer when user clicks a service */}
          <div id="services-detail">
            {showAllServicesPanel && (
              <div className="mt-4 rounded-xl bg-[#F4F6F9] border border-[#E4E9F1] p-5 sm:p-6 animate-modal-in">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="font-display font-extrabold text-base uppercase text-[#0A162B]">
                    {activeService ? activeService.title : 'All Printing Services'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowAllServicesPanel(false)}
                    className="p-1 text-slate-500 hover:text-[#0A162B]"
                    aria-label="Close service details"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {activeService ? (
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                    <div className="space-y-2 max-w-2xl">
                      <p className="text-sm text-slate-700 leading-relaxed">{activeService.description}</p>
                      <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs font-medium text-[#0A162B]">
                        {activeService.highlights.map((h) => (
                          <span key={h} className="inline-flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#F5B81A]" />
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => openQuoteFor(activeService.id)}
                      className="px-5 py-2.5 rounded-lg bg-[#0A162B] text-white text-xs font-bold hover:bg-[#162747] whitespace-nowrap shrink-0"
                    >
                      Get Quote for {activeService.title}
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {SERVICES.map((svc) => (
                      <div key={svc.id} className="bg-white rounded-lg p-4 border border-[#E4E9F1] flex flex-col justify-between gap-3">
                        <div>
                          <p className="font-display font-bold text-sm text-[#0A162B]">{svc.title}</p>
                          <p className="text-xs text-slate-600 mt-1">{svc.description}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => openQuoteFor(svc.id)}
                          className="self-start text-xs font-bold text-[#0A162B] hover:text-[#D99B06] inline-flex items-center gap-1"
                        >
                          Request Quote <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* 4. OUR PRINTING SERVICES (All 8 exact user-provided images prominently visible) */}
        <PrintingServicesSection
          onViewDetails={(svc) => setSelectedShowcaseService(svc)}
          onGetQuote={(svcId) => openQuoteFor(svcId)}
        />

        {/* 5. EXACT 6-COLUMN POPULAR PRODUCTS ROW */}
        <section id="products" className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-12 pb-8">
          <div data-reveal className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display font-extrabold text-lg sm:text-xl uppercase tracking-tight text-[#0A162B]">
                POPULAR PRODUCTS
              </h2>
              <span className="block w-8 h-[3px] bg-[#F5B81A] rounded-full mt-1" />
            </div>
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              className="group inline-flex items-center gap-1.5 font-display font-bold text-[11px] uppercase tracking-wide text-[#0A162B] hover:text-[#D99B06] transition-colors whitespace-nowrap"
            >
              {showFilters ? 'HIDE FILTERS' : 'VIEW ALL PRODUCTS'}
              <ArrowRight className="w-3.5 h-3.5 text-[#F5B81A] arrow-nudge" />
            </button>
          </div>

          {/* Toggleable Filter & Search Bar (hidden on initial load to keep exact screenshot purity) */}
          {(showFilters || searchOpen || searchQuery) && (
            <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F3F5F8] p-3 rounded-xl border border-[#E4E9F1] animate-modal-in">
              <div className="flex flex-wrap items-center gap-1.5">
                {CATEGORY_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                      selectedCategory === tab.id
                        ? 'bg-[#0A162B] text-white shadow-sm'
                        : 'bg-white text-slate-600 hover:text-[#0A162B] hover:-translate-y-0.5'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full sm:w-52 pl-8 pr-3 py-1.5 rounded-lg bg-white border border-[#E4E9F1] text-xs focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                />
              </div>
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="rounded-xl border border-[#E4E9F1] bg-[#F3F5F8] p-8 text-center">
              <p className="font-display font-bold text-base text-[#0A162B]">No matching products</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="btn-sheen mt-3 px-4 py-2 rounded-md bg-[#0A162B] text-white text-xs font-bold"
              >
                Show All 6 Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {filteredProducts.map((product, idx) => (
                <article
                  key={product.id}
                  data-reveal
                  style={{ '--reveal-delay': `${idx * 55}ms` } as React.CSSProperties}
                  onPointerMove={handleSpotlightMove}
                  className="anim-card group bg-white border border-[#E5E9F0] rounded-xl overflow-hidden flex flex-col justify-between shadow-[0_2px_10px_rgba(10,22,43,0.03)]"
                >
                  <div className="relative z-10">
                    <button
                      type="button"
                      onClick={() => setConfiguringProduct(product)}
                      className="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F5B81A]"
                      aria-label={`Order ${product.name}`}
                    >
                      <ProductVisual type={product.visualType} />
                    </button>

                    <div className="pt-3 px-3 space-y-0.5">
                      <h3 className="font-display font-bold text-[13.5px] text-[#0A162B] group-hover:text-[#D99B06] transition-colors leading-tight truncate">
                        {product.name}
                      </h3>
                      <p className="text-[11px] text-slate-500 leading-tight truncate">
                        {product.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 pt-2.5 pb-3 px-3 space-y-2.5">
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex items-baseline gap-1 min-w-0">
                        <span className="font-display font-extrabold text-[12.5px] text-[#0A162B] tabular-nums whitespace-nowrap">
                          {formatPKR(product.basePrice)}
                        </span>
                        <span className="text-[10px] text-slate-400 line-through tabular-nums truncate hidden xl:inline">
                          {formatPKR(product.compareAtPrice)}
                        </span>
                      </div>
                      <span className="px-1.5 py-0.5 rounded bg-[#FFD74B] text-[#0A162B] text-[9px] font-extrabold leading-none tabular-nums whitespace-nowrap shrink-0 transition-transform duration-200 group-hover:scale-105">
                        {product.discountPercent}% OFF
                      </span>
                    </div>

                    <div className="flex items-stretch rounded-md border border-[#F2C94C] overflow-hidden bg-white">
                      <button
                        type="button"
                        onClick={() => setConfiguringProduct(product)}
                        className="flex-1 py-2 px-2 text-[#0A162B] text-[10.5px] font-display font-extrabold uppercase tracking-wide hover:bg-[#0A162B] hover:text-white transition-colors whitespace-nowrap"
                      >
                        ORDER NOW
                      </button>
                      <button
                        type="button"
                        onClick={() => quickAddProduct(product)}
                        className="px-2.5 border-l border-[#F2C94C] text-[#0A162B] hover:bg-[#F5B81A] transition-all duration-200 active:scale-90 flex items-center justify-center shrink-0"
                        aria-label={`Add ${product.name} to cart`}
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* 6. EXACT DARK NAVY SPECIAL OFFER STRIP */}
        <section id="offers" className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4">
          <div
            data-reveal
            className="bg-[#0A162B] text-white rounded-xl px-5 py-6 sm:px-7 border border-[#1E3152]/80 shadow-[0_14px_34px_rgba(10,22,43,0.14)]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 items-center lg:divide-x lg:divide-white/15">
              {/* Offer Callout */}
              <div className="group flex items-start gap-3 lg:pr-4">
                <Gift className="w-10 h-10 text-[#F5B81A] shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" strokeWidth={1.6} />
                <div className="space-y-1">
                  <p className="text-[10px] font-bold tracking-wider uppercase text-slate-300">
                    SPECIAL OFFER
                  </p>
                  <p className="font-display font-extrabold text-lg leading-none text-white whitespace-nowrap">
                    UP TO 30% OFF
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-300">
                    ON SELECTED PRODUCTS
                  </p>
                  <button
                    type="button"
                    onClick={() => goToPage('offers')}
                    className="btn-sheen mt-1.5 inline-flex items-center gap-1 px-3 py-1 rounded bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-[10px] uppercase tracking-wide hover:bg-[#E0A30C] whitespace-nowrap"
                  >
                    EXPLORE OFFERS
                    <ArrowRight className="w-3 h-3 arrow-nudge" />
                  </button>
                </div>
              </div>

              <div className="group flex items-center gap-3 lg:pl-5 transition-transform duration-200 hover:-translate-y-0.5">
                <PenTool className="w-7 h-7 text-[#F5B81A] shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-12" strokeWidth={1.6} />
                <div>
                  <h3 className="font-display font-bold text-xs uppercase text-white leading-tight">
                    FREE DESIGN SUPPORT
                  </h3>
                  <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                    Let our experts design for you
                  </p>
                </div>
              </div>

              <div className="group flex items-center gap-3 lg:pl-5 transition-transform duration-200 hover:-translate-y-0.5">
                <Truck className="w-7 h-7 text-[#F5B81A] shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:translate-x-1" strokeWidth={1.6} />
                <div>
                  <h3 className="font-display font-bold text-xs uppercase text-white leading-tight">
                    FREE DELIVERY
                  </h3>
                  <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                    On orders above Rs. 5,000
                  </p>
                </div>
              </div>

              <div className="group flex items-center gap-3 lg:pl-5 transition-transform duration-200 hover:-translate-y-0.5">
                <ShieldCheck className="w-7 h-7 text-[#F5B81A] shrink-0 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.6} />
                <div>
                  <h3 className="font-display font-bold text-xs uppercase text-white leading-tight">
                    100% QUALITY
                  </h3>
                  <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                    Premium quality guaranteed
                  </p>
                </div>
              </div>

              <div className="group flex items-center gap-3 lg:pl-5 transition-transform duration-200 hover:-translate-y-0.5">
                <Clock className="w-7 h-7 text-[#F5B81A] shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12" strokeWidth={1.6} />
                <div>
                  <h3 className="font-display font-bold text-xs uppercase text-white leading-tight">
                    ON TIME DELIVERY
                  </h3>
                  <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                    We value your time
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. EXACT HOW IT WORKS + WHY CHOOSE US SIDE-BY-SIDE */}
        <section id="how-it-works" className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: How It Works */}
            <div data-reveal className="lg:col-span-7 flex flex-col justify-center py-2">
              <h2 className="font-display font-extrabold text-lg sm:text-xl uppercase tracking-tight text-[#0A162B] mb-7">
                HOW IT WORKS
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 items-start">
                {HOW_IT_WORKS_ITEMS.map((step, idx) => (
                  <div
                    key={step.num}
                    data-reveal
                    style={{ '--reveal-delay': `${idx * 80}ms` } as React.CSSProperties}
                    className="group relative flex flex-col items-center text-center cursor-default"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#0A162B] text-white font-display font-extrabold text-lg flex items-center justify-center ring-4 ring-[#F1F4F8] mb-3 tabular-nums transition-all duration-300 group-hover:bg-[#F5B81A] group-hover:text-[#0A162B] group-hover:ring-[#F5B81A]/30 group-hover:scale-110 group-hover:-translate-y-1">
                      {step.num}
                    </div>
                    {idx < HOW_IT_WORKS_ITEMS.length - 1 && (
                      <div
                        className="hidden sm:flex items-center gap-0.5 absolute top-[20px] -right-4 text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#F5B81A]"
                        aria-hidden="true"
                      >
                        <span className="w-4 border-t border-dashed border-current" />
                        <ArrowRight className="w-3 h-3 -ml-1" />
                      </div>
                    )}
                    <h3 className="font-display font-extrabold text-[11.5px] uppercase text-[#0A162B] group-hover:text-[#D99B06] transition-colors leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug max-w-[130px]">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Why Choose Us Card */}
            <div
              data-reveal
              style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
              onPointerMove={handleSpotlightMove}
              className="anim-card group lg:col-span-5 bg-[#F2F4F8] rounded-2xl border border-[#E5E9F0] px-6 py-5 flex items-center justify-between gap-4 overflow-hidden"
            >
              <div className="space-y-3 z-10 min-w-0">
                <h2 className="font-display font-extrabold text-lg uppercase tracking-tight text-[#0A162B]">
                  WHY CHOOSE US?
                </h2>
                <ul className="space-y-2 text-xs text-slate-700 font-medium">
                  {WHY_CHOOSE_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 transition-transform duration-200 hover:translate-x-1"
                    >
                      <CheckCircle2 className="w-4 h-4 fill-[#0A162B] text-white shrink-0" />
                      <span className="leading-tight">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="anim-ink-float w-36 sm:w-44 shrink-0 -mr-4 -mb-4 transition-transform duration-500 group-hover:scale-105">
                <InkSplashVisual />
              </div>
            </div>
          </div>
        </section>

        {/* 12. CONTACT & LOCATION (Phone, WhatsApp, Address & Interactive Map) */}
        <HomeContactSection onNotify={showToast} />
        </>
        )}
      </main>

      {/* 8. EXACT FRAMED DARK NAVY NEWSLETTER + FOOTER CARD */}
      <footer id="footer-contact" className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 pt-3 pb-6">
        <div className="bg-[#0A162B] text-white rounded-2xl overflow-hidden shadow-lg">
          {/* Newsletter Top Strip */}
          <div className="px-6 py-5 sm:px-8 border-b border-white/10 bg-[#101F3B]/60 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <Mail className="w-8 h-8 text-[#F5B81A] shrink-0" strokeWidth={1.6} />
              <div>
                <h2 className="font-display font-bold text-sm sm:text-base uppercase tracking-wide text-white">
                  STAY UPDATED WITH OUR LATEST OFFERS!
                </h2>
                <p className="text-xs text-slate-300">
                  Subscribe to our newsletter and never miss an offer.
                </p>
              </div>
            </div>

            <div className="w-full lg:w-auto lg:min-w-[430px]">
              <form onSubmit={handleNewsletterSubmit} className="flex rounded-md overflow-hidden" noValidate>
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
                  }}
                  placeholder="Enter your email address"
                  aria-label="Enter your email address"
                  className="flex-1 px-4 py-2.5 bg-white text-[#0A162B] text-xs placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-sheen px-6 py-2.5 bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] whitespace-nowrap shrink-0"
                >
                  SUBSCRIBE
                </button>
              </form>
              {newsletterStatus === 'error' && (
                <p className="text-[11px] text-amber-300 mt-1.5">Please enter a valid email address.</p>
              )}
              {newsletterStatus === 'success' && (
                <p className="text-[11px] text-emerald-300 mt-1.5">Subscribed! Thank you for joining.</p>
              )}
            </div>
          </div>

          {/* 5-Column Footer Body */}
          <div className="px-6 py-9 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 text-xs">
            {/* Brand Column */}
            <div className="lg:col-span-3 space-y-3.5">
              <BrandMark light />
              <p className="text-slate-300 leading-relaxed max-w-[230px]">
                Your one-stop solution for all printing needs in Faisalabad. Rated{' '}
                <strong className="text-[#F5B81A] tabular-nums">5.0 ({BUSINESS.reviewCount})</strong>{' '}
                for print quality you can trust.
              </p>
              <div className="flex items-center gap-2 pt-1">
                <a
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-7 h-7 rounded-full border border-white/25 hover:bg-[#F5B81A] hover:border-[#F5B81A] hover:text-[#0A162B] hover:-translate-y-0.5 hover:scale-110 flex items-center justify-center transition-all duration-200"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a
                  href={buildWhatsAppUrl('Hello Al Harm Printers!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-7 h-7 rounded-full border border-white/25 hover:bg-[#F5B81A] hover:border-[#F5B81A] hover:text-[#0A162B] hover:-translate-y-0.5 hover:scale-110 flex items-center justify-center transition-all duration-200"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BUSINESS.phoneHref}
                  aria-label="Phone"
                  className="w-7 h-7 rounded-full border border-white/25 hover:bg-[#F5B81A] hover:border-[#F5B81A] hover:text-[#0A162B] flex items-center justify-center transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Maps Directions"
                  className="w-7 h-7 rounded-full border border-white/25 hover:bg-[#F5B81A] hover:border-[#F5B81A] hover:text-[#0A162B] flex items-center justify-center transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-display font-bold text-[11px] uppercase tracking-wider text-[#F5B81A] mb-3">
                QUICK LINKS
              </h3>
              <ul className="space-y-1.5 text-slate-300">
                <li><button type="button" onClick={() => { setActivePage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white">Home</button></li>
                <li><button type="button" onClick={goToAbout} className="hover:text-white">About Us</button></li>
                <li><button type="button" onClick={() => scrollTo('all-printing-services')} className="hover:text-white">Printing Services</button></li>
                <li><button type="button" onClick={() => scrollTo('portfolio')} className="hover:text-white">Portfolio</button></li>
                <li><button type="button" onClick={() => scrollTo('reviews')} className="hover:text-white">Reviews</button></li>
                <li><button type="button" onClick={() => scrollTo('products')} className="hover:text-white">Products</button></li>
                <li><button type="button" onClick={() => goToPage('offers')} className="hover:text-white">Offers</button></li>
                <li><button type="button" onClick={() => setStudioOpen(true)} className="hover:text-white">Design Online</button></li>
                <li><button type="button" onClick={() => goToPage('contact')} className="hover:text-white">Contact Us</button></li>
              </ul>
            </div>

            {/* Our Services */}
            <div className="lg:col-span-2">
              <h3 className="font-display font-bold text-[11px] uppercase tracking-wider text-[#F5B81A] mb-3">
                OUR SERVICES
              </h3>
              <ul className="space-y-1.5 text-slate-300">
                {SERVICES.map((svc) => (
                  <li key={svc.id}>
                    <button
                      type="button"
                      onClick={() => openQuoteFor(svc.id)}
                      className="hover:text-white text-left"
                    >
                      {svc.title}
                    </button>
                  </li>
                ))}
                <li>
                  <button type="button" onClick={() => openQuoteFor('banners-flex')} className="hover:text-white text-left">
                    Large Format Printing
                  </button>
                </li>
              </ul>
            </div>

            {/* Customer Service */}
            <div className="lg:col-span-2">
              <h3 className="font-display font-bold text-[11px] uppercase tracking-wider text-[#F5B81A] mb-3">
                CUSTOMER SERVICE
              </h3>
              <ul className="space-y-1.5 text-slate-300">
                <li><button type="button" onClick={() => setPolicyKey('faq')} className="hover:text-white">FAQ&apos;s</button></li>
                <li><button type="button" onClick={() => setPolicyKey('shipping')} className="hover:text-white">Pickup &amp; Delivery</button></li>
                <li><button type="button" onClick={() => setPolicyKey('returns')} className="hover:text-white">Return &amp; Refund</button></li>
                <li><button type="button" onClick={() => setPolicyKey('terms')} className="hover:text-white">Terms &amp; Conditions</button></li>
                <li><button type="button" onClick={() => setPolicyKey('privacy')} className="hover:text-white">Privacy Policy</button></li>
              </ul>
            </div>

            {/* Contact Us — ALL Real Al Harm Printers Details */}
            <div className="lg:col-span-3">
              <h3 className="font-display font-bold text-[11px] uppercase tracking-wider text-[#F5B81A] mb-3">
                CONTACT US
              </h3>
              <ul className="space-y-2.5 text-slate-300">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#F5B81A] shrink-0 mt-0.5" />
                  <button
                    type="button"
                    onClick={() => openShopInfo('overview')}
                    className="text-left hover:text-white leading-snug"
                  >
                    {BUSINESS.fullAddress}
                    <span className="block text-[11px] text-slate-400 mt-0.5">{BUSINESS.plusCode}</span>
                  </button>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#F5B81A] shrink-0" />
                  <a href={BUSINESS.phoneHref} className="hover:text-white tabular-nums font-medium">
                    {BUSINESS.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Facebook className="w-4 h-4 text-[#F5B81A] shrink-0" />
                  <a
                    href={BUSINESS.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    facebook.com
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#F5B81A] shrink-0 mt-0.5" />
                  <button
                    type="button"
                    onClick={() => openShopInfo('hours')}
                    className="text-left hover:text-white leading-snug"
                  >
                    Sat–Thu: 10 AM – 10 PM · <span className="text-[#F5B81A]">Fri: Closed</span>
                    <span className="block text-[11px] text-slate-400 mt-0.5">
                      {liveStatus.label} · {liveStatus.detail}
                    </span>
                  </button>
                </li>
                <li className="flex items-center gap-2 text-[11px] text-slate-300">
                  <Store className="w-4 h-4 text-[#F5B81A] shrink-0" />
                  <span>Service options: Onsite services</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright & Payment Chips Bar */}
          <div className="px-6 py-3.5 sm:px-8 bg-[#060E1D] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
            <p>© {new Date().getFullYear()} {BUSINESS.name}. All Rights Reserved.</p>
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <span className="text-slate-300 mr-1">We Accept:</span>
              <span className="px-2.5 py-0.5 rounded bg-white text-[#0A162B] font-extrabold text-[10px]">
                CASH
              </span>
              <span className="px-2.5 py-0.5 rounded bg-white text-[#DC2626] font-extrabold text-[10px]">
                JazzCash
              </span>
              <span className="px-2.5 py-0.5 rounded bg-white text-[#059669] font-extrabold text-[10px]">
                EasyPaisa
              </span>
              <span className="px-2.5 py-0.5 rounded bg-white text-[#0284C7] font-extrabold text-[10px]">
                BANK
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* MODALS & DRAWERS */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
        onClear={() => setCart([])}
      />

      <ProductConfigModal
        product={configuringProduct}
        onClose={() => setConfiguringProduct(null)}
        onAddToCart={addToCart}
      />

      <QuoteModal
        isOpen={quoteModalOpen}
        initialServiceId={quoteInitialService}
        onClose={() => setQuoteModalOpen(false)}
      />

      <DesignStudioModal
        isOpen={studioOpen}
        onClose={() => setStudioOpen(false)}
        onAddCustomDesign={addToCart}
      />

      <PolicyModal policyKey={policyKey} onClose={() => setPolicyKey(null)} />

      <ShopInfoModal
        isOpen={shopInfoOpen}
        initialTab={shopInfoTab}
        onClose={() => setShopInfoOpen(false)}
      />

      <ServiceDetailsModal
        service={selectedShowcaseService}
        onClose={() => setSelectedShowcaseService(null)}
        onGetQuote={(svcId) => openQuoteFor(svcId)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg bg-[#0A162B] text-white text-xs font-semibold shadow-xl border border-white/10 flex items-center gap-2 animate-toast-in"
        >
          <CheckCircle2 className="w-4 h-4 text-[#F5B81A] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
