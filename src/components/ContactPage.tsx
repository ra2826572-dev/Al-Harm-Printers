import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Facebook,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  Star,
  Store,
} from 'lucide-react';
import {
  BUSINESS,
  OPENING_HOURS,
  POLICY_DOCS,
  SERVICES,
  ServiceId,
  buildWhatsAppUrl,
  getLiveShopStatus,
} from '../data/storeData';
import { FaisalabadMiniMap } from './PrintVisuals';
import { handleSpotlightMove } from '../utils/motion';

interface ContactPageProps {
  onCopySuccess: (msg: string) => void;
  onRequestQuote: (serviceId?: ServiceId) => void;
}

export function ContactPage({ onCopySuccess, onRequestQuote }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>('General Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const liveStatus = getLiveShopStatus();
  const faqItems = POLICY_DOCS.faq.sections;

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedPhone || !trimmedMsg) {
      setError('Please enter your name, phone/WhatsApp number, and message.');
      return;
    }

    setError('');
    const ref = `AHP-${Math.floor(10000 + Math.random() * 90000)}`;
    const record = {
      ref,
      name: trimmedName,
      phone: trimmedPhone,
      email: email.trim(),
      service,
      message: trimmedMsg,
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('ahp_inquiries') || '[]');
      localStorage.setItem('ahp_inquiries', JSON.stringify([record, ...(Array.isArray(existing) ? existing : [])]));
    } catch {
      // Ignore storage errors
    }

    setSubmittedRef(ref);
    onCopySuccess('Inquiry saved — you can also send it on WhatsApp');
  };

  const whatsappInquiryText = `Hello Al Harm Printers! (Ref: ${submittedRef ?? 'NEW'})\nName: ${name || '-'}\nPhone: ${phone || '-'}\nTopic: ${service}\nMessage: ${message || 'I would like printing details.'}`;

  return (
    <div className="bg-white">
      {/* 1. CONTACT HERO */}
      <section className="relative overflow-hidden bg-[#051025] text-white">
        <div
          className="hidden lg:block absolute inset-y-0 right-0 w-[48%] opacity-40 pointer-events-none select-none"
          aria-hidden="true"
        >
          <img
            src="/assets/images/hero_printer_ultra.jpg"
            alt=""
            className="w-full h-full object-cover object-right"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 35%, black 100%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 35%, black 100%)',
            }}
          />
        </div>
        <div
          className="hidden lg:block absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, #051025 0%, #07132B 45%, rgba(7,19,43,0.75) 68%, rgba(7,19,43,0.35) 100%)',
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 pt-14 pb-24 sm:pt-16 sm:pb-28">
          <div className="max-w-2xl space-y-5">
            <div className="hero-reveal hero-reveal-1 flex flex-wrap items-center gap-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F5B81A]">
                Contact Al Harm Printers
              </p>
              <span
                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                  liveStatus.isOpen
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                    : 'bg-red-500/20 text-red-200 border border-red-400/30'
                }`}
              >
                {liveStatus.label} · {liveStatus.detail}
              </span>
            </div>

            <h1
              className="hero-reveal hero-reveal-2 font-display font-extrabold tracking-tight leading-[1.06] text-white"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', textWrap: 'balance' }}
            >
              Visit Our Shop or Message Us Directly
            </h1>
            <p className="hero-reveal hero-reveal-3 text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
              Walk into our Press Market counter near Clock Tower, Faisalabad for paper samples and
              onsite orders, or reach us quickly by phone and WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* 2. FLOATING 4 QUICK-ACTION CARDS */}
      <section className="relative z-20 max-w-[1280px] mx-auto px-4 sm:px-6 -mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href={BUSINESS.phoneHref}
            onPointerMove={handleSpotlightMove}
            data-reveal=""
            className="anim-card group bg-white rounded-2xl border border-[#E6EAF0] shadow-[0_12px_30px_rgba(10,22,43,0.08)] p-5 flex items-start gap-3.5 hover:border-[#F5B81A]"
          >
            <span className="relative z-10 w-10 h-10 rounded-xl bg-[#FFF8E6] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:bg-[#F5B81A]/25">
              <Phone className="w-5 h-5 text-[#D99B06]" />
            </span>
            <div className="relative z-10 min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Call Now</p>
              <p className="font-display font-extrabold text-sm text-[#0A162B] mt-0.5 tabular-nums group-hover:text-[#B47D00] transition-colors">
                {BUSINESS.phoneDisplay}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Sat–Thu, 10 AM – 10 PM</p>
            </div>
          </a>

          <a
            href={buildWhatsAppUrl('Hello Al Harm Printers! I have a question about printing.')}
            target="_blank"
            rel="noopener noreferrer"
            onPointerMove={handleSpotlightMove}
            data-reveal=""
            style={{ transitionDelay: '65ms' }}
            className="anim-card group bg-white rounded-2xl border border-[#E6EAF0] shadow-[0_12px_30px_rgba(10,22,43,0.08)] p-5 flex items-start gap-3.5 hover:border-[#F5B81A]"
          >
            <span className="relative z-10 w-10 h-10 rounded-xl bg-[#FFF8E6] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:bg-[#F5B81A]/25">
              <MessageCircle className="w-5 h-5 text-[#D99B06]" />
            </span>
            <div className="relative z-10 min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">WhatsApp</p>
              <p className="font-display font-extrabold text-sm text-[#0A162B] mt-0.5 group-hover:text-[#B47D00] transition-colors">
                Quick File &amp; Quote Chat
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Fastest way to share artwork</p>
            </div>
          </a>

          <a
            href={BUSINESS.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onPointerMove={handleSpotlightMove}
            data-reveal=""
            style={{ transitionDelay: '130ms' }}
            className="anim-card group bg-white rounded-2xl border border-[#E6EAF0] shadow-[0_12px_30px_rgba(10,22,43,0.08)] p-5 flex items-start gap-3.5 hover:border-[#F5B81A]"
          >
            <span className="relative z-10 w-10 h-10 rounded-xl bg-[#FFF8E6] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:bg-[#F5B81A]/25">
              <Navigation className="w-5 h-5 text-[#D99B06]" />
            </span>
            <div className="relative z-10 min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Directions</p>
              <p className="font-display font-extrabold text-sm text-[#0A162B] mt-0.5 group-hover:text-[#B47D00] transition-colors">
                3, Press Market
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5 truncate">Plus Code: C3CH+62</p>
            </div>
          </a>

          <a
            href={BUSINESS.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            onPointerMove={handleSpotlightMove}
            data-reveal=""
            style={{ transitionDelay: '195ms' }}
            className="anim-card group bg-white rounded-2xl border border-[#E6EAF0] shadow-[0_12px_30px_rgba(10,22,43,0.08)] p-5 flex items-start gap-3.5 hover:border-[#F5B81A]"
          >
            <span className="relative z-10 w-10 h-10 rounded-xl bg-[#FFF8E6] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:bg-[#F5B81A]/25">
              <Facebook className="w-5 h-5 text-[#D99B06]" />
            </span>
            <div className="relative z-10 min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Social</p>
              <p className="font-display font-extrabold text-sm text-[#0A162B] mt-0.5 group-hover:text-[#B47D00] transition-colors">
                facebook.com
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Onsite services available</p>
            </div>
          </a>
        </div>
      </section>

      {/* 3. FORM + MAP & HOURS */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Form */}
          <div
            onPointerMove={handleSpotlightMove}
            data-reveal=""
            className="anim-card lg:col-span-6 bg-white border border-[#E5E9F0] rounded-2xl p-6 sm:p-8 shadow-[0_8px_24px_rgba(10,22,43,0.04)]"
          >
            <div className="relative z-10 mb-6">
              <h2 className="font-display font-extrabold text-2xl text-[#0A162B] tracking-tight">
                Send Us a Message
              </h2>
              <span className="block w-10 h-[3px] bg-[#F5B81A] rounded-full mt-2" />
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Share your print inquiry, urgent timeline, or bulk requirement and we will respond promptly.
              </p>
            </div>

            {submittedRef ? (
              <div className="relative z-10 rounded-xl bg-[#F3F5F8] border border-[#E4E9F1] p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-bold text-base text-[#0A162B]">
                      Message Saved ({submittedRef})
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Thank you, <strong>{name}</strong>. For the fastest response, send this inquiry
                      directly to our WhatsApp desk below.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={buildWhatsAppUrl(whatsappInquiryText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setName('');
                      setPhone('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-5 py-2.5 rounded-lg border border-[#CBD3DF] text-xs font-bold text-[#0A162B] hover:border-[#F5B81A] hover:-translate-y-0.5 transition-all duration-200"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative z-10 space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-[#0A162B] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Muhammad Ali"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#DFE5EE] text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold text-[#0A162B] mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 0000000"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#DFE5EE] text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold text-[#0A162B] mb-1.5">
                      Email (Optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#DFE5EE] text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-bold text-[#0A162B] mb-1.5">
                      Printing Topic
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#DFE5EE] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                    >
                      <option>General Inquiry</option>
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                      <option>Bulk / Offset Quote</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-[#0A162B] mb-1.5">
                    Message &amp; Print Details *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Mention product type, approximate quantity, size, and deadline..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#DFE5EE] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                  />
                </div>

                {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0A162B] text-white font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#162747] hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Send className="w-4 h-4 text-[#F5B81A]" />
                    Submit Message
                  </button>
                  <a
                    href={buildWhatsAppUrl(whatsappInquiryText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Direct WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right: Location Map, Exact Details & Full Hours */}
          <div className="lg:col-span-6 space-y-6">
            <div
              onPointerMove={handleSpotlightMove}
              data-reveal=""
              style={{ transitionDelay: '80ms' }}
              className="anim-card bg-white border border-[#E5E9F0] rounded-2xl p-5 sm:p-6 space-y-5 shadow-[0_8px_24px_rgba(10,22,43,0.04)]"
            >
              <div className="relative z-10 space-y-5">
                <FaisalabadMiniMap />

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-lg bg-[#FFF8E6] flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4 text-[#D99B06]" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-bold text-sm sm:text-[15px] text-[#0A162B] leading-snug">
                        {BUSINESS.fullAddress}
                      </p>
                      <p className="text-xs text-slate-500 mt-1 tabular-nums">
                        Plus Code: {BUSINESS.plusCode}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={BUSINESS.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-sheen inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#F5B81A] text-[#0A162B] font-display font-extrabold text-xs uppercase tracking-wide hover:bg-[#E0A30C] hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      Get Directions
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E4E9F1] text-xs font-bold text-[#0A162B] hover:border-[#F5B81A] hover:-translate-y-0.5 transition-all duration-200"
                    >
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-[#F5B81A]" />
                      )}
                      {copied ? 'Address Copied' : 'Copy Address'}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#F0F3F7] text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Store className="w-4 h-4 text-[#F5B81A]" />
                      <strong className="text-[#0A162B]">Onsite services</strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 fill-[#F5B81A] text-[#F5B81A]" />
                      <strong className="text-[#0A162B] tabular-nums">
                        {BUSINESS.rating.toFixed(1)} ({BUSINESS.reviewCount} reviews)
                      </strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              onPointerMove={handleSpotlightMove}
              data-reveal=""
              style={{ transitionDelay: '150ms' }}
              className="anim-card bg-white border border-[#E5E9F0] rounded-2xl p-6 shadow-[0_8px_24px_rgba(10,22,43,0.04)]"
            >
              <div className="relative z-10 flex items-start justify-between gap-3 mb-4">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#0A162B]">Opening Hours</h3>
                  <p className="text-xs text-slate-500">Pakistan Standard Time (PKT)</p>
                </div>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                    liveStatus.isOpen ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'
                  }`}
                >
                  {liveStatus.label}
                </span>
              </div>

              <ul className="relative z-10 divide-y divide-[#F0F3F7] text-sm">
                {OPENING_HOURS.map((entry) => {
                  const isToday = entry.dayIndex === liveStatus.currentDayIndex;
                  return (
                    <li
                      key={entry.day}
                      className={`flex items-center justify-between py-2 ${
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
          </div>
        </div>
      </section>

      {/* 4. QUICK FAQ ACCORDION */}
      <section className="bg-[#FAFBFD] border-t border-[#E6EAF0] py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8" data-reveal="">
            <div>
              <h2 className="font-display font-extrabold text-2xl text-[#0A162B] tracking-tight">
                Frequently Asked Questions
              </h2>
              <span className="block w-10 h-[3px] bg-[#F5B81A] rounded-full mt-2" />
            </div>
            <button
              type="button"
              onClick={() => onRequestQuote('digital-printing')}
              className="btn-sheen self-start sm:self-auto px-5 py-2.5 rounded-lg bg-[#0A162B] text-white text-xs font-bold hover:bg-[#162747] hover:-translate-y-0.5 transition-all duration-200"
            >
              Open Full Quote Form
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqItems.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.heading}
                  data-reveal=""
                  style={{ transitionDelay: `${(idx % 4) * 55}ms` }}
                  className="bg-white border border-[#E5E9F0] rounded-xl overflow-hidden transition-colors duration-200 hover:border-[#F5B81A]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx((prev) => (prev === idx ? null : idx))}
                    className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
                  >
                    <span className="font-display font-bold text-sm text-[#0A162B]">
                      {faq.heading}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#F5B81A] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-[#F0F3F7] pt-3">
                      {faq.body}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
