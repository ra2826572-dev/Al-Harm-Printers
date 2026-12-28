import React, { useState } from 'react';
import {
  X,
  Star,
  MapPin,
  Phone,
  Clock,
  Facebook,
  Navigation,
  Copy,
  Check,
  MessageCircle,
  Store,
  ExternalLink,
} from 'lucide-react';
import {
  BUSINESS,
  OPENING_HOURS,
  buildWhatsAppUrl,
  getLiveShopStatus,
} from '../data/storeData';
import { FaisalabadMiniMap } from './PrintVisuals';

interface ShopInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'overview' | 'hours';
}

export function ShopInfoModal({ isOpen, onClose, initialTab = 'overview' }: ShopInfoModalProps) {
  const [tab, setTab] = useState<'overview' | 'hours'>(initialTab);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const liveStatus = getLiveShopStatus();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071022]/70 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Al Harm Printers details and hours"
    >
      <div
        className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between px-6 py-4 border-b border-[#E4E9F1] sticky top-0 bg-white z-10 gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src="/assets/aistudio/image_e670f3e2.png"
              alt="Al Harm Printers logo"
              className="h-11 w-auto object-contain shrink-0 mix-blend-multiply"
            />
            <div className="min-w-0">
              <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#0A162B] leading-tight">
                {BUSINESS.name}
              </h2>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600 mt-0.5">
                <span className="inline-flex items-center gap-1 font-bold text-[#0A162B] tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#F5B81A] text-[#F5B81A]" />
                  {BUSINESS.rating.toFixed(1)}
                </span>
                <span className="tabular-nums">({BUSINESS.reviewCount})</span>
                <span aria-hidden="true">·</span>
                <span>{BUSINESS.tagline}</span>
                <span aria-hidden="true">·</span>
                <span className={liveStatus.isOpen ? 'text-emerald-700 font-semibold' : 'text-red-600 font-semibold'}>
                  {liveStatus.label}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-[#0A162B] hover:bg-slate-100 transition-colors shrink-0"
            aria-label="Close shop details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4">
          <div className="inline-flex p-1 bg-[#F3F5F8] rounded-lg gap-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setTab('overview')}
              className={`px-4 py-1.5 rounded-md transition-colors ${
                tab === 'overview' ? 'bg-white text-[#0A162B] shadow-sm' : 'text-slate-600 hover:text-[#0A162B]'
              }`}
            >
              Overview &amp; Map
            </button>
            <button
              type="button"
              onClick={() => setTab('hours')}
              className={`px-4 py-1.5 rounded-md transition-colors ${
                tab === 'hours' ? 'bg-white text-[#0A162B] shadow-sm' : 'text-slate-600 hover:text-[#0A162B]'
              }`}
            >
              Opening Hours
            </button>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {tab === 'overview' ? (
            <>
              <FaisalabadMiniMap />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="space-y-1.5">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#F5B81A] shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-[#0A162B] leading-snug">{BUSINESS.fullAddress}</p>
                      <p className="text-xs text-slate-500 mt-0.5 tabular-nums">{BUSINESS.plusCode}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#F5B81A] shrink-0" />
                    <a
                      href={BUSINESS.phoneHref}
                      className="font-bold text-[#0A162B] hover:text-[#C98F00] tabular-nums"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-600">
                    <Facebook className="w-4 h-4 text-[#F5B81A] shrink-0" />
                    <a
                      href={BUSINESS.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#0A162B] font-medium inline-flex items-center gap-1"
                    >
                      facebook.com
                      <ExternalLink className="w-3 h-3 text-slate-400" />
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-600">
                    <Store className="w-4 h-4 text-[#F5B81A] shrink-0" />
                    <span>Service options: Onsite services</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2 border-t border-[#E4E9F1]">
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0A162B] text-white text-xs font-bold hover:bg-[#162747] transition-colors"
                >
                  <Navigation className="w-4 h-4 text-[#F5B81A]" />
                  Directions
                </a>
                <a
                  href={buildWhatsAppUrl('Hello Al Harm Printers! I would like to inquire about printing.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F5B81A] text-[#0A162B] text-xs font-bold hover:bg-[#E0A30C] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E4E9F1] text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Address Copied' : 'Copy Address'}
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F3F5F8] border border-[#E4E9F1]">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-5 h-5 text-[#F5B81A]" />
                  <div>
                    <p className="text-sm font-bold text-[#0A162B]">{liveStatus.label}</p>
                    <p className="text-xs text-slate-500">{liveStatus.detail}</p>
                  </div>
                </div>
                <span className="text-xs text-slate-500 font-medium">PKT (UTC+5)</span>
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
                        {isToday && <span className="text-[11px] font-semibold text-amber-700">Today</span>}
                      </span>
                      <span className={`tabular-nums ${entry.isClosed ? 'text-red-600 font-semibold' : ''}`}>
                        {entry.hours}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
