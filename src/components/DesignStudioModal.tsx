import React, { useState } from 'react';
import { X, Download, ShoppingCart, RotateCcw, Check } from 'lucide-react';
import { formatPKR } from '../data/storeData';

interface DesignStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddCustomDesign: (item: {
    productId: string;
    name: string;
    summary: string;
    unitPrice: number;
  }) => void;
}

type CardTemplate = 'navy' | 'gold' | 'minimal' | 'cmyk';

const TEMPLATES: {
  id: CardTemplate;
  label: string;
  bg: string;
  fg: string;
  muted: string;
  accent: string;
  border: string;
}[] = [
  {
    id: 'navy',
    label: 'Midnight Navy',
    bg: '#0B1528',
    fg: '#FFFFFF',
    muted: '#94A3B8',
    accent: '#F5B81A',
    border: '#1E293B',
  },
  {
    id: 'gold',
    label: 'Gold Executive',
    bg: '#F5B81A',
    fg: '#0B1528',
    muted: '#3B2F08',
    accent: '#0B1528',
    border: '#D9A10C',
  },
  {
    id: 'minimal',
    label: 'Crisp Studio',
    bg: '#FFFFFF',
    fg: '#0B1528',
    muted: '#64748B',
    accent: '#0B1528',
    border: '#CBD5E1',
  },
  {
    id: 'cmyk',
    label: 'CMYK Modern',
    bg: '#0F1B33',
    fg: '#FFFFFF',
    muted: '#CBD5E1',
    accent: '#00AEEF',
    border: '#253553',
  },
];

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function DesignStudioModal({ isOpen, onClose, onAddCustomDesign }: DesignStudioModalProps) {
  const [template, setTemplate] = useState<CardTemplate>('navy');
  const [fullName, setFullName] = useState('Tariq Mahmood');
  const [role, setRole] = useState('Managing Director');
  const [company, setCompany] = useState('Faisalabad Textiles Co.');
  const [phone, setPhone] = useState('+92 333 6509512');
  const [email, setEmail] = useState('sales@company.pk');
  const [address, setAddress] = useState('Aminpur Bazar, Clock Tower, Faisalabad');
  const [side, setSide] = useState<'front' | 'back'>('front');
  const [quantity, setQuantity] = useState<250 | 500 | 1000>(500);
  const [added, setAdded] = useState(false);

  if (!isOpen) return null;

  const tpl = TEMPLATES.find((t) => t.id === template) ?? TEMPLATES[0];
  const priceMap: Record<250 | 500 | 1000, number> = {
    250: 1050,
    500: 1350,
    1000: 2150,
  };
  const price = priceMap[quantity];

  const handleDownloadSvg = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1050" height="600" viewBox="0 0 1050 600">
  <rect width="1050" height="600" rx="18" fill="${tpl.bg}" />
  ${
    template === 'cmyk'
      ? `<rect x="0" y="576" width="262.5" height="24" fill="#00AEEF"/>
  <rect x="262.5" y="576" width="262.5" height="24" fill="#EC008C"/>
  <rect x="525" y="576" width="262.5" height="24" fill="#F5B81A"/>
  <rect x="787.5" y="576" width="262.5" height="24" fill="#FFFFFF"/>`
      : `<rect x="0" y="576" width="1050" height="24" fill="${tpl.accent}" />`
  }
  <text x="72" y="136" fill="${tpl.accent}" font-family="Arial, sans-serif" font-size="24" font-weight="700" letter-spacing="2">${escapeXml(company.toUpperCase())}</text>
  <text x="72" y="255" fill="${tpl.fg}" font-family="Arial, sans-serif" font-size="56" font-weight="700">${escapeXml(fullName)}</text>
  <text x="72" y="305" fill="${tpl.muted}" font-family="Arial, sans-serif" font-size="28">${escapeXml(role)}</text>
  <text x="72" y="425" fill="${tpl.fg}" font-family="Arial, sans-serif" font-size="26">${escapeXml(phone)}</text>
  <text x="72" y="470" fill="${tpl.muted}" font-family="Arial, sans-serif" font-size="24">${escapeXml(email)}</text>
  <text x="72" y="515" fill="${tpl.muted}" font-family="Arial, sans-serif" font-size="22">${escapeXml(address)}</text>
</svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${company.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'business-card'}-proof.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddToCart = () => {
    onAddCustomDesign({
      productId: 'custom-designed-card',
      name: 'Custom Visiting Cards (Studio)',
      summary: `${quantity} cards · ${tpl.label} · "${company}" (${fullName})`,
      unitPrice: price,
    });
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 450);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1528]/70 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Design business card online"
    >
      <div
        className="bg-white rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4E9F1] sticky top-0 bg-white z-10">
          <div>
            <h2 className="font-display font-bold text-xl text-[#0B1528]">Online Card Studio</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Customize a 3.5 × 2 in visiting card proof, download SVG, or send straight to press
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-[#0B1528] hover:bg-slate-100 transition-colors"
            aria-label="Close design studio"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6">
          {/* Live Preview */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="bg-[#EDF1F6] paper-dots rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center border border-[#E4E9F1] min-h-[300px]">
              {/* Side Toggle */}
              <div className="mb-5 inline-flex bg-white border border-[#E4E9F1] rounded-lg p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setSide('front')}
                  className={`px-3 py-1.5 rounded-md transition-colors ${
                    side === 'front' ? 'bg-[#0B1528] text-white' : 'text-slate-600 hover:text-[#0B1528]'
                  }`}
                >
                  Front Side
                </button>
                <button
                  type="button"
                  onClick={() => setSide('back')}
                  className={`px-3 py-1.5 rounded-md transition-colors ${
                    side === 'back' ? 'bg-[#0B1528] text-white' : 'text-slate-600 hover:text-[#0B1528]'
                  }`}
                >
                  Back Side
                </button>
              </div>

              {/* Card Aspect 3.5 : 2 */}
              <div
                className="relative w-full max-w-[440px] aspect-[1.75/1] rounded-xl shadow-[0_22px_38px_rgba(11,21,40,0.22)] overflow-hidden flex flex-col justify-between p-6 sm:p-7 transition-colors duration-200 border"
                style={{
                  backgroundColor: tpl.bg,
                  color: tpl.fg,
                  borderColor: tpl.border,
                }}
              >
                {side === 'front' ? (
                  <>
                    <div className="flex items-start justify-between gap-4">
                      <p
                        className="text-xs font-bold tracking-[0.14em] uppercase truncate"
                        style={{ color: tpl.accent }}
                      >
                        {company || 'Your Company'}
                      </p>
                      <span
                        className="w-7 h-7 rounded-md shrink-0 flex items-center justify-center font-display font-extrabold text-xs"
                        style={{ backgroundColor: tpl.accent, color: tpl.id === 'gold' ? '#FFFFFF' : '#0B1528' }}
                      >
                        {(company || 'A').trim().charAt(0).toUpperCase()}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-xl sm:text-2xl leading-tight truncate">
                        {fullName || 'Your Full Name'}
                      </h3>
                      <p className="text-xs sm:text-sm mt-0.5 truncate" style={{ color: tpl.muted }}>
                        {role || 'Your Title'}
                      </p>
                    </div>

                    <div className="space-y-0.5 text-[11px] sm:text-xs tabular-nums">
                      <p className="font-medium truncate">{phone || '+92 3XX XXXXXXX'}</p>
                      <p className="truncate" style={{ color: tpl.muted }}>
                        {email || 'hello@company.pk'}
                      </p>
                      <p className="truncate" style={{ color: tpl.muted }}>
                        {address || 'Faisalabad, Pakistan'}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-center gap-2">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-display font-extrabold text-xl"
                      style={{ backgroundColor: tpl.accent, color: tpl.id === 'gold' ? '#FFFFFF' : '#0B1528' }}
                    >
                      {(company || 'A').trim().charAt(0).toUpperCase()}
                    </div>
                    <p className="font-display font-bold text-lg tracking-tight">{company || 'Your Company'}</p>
                    <p className="text-xs" style={{ color: tpl.muted }}>
                      {address || 'Faisalabad, Pakistan'}
                    </p>
                  </div>
                )}

                {/* Bottom Stripe */}
                {template === 'cmyk' ? (
                  <div className="absolute inset-x-0 bottom-0 h-2 grid grid-cols-4">
                    <span className="bg-[#00AEEF]" />
                    <span className="bg-[#EC008C]" />
                    <span className="bg-[#F5B81A]" />
                    <span className="bg-white" />
                  </div>
                ) : (
                  <div
                    className="absolute inset-x-0 bottom-0 h-2"
                    style={{ backgroundColor: tpl.accent }}
                  />
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                {TEMPLATES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTemplate(t.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      template === t.id
                        ? 'border-[#0B1528] bg-[#0B1528] text-white'
                        : 'border-[#E4E9F1] bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E4E9F1] text-[#0B1528] font-semibold text-xs hover:bg-slate-50 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download SVG Proof
              </button>
              <button
                type="button"
                onClick={() => {
                  setTemplate('navy');
                  setFullName('Tariq Mahmood');
                  setRole('Managing Director');
                  setCompany('Faisalabad Textiles Co.');
                  setPhone('+92 333 6509512');
                  setEmail('sales@company.pk');
                  setAddress('Aminpur Bazar, Clock Tower, Faisalabad');
                  setSide('front');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#0B1528] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Sample
              </button>
            </div>
          </div>

          {/* Fields */}
          <div className="lg:col-span-5 space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#0B1528] mb-1" htmlFor="studio-company">
                Company / Shop Name
              </label>
              <input
                id="studio-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#E4E9F1] focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#0B1528] mb-1" htmlFor="studio-name">
                  Full Name
                </label>
                <input
                  id="studio-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-[#E4E9F1] focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1528] mb-1" htmlFor="studio-role">
                  Designation
                </label>
                <input
                  id="studio-role"
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-[#E4E9F1] focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1528] mb-1" htmlFor="studio-phone">
                Phone / WhatsApp
              </label>
              <input
                id="studio-phone"
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#E4E9F1] focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1528] mb-1" htmlFor="studio-email">
                Email or Website
              </label>
              <input
                id="studio-email"
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#E4E9F1] focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1528] mb-1" htmlFor="studio-address">
                Address Line
              </label>
              <input
                id="studio-address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#E4E9F1] focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
              />
            </div>

            <div className="pt-1">
              <p className="text-xs font-semibold text-[#0B1528] mb-1.5">Print Quantity (350gsm Matte)</p>
              <div className="grid grid-cols-3 gap-2">
                {([250, 500, 1000] as const).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQuantity(q)}
                    className={`py-2 px-2 rounded-lg border text-xs font-semibold tabular-nums transition-colors ${
                      quantity === q
                        ? 'bg-[#0B1528] text-white border-[#0B1528]'
                        : 'border-[#E4E9F1] text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {q} cards
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="w-full mt-2 py-3 px-4 rounded-lg bg-[#F5B81A] text-[#0B1528] font-bold text-sm hover:bg-[#E0A30C] transition-colors flex items-center justify-center gap-2"
            >
              {added ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
              {added ? 'Added to Cart' : `Order This Design · ${formatPKR(price)}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
