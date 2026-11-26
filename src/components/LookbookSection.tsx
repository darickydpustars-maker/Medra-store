import { ArrowUpRight } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency } from '../utils/imageStorage';
import { SafeImage } from './SafeImage';

interface LookbookSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export function LookbookSection({ products, onSelectProduct }: LookbookSectionProps) {
  const lookOne = products[0];
  const lookTwo = products[4] || products[1];
  const lookThree = products[1] || products[2];

  return (
    <>
      {/* Editorial Lookbook */}
      <section id="lookbook" className="py-20 md:py-28 bg-[#F2EFE9]/60 border-b border-[#1A1A1A]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A6885E] mb-3">
                Seasonal Lookbook
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#1A1A1A] leading-tight text-balance mb-5">
                Forms Shaped by Natural Light
              </h2>
              <p className="text-sm text-[#1A1A1A]/75 leading-relaxed mb-8">
                Photographed inside travertine galleries, our seasonal study pairs fluid bias-cut charmeuse with structured double-faced wool. Select any plate to inspect fabric details and sizing.
              </p>

              <div className="border-t border-[#1A1A1A]/10 pt-6 space-y-3 text-xs text-[#1A1A1A]/65 tracking-wide">
                <p>01. Unlined hand-felled seams for fluid drape</p>
                <p>02. Undyed ivory, sand, and deep obsidian palettes</p>
                <p>03. Numbered seasonal editions tailored in Milan</p>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[lookOne, lookTwo].filter(Boolean).map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectProduct(item)}
                  className={`group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A880] ${
                    idx === 1 ? 'sm:mt-14' : ''
                  }`}
                >
                  <div className="aspect-[3/4] w-full bg-[#EAE4D8] overflow-hidden mb-4">
                    <SafeImage
                      src={item.image}
                      alt={`Look ${idx + 1}: ${item.name}`}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-[#1A1A1A]/10 pb-3">
                    <div>
                      <p className="text-[11px] tracking-[0.16em] uppercase text-[#A6885E] mb-1">
                        Look 0{idx + 1} · {item.category}
                      </p>
                      <p className="font-editorial text-xl text-[#1A1A1A] group-hover:text-[#A6885E] transition-colors">
                        {item.name}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-sm tabular-nums text-[#1A1A1A]/80">
                        {formatCurrency(item.price)}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#1A1A1A]/50 group-hover:text-[#1A1A1A] transition-colors" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Atelier / Craftsmanship Story */}
      <section id="atelier" className="py-20 md:py-28 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 bg-[#F2EFE9] min-h-[380px] overflow-hidden">
              {lookThree ? (
                <SafeImage
                  src={lookThree.image}
                  alt="Medra Collection atelier tailoring"
                  fallbackTitle="Medra Atelier"
                  className="w-full h-full object-cover object-center"
                />
              ) : null}
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center py-4 lg:pl-8">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A6885E] mb-3">
                The Medra Atelier
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#1A1A1A] leading-tight text-balance mb-6">
                Restraint, Material Honesty, and Measured Proportion
              </h2>
              <p className="text-sm sm:text-base text-[#1A1A1A]/75 leading-relaxed mb-6">
                Every Medra Collection garment begins with raw, unbleached natural fibers sourced from family-owned heritage mills. Rather than chasing seasonal excess, our patternmakers refine a focused repertoire of coats, bias dresses, and architectural leather pieces meant to live in a wardrobe for decades.
              </p>
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#1A1A1A]/10">
                <div>
                  <p className="font-editorial text-2xl sm:text-3xl text-[#1A1A1A] tabular-nums">
                    100%
                  </p>
                  <p className="text-xs text-[#1A1A1A]/60 mt-1">Natural Silk &amp; Wool</p>
                </div>
                <div>
                  <p className="font-editorial text-2xl sm:text-3xl text-[#1A1A1A] tabular-nums">
                    32h
                  </p>
                  <p className="text-xs text-[#1A1A1A]/60 mt-1">Hand Tailoring</p>
                </div>
                <div>
                  <p className="font-editorial text-2xl sm:text-3xl text-[#1A1A1A] tabular-nums">
                    Small
                  </p>
                  <p className="text-xs text-[#1A1A1A]/60 mt-1">Numbered Runs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
