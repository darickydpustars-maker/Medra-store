import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, GarmentSize } from '../types';
import { formatCurrency } from '../utils/imageStorage';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: GarmentSize, delta: number) => void;
  onRemoveItem: (productId: string, size: GarmentSize) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [orderConfirmedId, setOrderConfirmedId] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNum = `MC-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderConfirmedId(orderNum);
    onClearCart();
  };

  const handleClose = () => {
    setOrderConfirmedId(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141210]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-[#FAF9F6] h-full flex flex-col border-l border-[#1A1A1A]/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#1A1A1A]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#A6885E]" strokeWidth={1.6} />
            <h2 className="font-editorial text-2xl font-medium text-[#1A1A1A]">
              Shopping Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 flex items-center justify-center text-[#1A1A1A]/70 hover:text-[#1A1A1A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {orderConfirmedId ? (
            <div className="py-12 text-center">
              <CheckCircle2
                className="w-10 h-10 text-[#A6885E] mx-auto mb-4"
                strokeWidth={1.5}
              />
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A6885E] mb-2">
                Reservation Confirmed
              </p>
              <h3 className="font-editorial text-3xl text-[#1A1A1A] mb-3">
                Order #{orderConfirmedId}
              </h3>
              <p className="text-sm text-[#1A1A1A]/70 leading-relaxed mb-8">
                Thank you{customerName ? `, ${customerName}` : ''}. Our atelier team is preparing your garments for insured dispatch.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="px-7 py-3 bg-[#1A1A1A] text-[#FAF9F6] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#2E2A25] transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-editorial text-2xl text-[#1A1A1A] mb-2">
                Your bag is empty
              </p>
              <p className="text-sm text-[#1A1A1A]/60 mb-6">
                Explore the seasonal ready-to-wear collection to add pieces.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-2.5 bg-[#1A1A1A] text-[#FAF9F6] text-xs font-medium tracking-[0.12em] uppercase hover:bg-[#2E2A25] transition-colors cursor-pointer"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#1A1A1A]/10">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.size}`}
                  className="py-5 first:pt-0 flex gap-4"
                >
                  <div className="w-20 h-28 bg-[#F2EFE9] shrink-0 overflow-hidden">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-editorial text-lg text-[#1A1A1A] leading-snug">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.productId, item.size)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#1A1A1A]/40 hover:text-[#8B261D] transition-colors cursor-pointer p-1"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                      <p className="text-xs text-[#1A1A1A]/55 tracking-wide mt-0.5">
                        {item.category} · Size {item.size}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#1A1A1A]/15 bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.size, -1)}
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center text-[#1A1A1A]/75 hover:bg-[#1A1A1A]/5 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.size, 1)}
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center text-[#1A1A1A]/75 hover:bg-[#1A1A1A]/5 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <p className="text-sm font-medium text-[#1A1A1A] tabular-nums">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer / Checkout */}
        {items.length > 0 && !orderConfirmedId && (
          <form
            onSubmit={handleCheckout}
            className="p-6 border-t border-[#1A1A1A]/10 bg-[#F2EFE9]/55 space-y-4"
          >
            <div className="space-y-2.5">
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Full Name"
                aria-label="Full Name"
                className="w-full px-3.5 py-2.5 bg-white border border-[#1A1A1A]/15 text-sm text-[#1A1A1A] placeholder:text-[#1A1A1A]/45 focus:outline-none focus:border-[#1A1A1A]"
              />
              <input
                type="email"
                required
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="Email Address"
                aria-label="Email Address"
                className="w-full px-3.5 py-2.5 bg-white border border-[#1A1A1A]/15 text-sm text-[#1A1A1A] placeholder:text-[#1A1A1A]/45 focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#1A1A1A]/65">
                Subtotal
              </span>
              <span className="font-editorial text-2xl font-medium text-[#1A1A1A] tabular-nums">
                {formatCurrency(subtotal)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#1A1A1A] text-[#FAF9F6] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#2E2A25] transition-colors cursor-pointer"
            >
              Complete Reservation
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
