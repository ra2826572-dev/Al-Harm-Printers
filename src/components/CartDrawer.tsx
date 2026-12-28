import React, { useState } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Store,
  Truck,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl, formatPKR } from '../data/storeData';

export interface CartItem {
  cartId: string;
  productId: string;
  name: string;
  summary: string;
  quantity: number;
  unitPrice: number;
  artworkName?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (cartId: string, delta: number) => void;
  onRemove: (cartId: string) => void;
  onClear: () => void;
}

interface PlacedOrder {
  orderRef: string;
  customerName: string;
  phone: string;
  method: 'pickup' | 'delivery';
  address: string;
  total: number;
  whatsappUrl: string;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'done'>('cart');
  const [method, setMethod] = useState<'pickup' | 'delivery'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const qualifiesFreeDelivery = subtotal >= BUSINESS.freeDeliveryThreshold;
  const deliveryFee = method === 'delivery' && !qualifiesFreeDelivery && subtotal > 0 ? 250 : 0;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, BUSINESS.freeDeliveryThreshold - subtotal);

  const handleClose = () => {
    setError('');
    if (step === 'done') {
      setStep('cart');
      setPlacedOrder(null);
    }
    onClose();
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 9) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (method === 'delivery' && address.trim().length < 6) {
      setError('Please enter your Faisalabad delivery address.');
      return;
    }

    setError('');
    const orderRef = `AHP-${Math.floor(1000 + Math.random() * 9000)}`;
    const lines = items.map(
      (i) =>
        `• ${i.name} (${i.summary}) x${i.quantity} — ${formatPKR(i.unitPrice * i.quantity)}${
          i.artworkName ? ` [File: ${i.artworkName}]` : ''
        }`
    );

    const waMessage = [
      `Hello Al Harm Printers!`,
      `Order Ref: ${orderRef}`,
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `Fulfillment: ${
        method === 'pickup' ? 'Onsite Pickup (3, Press Market)' : `Delivery — ${address.trim()}`
      }`,
      '',
      'Items:',
      ...lines,
      '',
      `Total: ${formatPKR(total)}`,
    ].join('\n');

    setPlacedOrder({
      orderRef,
      customerName: trimmedName,
      phone: trimmedPhone,
      method,
      address: address.trim(),
      total,
      whatsappUrl: buildWhatsAppUrl(waMessage),
    });

    onClear();
    setStep('done');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B1528]/60 backdrop-blur-[2px]"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4E9F1]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#0B1528]" />
            <h2 className="font-display font-bold text-lg text-[#0B1528]">
              {step === 'cart' && `Your Cart (${items.reduce((s, i) => s + i.quantity, 0)})`}
              {step === 'checkout' && 'Confirm Order Details'}
              {step === 'done' && 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-2 rounded-lg text-slate-500 hover:text-[#0B1528] hover:bg-slate-100 transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'done' && placedOrder ? (
            <div className="py-6 text-center space-y-5">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Reference {placedOrder.orderRef}
                </p>
                <h3 className="font-display font-bold text-2xl text-[#0B1528]">
                  Thank you, {placedOrder.customerName}
                </h3>
                <p className="text-sm text-slate-600 max-w-xs mx-auto leading-relaxed">
                  Your print order summary is ready. Send it directly to our Press Market desk on
                  WhatsApp to finalize artwork checking and production.
                </p>
              </div>

              <div className="text-left bg-[#F4F6F9] rounded-xl p-4 space-y-2 text-sm border border-[#E4E9F1]">
                <div className="flex justify-between">
                  <span className="text-slate-500">Phone</span>
                  <span className="font-medium text-[#0B1528] tabular-nums">{placedOrder.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Collection</span>
                  <span className="font-medium text-[#0B1528]">
                    {placedOrder.method === 'pickup' ? 'Onsite Pickup' : 'Local Delivery'}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E4E9F1]">
                  <span className="font-semibold text-[#0B1528]">Estimated Total</span>
                  <span className="font-display font-bold text-[#0B1528] tabular-nums">
                    {formatPKR(placedOrder.total)}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <a
                  href={placedOrder.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-lg bg-[#0B1528] text-white font-semibold text-sm hover:bg-[#162747] transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#F5B81A]" />
                  Send Order on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full py-2.5 px-4 rounded-lg border border-[#E4E9F1] text-slate-700 font-medium text-sm hover:bg-slate-50 transition-colors"
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#F4F6F9] flex items-center justify-center text-slate-400">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#0B1528]">Your cart is empty</h3>
              <p className="text-sm text-slate-500 max-w-[240px] mx-auto">
                Add visiting cards, flyers, banners, or custom stickers to start an order.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#F5B81A] text-[#0B1528] font-semibold text-sm hover:bg-[#E0A30C] transition-colors"
              >
                Explore Products
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-4">
              {/* Free Delivery Notice */}
              <div className="rounded-lg bg-[#F4F6F9] border border-[#E4E9F1] p-3 text-xs text-slate-700">
                {qualifiesFreeDelivery ? (
                  <span className="font-semibold text-emerald-700">
                    Your order qualifies for free delivery in Faisalabad.
                  </span>
                ) : (
                  <span>
                    Add <strong className="tabular-nums text-[#0B1528]">{formatPKR(remainingForFree)}</strong> more for free
                    Faisalabad delivery, or pick up free at Press Market.
                  </span>
                )}
              </div>

              <ul className="divide-y divide-[#E4E9F1]">
                {items.map((item) => (
                  <li key={item.cartId} className="py-4 flex flex-col gap-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h4 className="font-display font-bold text-[#0B1528] text-sm">{item.name}</h4>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.summary}</p>
                        {item.artworkName && (
                          <p className="text-xs text-slate-600 mt-1">Artwork: {item.artworkName}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.cartId)}
                        className="p-1.5 text-slate-400 hover:text-red-600 transition-colors shrink-0"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#E4E9F1] rounded-lg">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartId, -1)}
                          className="p-1.5 text-slate-600 hover:text-[#0B1528] hover:bg-slate-50 rounded-l-lg"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-semibold tabular-nums text-[#0B1528]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartId, 1)}
                          className="p-1.5 text-slate-600 hover:text-[#0B1528] hover:bg-slate-50 rounded-r-lg"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="font-display font-bold text-sm text-[#0B1528] tabular-nums">
                        {formatPKR(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">Collection Method</p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setMethod('pickup')}
                    className={`flex items-center gap-2 p-3 rounded-lg border text-left text-xs font-semibold transition-colors ${
                      method === 'pickup'
                        ? 'border-[#0B1528] bg-[#0B1528] text-white'
                        : 'border-[#E4E9F1] text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <Store className="w-4 h-4 shrink-0" />
                    <span>Onsite Pickup</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMethod('delivery')}
                    className={`flex items-center gap-2 p-3 rounded-lg border text-left text-xs font-semibold transition-colors ${
                      method === 'delivery'
                        ? 'border-[#0B1528] bg-[#0B1528] text-white'
                        : 'border-[#E4E9F1] text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <Truck className="w-4 h-4 shrink-0" />
                    <span>Faisalabad Delivery</span>
                  </button>
                </div>
                {method === 'pickup' && (
                  <p className="text-xs text-slate-500 mt-2">
                    Pickup counter: 3, Press Market, Aminpur Bazar, Clock Tower (Closed Fridays).
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="cust-name">
                  Full Name
                </label>
                <input
                  id="cust-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Bilal Ahmed"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E4E9F1] focus:outline-none focus:ring-2 focus:ring-[#F5B81A] focus:border-[#F5B81A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="cust-phone">
                  Phone / WhatsApp Number
                </label>
                <input
                  id="cust-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +92 300 1234567"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E4E9F1] focus:outline-none focus:ring-2 focus:ring-[#F5B81A] focus:border-[#F5B81A]"
                />
              </div>

              {method === 'delivery' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="cust-address">
                    Delivery Address (Faisalabad)
                  </label>
                  <textarea
                    id="cust-address"
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street, area, shop or office number"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E4E9F1] focus:outline-none focus:ring-2 focus:ring-[#F5B81A] focus:border-[#F5B81A]"
                  />
                </div>
              )}

              {error && (
                <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && step !== 'done' && (
          <div className="border-t border-[#E4E9F1] px-6 py-4 bg-[#FAFBFD] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium">{formatPKR(subtotal)}</span>
              </div>
              {step === 'checkout' && (
                <div className="flex justify-between text-slate-600">
                  <span>{method === 'pickup' ? 'Onsite Pickup' : 'Delivery'}</span>
                  <span className="tabular-nums font-medium">
                    {deliveryFee === 0 ? 'Free' : formatPKR(deliveryFee)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#0B1528] font-display font-bold text-base pt-1.5 border-t border-[#E4E9F1]">
                <span>Total (PKR)</span>
                <span className="tabular-nums">{formatPKR(step === 'checkout' ? total : subtotal)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 px-4 rounded-lg bg-[#F5B81A] text-[#0B1528] font-bold text-sm hover:bg-[#E0A30C] transition-colors flex items-center justify-center gap-2"
              >
                Proceed to Order
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setStep('cart');
                  }}
                  className="px-4 py-3 rounded-lg border border-[#E4E9F1] bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-3 px-4 rounded-lg bg-[#0B1528] text-white font-bold text-sm hover:bg-[#162747] transition-colors"
                >
                  Confirm Order
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
