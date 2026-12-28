import React, { useState, useEffect } from 'react';
import { X, Upload, MessageCircle, ShoppingCart, Check } from 'lucide-react';
import { ProductItem, buildWhatsAppUrl, formatPKR } from '../data/storeData';
import { ProductVisual } from './PrintVisuals';

interface ProductConfigModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToCart: (item: {
    productId: string;
    name: string;
    summary: string;
    unitPrice: number;
    artworkName?: string;
  }) => void;
}

export function ProductConfigModal({ product, onClose, onAddToCart }: ProductConfigModalProps) {
  const [sizeIdx, setSizeIdx] = useState(0);
  const [paperIdx, setPaperIdx] = useState(0);
  const [finishIdx, setFinishIdx] = useState(0);
  const [qtyIdx, setQtyIdx] = useState(2);
  const [artworkName, setArtworkName] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSizeIdx(0);
      setPaperIdx(0);
      setFinishIdx(0);
      setQtyIdx(Math.min(2, product.quantities.length - 1));
      setArtworkName('');
      setAdded(false);
    }
  }, [product]);

  if (!product) return null;

  const size = product.sizes[sizeIdx] ?? product.sizes[0];
  const paper = product.papers[paperIdx] ?? product.papers[0];
  const finish = product.finishes[finishIdx] ?? product.finishes[0];
  const qtyOption = product.quantities[qtyIdx] ?? product.quantities[0];

  const calculatedPrice = Math.round(
    (product.basePrice *
      qtyOption.multiplier *
      size.priceMultiplier *
      paper.priceMultiplier *
      finish.priceMultiplier) /
      50
  ) * 50;

  const summary = `${qtyOption.qty} ${product.unitLabel} · ${size.label} · ${paper.label} · ${finish.label}`;

  const handleAdd = () => {
    onAddToCart({
      productId: product.id,
      name: product.name,
      summary,
      unitPrice: calculatedPrice,
      artworkName: artworkName || undefined,
    });
    setAdded(true);
    setTimeout(() => {
      onClose();
    }, 350);
  };

  const whatsappMessage = [
    `Hello Al Harm Printers! I would like to order:`,
    `Product: ${product.name}`,
    `Specs: ${summary}`,
    artworkName ? `Artwork File: ${artworkName}` : '',
    `Estimated Price: ${formatPKR(calculatedPrice)}`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1528]/65 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Configure ${product.name}`}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4E9F1] sticky top-0 bg-white z-10">
          <div>
            <h2 className="font-display font-bold text-xl text-[#0B1528]">{product.name}</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {product.subtitle} · Turnaround: {product.turnaround}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-[#0B1528] hover:bg-slate-100 transition-colors"
            aria-label="Close configurator"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6">
          {/* Left Visual */}
          <div className="md:col-span-5 space-y-4">
            <ProductVisual type={product.visualType} />
            <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>
            <div className="rounded-xl bg-[#F4F6F9] border border-[#E4E9F1] p-4 space-y-1">
              <p className="text-xs text-slate-500 font-medium">Estimated Package Total</p>
              <div className="flex items-baseline gap-2">
                <span className="font-display font-extrabold text-2xl text-[#0B1528] tabular-nums">
                  {formatPKR(calculatedPrice)}
                </span>
                <span className="text-xs text-slate-500 tabular-nums">
                  for {qtyOption.qty} {product.unitLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Right Options */}
          <div className="md:col-span-7 space-y-4">
            {/* Quantity */}
            <div>
              <p className="text-xs font-semibold text-[#0B1528] mb-2">Quantity</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {product.quantities.map((q, idx) => (
                  <button
                    key={q.qty}
                    type="button"
                    onClick={() => setQtyIdx(idx)}
                    className={`py-2 px-2.5 rounded-lg border text-xs font-semibold tabular-nums transition-colors ${
                      qtyIdx === idx
                        ? 'bg-[#0B1528] text-white border-[#0B1528]'
                        : 'bg-white text-slate-700 border-[#E4E9F1] hover:border-slate-300'
                    }`}
                  >
                    {q.qty} {product.unitLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div>
              <p className="text-xs font-semibold text-[#0B1528] mb-2">Size / Format</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {product.sizes.map((s, idx) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => setSizeIdx(idx)}
                    className={`py-2 px-3 rounded-lg border text-xs font-medium text-left transition-colors ${
                      sizeIdx === idx
                        ? 'bg-[#0B1528] text-white border-[#0B1528]'
                        : 'bg-white text-slate-700 border-[#E4E9F1] hover:border-slate-300'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Stock / Paper */}
            <div>
              <p className="text-xs font-semibold text-[#0B1528] mb-2">Material / Paper Stock</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {product.papers.map((p, idx) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setPaperIdx(idx)}
                    className={`py-2 px-3 rounded-lg border text-xs font-medium text-left transition-colors ${
                      paperIdx === idx
                        ? 'bg-[#0B1528] text-white border-[#0B1528]'
                        : 'bg-white text-slate-700 border-[#E4E9F1] hover:border-slate-300'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Finish */}
            <div>
              <p className="text-xs font-semibold text-[#0B1528] mb-2">Finishing Option</p>
              <div className="flex flex-wrap gap-2">
                {product.finishes.map((f, idx) => (
                  <button
                    key={f.label}
                    type="button"
                    onClick={() => setFinishIdx(idx)}
                    className={`py-2 px-3 rounded-lg border text-xs font-medium transition-colors ${
                      finishIdx === idx
                        ? 'bg-[#0B1528] text-white border-[#0B1528]'
                        : 'bg-white text-slate-700 border-[#E4E9F1] hover:border-slate-300'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Artwork File Note */}
            <div>
              <p className="text-xs font-semibold text-[#0B1528] mb-2">
                Attach Print File <span className="font-normal text-slate-500">(optional — PDF, CDR, AI, PNG)</span>
              </p>
              <label className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-dashed border-slate-300 bg-[#FAFBFD] hover:bg-slate-50 cursor-pointer transition-colors">
                <span className="flex items-center gap-2 text-xs text-slate-600 truncate">
                  <Upload className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="truncate">{artworkName || 'Choose file from your device'}</span>
                </span>
                <span className="text-xs font-semibold text-[#0B1528] shrink-0">Browse</span>
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.png,.jpg,.jpeg,.svg,.ai,.psd,.cdr"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setArtworkName(file.name);
                  }}
                />
              </label>
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 py-3 px-4 rounded-lg bg-[#F5B81A] text-[#0B1528] font-bold text-sm hover:bg-[#E0A30C] transition-colors flex items-center justify-center gap-2"
              >
                {added ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                {added ? 'Added to Cart' : `Add to Cart · ${formatPKR(calculatedPrice)}`}
              </button>
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-lg bg-[#0B1528] text-white font-semibold text-sm hover:bg-[#162747] transition-colors flex items-center justify-center gap-2 shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#F5B81A]" />
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
