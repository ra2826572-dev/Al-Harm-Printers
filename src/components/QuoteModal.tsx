import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, MessageCircle, Upload } from 'lucide-react';
import { SERVICES, ServiceId, buildWhatsAppUrl } from '../data/storeData';

interface QuoteModalProps {
  isOpen: boolean;
  initialServiceId?: ServiceId;
  onClose: () => void;
}

export function QuoteModal({ isOpen, initialServiceId, onClose }: QuoteModalProps) {
  const [serviceId, setServiceId] = useState<ServiceId>(initialServiceId ?? 'digital-printing');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState('500');
  const [notes, setNotes] = useState('');
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setServiceId(initialServiceId ?? 'digital-printing');
      setError('');
      setSubmittedRef(null);
    }
  }, [isOpen, initialServiceId]);

  if (!isOpen) return null;

  const selectedService = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name or company name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 9) {
      setError('Please enter a valid contact number.');
      return;
    }
    setError('');
    const ref = `QT-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(ref);
    try {
      const existing = JSON.parse(localStorage.getItem('ahp_quotes') || '[]');
      existing.unshift({
        ref,
        service: selectedService.title,
        name: name.trim(),
        phone: phone.trim(),
        quantity,
        notes: notes.trim(),
        fileName,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('ahp_quotes', JSON.stringify(existing.slice(0, 10)));
    } catch {
      // Ignore storage errors
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    [
      `Hello Al Harm Printers! Quote Request ${submittedRef ?? ''}`,
      `Service: ${selectedService.title}`,
      `Quantity: ${quantity}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      notes.trim() ? `Details: ${notes.trim()}` : '',
      fileName ? `Artwork: ${fileName}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1528]/65 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Request a printing quote"
    >
      <div
        className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4E9F1]">
          <div>
            <h2 className="font-display font-bold text-xl text-[#0B1528]">Request a Custom Quote</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Fast pricing from our Press Market counter in Faisalabad
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-[#0B1528] hover:bg-slate-100 transition-colors"
            aria-label="Close quote modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submittedRef ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Quote Ref {submittedRef}
                </p>
                <h3 className="font-display font-bold text-2xl text-[#0B1528]">Request Saved</h3>
                <p className="text-sm text-slate-600 max-w-sm mx-auto">
                  For the fastest reply during business hours (Sat–Thu, 10 AM–10 PM), send this
                  request straight to our WhatsApp desk.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5 pt-2 justify-center">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-5 rounded-lg bg-[#0B1528] text-white font-semibold text-sm hover:bg-[#162747] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#F5B81A]" />
                  Send via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="py-3 px-5 rounded-lg border border-[#E4E9F1] text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="quote-service" className="block text-xs font-semibold text-[#0B1528] mb-1.5">
                  Printing Service
                </label>
                <select
                  id="quote-service"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value as ServiceId)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E4E9F1] bg-white focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title} — {s.turnaround}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-slate-500 mt-1.5">{selectedService.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="quote-name" className="block text-xs font-semibold text-[#0B1528] mb-1.5">
                    Your Name / Company
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ayesha Textiles"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E4E9F1] focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                  />
                </div>
                <div>
                  <label htmlFor="quote-phone" className="block text-xs font-semibold text-[#0B1528] mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 3XX XXXXXXX"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E4E9F1] focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="quote-qty" className="block text-xs font-semibold text-[#0B1528] mb-1.5">
                    Estimated Quantity
                  </label>
                  <input
                    id="quote-qty"
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g. 500 cards or 4 banners"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E4E9F1] focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                  />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-[#0B1528] mb-1.5">
                    Artwork File <span className="font-normal text-slate-500">(optional)</span>
                  </span>
                  <label className="flex items-center gap-2 px-3.5 py-2.5 text-xs text-slate-600 rounded-lg border border-dashed border-slate-300 bg-[#FAFBFD] hover:bg-slate-50 cursor-pointer">
                    <Upload className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="truncate">{fileName || 'Attach reference file'}</span>
                    <input
                      type="file"
                      className="hidden"
                      accept=".pdf,.png,.jpg,.jpeg,.ai,.psd,.cdr"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) setFileName(f.name);
                      }}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label htmlFor="quote-notes" className="block text-xs font-semibold text-[#0B1528] mb-1.5">
                  Size, Paper Stock & Finishing Notes
                </label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us dimensions, single or double-sided, lamination, foil, or required delivery date..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E4E9F1] focus:outline-none focus:ring-2 focus:ring-[#F5B81A]"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="submit"
                  className="flex-1 py-3 px-5 rounded-lg bg-[#F5B81A] text-[#0B1528] font-bold text-sm hover:bg-[#E0A30C] transition-colors"
                >
                  Submit Quote Request
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="py-3 px-5 rounded-lg border border-[#E4E9F1] text-slate-700 font-medium text-sm hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
