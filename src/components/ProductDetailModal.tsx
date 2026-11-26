import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { GarmentSize, Product } from '../types';
import { formatCurrency } from '../utils/imageStorage';
import { SafeImage } from './SafeImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: GarmentSize) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('M');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || 'M');
      setAddedFeedback(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141210]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FAF9F6] border border-[#1A1A1A]/15 shadow-2xl overflow-hidden max-h-[92vh] grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-[#FAF9F6]/90 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#FAF9F6] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.6} />
        </button>

        {/* Left: Product Image */}
        <div className="md:col-span-6 bg-[#F2EFE9] aspect-[3/4] md:aspect-auto md:h-full max-h-[54vh] md:max-h-[85vh] overflow-hidden">
          <SafeImage
            src={product.image}
            alt={product.name}
            fallbackTitle={product.name}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="md:col-span-6 p-6 sm:p-10 flex flex-col justify-between overflow-y-auto">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A6885E] mb-2">
              {product.category}
            </p>
            <h2
              id="pdp-title"
              className="font-editorial text-3xl sm:text-4xl font-medium text-[#1A1A1A] leading-tight mb-3"
            >
              {product.name}
            </h2>
            <p className="text-xl font-medium text-[#1A1A1A] tabular-nums mb-6 pb-6 border-b border-[#1A1A1A]/10">
              {formatCurrency(product.price)}
            </p>

            <p className="text-sm text-[#1A1A1A]/75 leading-relaxed mb-8">
              {product.description ||
                'Crafted in limited quantities in our atelier with natural luxury fibers.'}
            </p>

            {/* Size Selector */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#1A1A1A]">
                  Select Size
                </span>
                <span className="text-xs text-[#1A1A1A]/55">
                  Selected: <strong className="font-medium text-[#1A1A1A]">{selectedSize}</strong>
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[48px] h-11 px-4 text-xs font-medium tracking-[0.1em] uppercase border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1A1A1A] text-[#FAF9F6] border-[#1A1A1A]'
                          : 'bg-white text-[#1A1A1A] border-[#1A1A1A]/20 hover:border-[#1A1A1A]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#1A1A1A]/10">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full py-4 px-6 bg-[#1A1A1A] text-[#FAF9F6] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#2E2A25] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4 text-[#C5A880]" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <span>Add to Shopping Bag — {formatCurrency(product.price)}</span>
              )}
            </button>
            <p className="text-[11px] text-center text-[#1A1A1A]/55 tracking-wide">
              Complimentary express courier &amp; 14-day atelier returns
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
