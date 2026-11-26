import { ArrowDownRight, ImagePlus } from 'lucide-react';
import { HeroConfig } from '../types';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  hero: HeroConfig;
  isAdminMode: boolean;
  onEditHero: () => void;
}

export function HeroSection({ hero, isAdminMode, onEditHero }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative w-full min-h-[76vh] lg:min-h-[84vh] flex items-end overflow-hidden bg-[#1A1A1A]"
    >
      <SafeImage
        src={hero.image}
        alt={`${hero.headline} — Medra Collection campaign`}
        fallbackTitle="Medra Collection Campaign"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Measured contrast scrim for 4.5:1+ legibility across light/dark photography */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#141210]/85 via-[#141210]/35 to-[#141210]/20"
      />

      {isAdminMode && (
        <div className="absolute top-6 right-6 md:right-10 z-20">
          <button
            type="button"
            onClick={onEditHero}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF9F6]/95 text-[#1A1A1A] text-xs font-medium tracking-[0.06em] uppercase border border-[#1A1A1A]/15 shadow-sm hover:bg-[#FAF9F6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ImagePlus className="w-4 h-4 text-[#A6885E]" strokeWidth={1.6} />
            <span>Change Hero Banner</span>
          </button>
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 py-14 md:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C5A880] mb-4">
            {hero.eyebrow}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium text-[#FAF9F6] leading-[1.06] tracking-[-0.01em] text-balance mb-5">
            {hero.headline}
          </h1>
          <p className="text-sm sm:text-base text-[#FAF9F6]/85 leading-relaxed max-w-xl mb-8">
            {hero.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#collection"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#FAF9F6] text-[#1A1A1A] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#C5A880] hover:text-[#1A1A1A] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <span>{hero.ctaLabel}</span>
              <ArrowDownRight className="w-4 h-4" strokeWidth={1.6} />
            </a>

            <a
              href="#lookbook"
              className="text-xs font-medium tracking-[0.14em] uppercase text-[#FAF9F6]/90 hover:text-[#C5A880] underline underline-offset-8 decoration-[#FAF9F6]/40 hover:decoration-[#C5A880] transition-colors whitespace-nowrap shrink-0"
            >
              View Seasonal Lookbook
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
