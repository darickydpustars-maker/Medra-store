import { Settings2 } from 'lucide-react';

interface FooterProps {
  isAdminMode: boolean;
  onToggleAdminMode: () => void;
  onOpenAdminPanel: () => void;
}

export function Footer({
  isAdminMode,
  onToggleAdminMode,
  onOpenAdminPanel,
}: FooterProps) {
  return (
    <footer
      id="contact"
      className="bg-[#FAF9F6] border-t border-[#1A1A1A]/10 pt-16 pb-12"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#1A1A1A]/10">
          <div className="md:col-span-5">
            <p className="font-editorial text-2xl font-semibold tracking-[0.14em] uppercase text-[#1A1A1A] mb-4">
              MEDRA COLLECTION
            </p>
            <p className="text-sm text-[#1A1A1A]/70 leading-relaxed max-w-sm">
              Independent fashion house dedicated to architectural silhouettes,
              natural mulberry silks, and enduring craftsmanship.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#1A1A1A]/55 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#1A1A1A]/80">
              <li>
                <a href="#collection" className="hover:text-[#1A1A1A] transition-colors">
                  Ready-to-Wear
                </a>
              </li>
              <li>
                <a href="#lookbook" className="hover:text-[#1A1A1A] transition-colors">
                  Seasonal Lookbook
                </a>
              </li>
              <li>
                <a href="#atelier" className="hover:text-[#1A1A1A] transition-colors">
                  The Atelier
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#1A1A1A]/55 mb-4">
              Client Services &amp; Atelier
            </h3>
            <div className="space-y-2 text-sm text-[#1A1A1A]/80">
              <p>Private Appointments · Milan &amp; New York</p>
              <p className="text-[#1A1A1A]/65">concierge@medracollection.com</p>
              <p className="text-[#1A1A1A]/65">Complimentary insured courier worldwide</p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-[#1A1A1A]/55 tracking-wide">
            &copy; {new Date().getFullYear()} Medra Collection. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {isAdminMode && (
              <button
                type="button"
                onClick={onOpenAdminPanel}
                className="text-xs font-medium tracking-[0.1em] uppercase text-[#A6885E] hover:text-[#1A1A1A] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Open Catalog Studio
              </button>
            )}

            <button
              type="button"
              onClick={onToggleAdminMode}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium tracking-[0.08em] uppercase border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isAdminMode
                  ? 'bg-[#1A1A1A] text-[#FAF9F6] border-[#1A1A1A]'
                  : 'bg-transparent text-[#1A1A1A]/65 border-[#1A1A1A]/15 hover:text-[#1A1A1A] hover:border-[#1A1A1A]/40'
              }`}
            >
              <Settings2 className="w-3.5 h-3.5 text-[#C5A880]" strokeWidth={1.6} />
              <span>{isAdminMode ? 'Exit Store Manager' : 'Store Manager'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
