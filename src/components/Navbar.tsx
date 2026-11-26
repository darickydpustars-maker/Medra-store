import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/92 backdrop-blur-md border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-editorial text-xl md:text-2xl font-semibold tracking-[0.14em] uppercase text-[#1A1A1A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A880]"
        >
          MEDRA COLLECTION
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-[0.08em] uppercase text-[#1A1A1A]/75"
        >
          <a
            href="#collection"
            className="hover:text-[#1A1A1A] transition-colors duration-200 underline-offset-8 hover:underline decoration-[#C5A880] whitespace-nowrap shrink-0"
          >
            Collection
          </a>
          <a
            href="#lookbook"
            className="hover:text-[#1A1A1A] transition-colors duration-200 underline-offset-8 hover:underline decoration-[#C5A880] whitespace-nowrap shrink-0"
          >
            Lookbook
          </a>
          <a
            href="#atelier"
            className="hover:text-[#1A1A1A] transition-colors duration-200 underline-offset-8 hover:underline decoration-[#C5A880] whitespace-nowrap shrink-0"
          >
            Atelier
          </a>
          <a
            href="#contact"
            className="hover:text-[#1A1A1A] transition-colors duration-200 underline-offset-8 hover:underline decoration-[#C5A880] whitespace-nowrap shrink-0"
          >
            Client Care
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium tracking-[0.08em] uppercase text-[#FAF9F6] bg-[#1A1A1A] hover:bg-[#2E2A25] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A880]"
            aria-label={`Open shopping bag, ${cartCount} items`}
          >
            <ShoppingBag className="w-4 h-4 text-[#C5A880]" strokeWidth={1.6} />
            <span>Bag</span>
            <span className="tabular-nums text-[#C5A880]">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#1A1A1A] hover:bg-[#1A1A1A]/5 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#1A1A1A]/10 bg-[#FAF9F6] px-6 py-4 flex flex-col gap-3 text-sm tracking-[0.08em] uppercase text-[#1A1A1A]"
        >
          <a
            href="#collection"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 border-b border-[#1A1A1A]/5"
          >
            Collection
          </a>
          <a
            href="#lookbook"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 border-b border-[#1A1A1A]/5"
          >
            Lookbook
          </a>
          <a
            href="#atelier"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 border-b border-[#1A1A1A]/5"
          >
            Atelier
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2"
          >
            Client Care
          </a>
        </nav>
      )}
    </header>
  );
}
