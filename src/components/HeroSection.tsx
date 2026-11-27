import { useState } from 'react';
import {
  ArrowRight,
  Globe,
  Headphones,
  Package,
  Plane,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { HERO_OWNER_IMAGE, ORIGINAL_REFERENCE_IMAGE } from '../data/demoData';

interface HeroSectionProps {
  onExploreCatalog: () => void;
  onGoToCustomImport: () => void;
}

export function HeroSection({
  onExploreCatalog,
  onGoToCustomImport,
}: HeroSectionProps) {
  const [imgSrc, setImgSrc] = useState(HERO_OWNER_IMAGE);

  return (
    <section
      id="inicio"
      className="relative bg-gradient-to-br from-[#FFFFFF] via-[#F4F7FB] to-[#EAF1F8] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 lg:pt-10 lg:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-6 lg:gap-8">
          {/* Left Column: Clean Headline & CTAs */}
          <div className="sm:col-span-5 lg:col-span-5 z-10 py-2">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#1769AA] mb-3">
              Compras nos Estados Unidos
            </p>

            <h1 className="font-display text-3xl sm:text-3xl md:text-4xl lg:text-[44px] font-extrabold text-[#14243A] leading-[1.12] tracking-tight text-balance">
              O que procura nos Estados Unidos, nós ajudamos a{' '}
              <span className="text-[#E83E83]">trazer até si.</span>
            </h1>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold text-white bg-[#14243A] hover:bg-[#1769AA] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Explorar produtos</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onGoToCustomImport}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-semibold text-[#14243A] bg-white border border-[#14243A]/15 hover:border-[#E83E83] hover:text-[#E83E83] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Package className="w-4 h-4" />
                <span>Importar por link</span>
              </button>
            </div>
          </div>

          {/* Right Column: Native 4:3 Image with Purposeful Elements Filling the Open Left Side */}
          <div className="sm:col-span-7 lg:col-span-7 flex items-center justify-end">
            <div className="relative w-full aspect-[4/3]">
              <img
                src={imgSrc}
                alt="Proprietária da MK IMPORT nos Estados Unidos segurando uma encomenda"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (imgSrc !== ORIGINAL_REFERENCE_IMAGE) {
                    setImgSrc(ORIGINAL_REFERENCE_IMAGE);
                  }
                }}
                style={{
                  maskImage:
                    'linear-gradient(to right, transparent 0%, black 8%, black 98%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 4%, black 94%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, black 8%, black 98%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 4%, black 94%, transparent 100%)',
                  maskComposite: 'intersect',
                  WebkitMaskComposite: 'source-in',
                }}
                className="w-full h-full object-contain object-right-bottom"
              />

              {/* Top-Left Visual Callout in the Open Window Area (All Screens) */}
              <div className="absolute top-3 sm:top-6 lg:top-8 left-2 sm:left-4 lg:left-6 max-w-[155px] sm:max-w-[205px] bg-white/95 backdrop-blur-md rounded-2xl border border-[#14243A]/10 shadow-md px-3 py-2 sm:px-4 sm:py-3 pointer-events-none">
                <div className="flex items-center gap-1.5 text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-[#1769AA]">
                  <Plane className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E83E83] shrink-0" />
                  <span>Directo dos EUA</span>
                </div>
                <p className="mt-0.5 sm:mt-1 font-display text-[11px] sm:text-sm font-bold text-[#14243A] leading-snug">
                  A sua guia nas importações!
                </p>
                <div className="mt-1 sm:mt-1.5 h-0.5 w-12 sm:w-14 rounded-full bg-[#E83E83]" />
              </div>

              {/* Bottom-Left Route & Cycle Card Filling the Lower-Left Space */}
              <div className="absolute bottom-3 sm:bottom-6 lg:bottom-8 left-2 sm:left-4 lg:left-6 bg-white/95 backdrop-blur-md rounded-xl border border-[#14243A]/10 shadow-md px-3 py-2 sm:px-4 sm:py-2.5 flex items-center gap-2.5 pointer-events-none">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#F4F6F9] text-[#1769AA] flex items-center justify-center shrink-0">
                  <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E83E83]" />
                </div>
                <div className="leading-tight">
                  <p className="text-[10px] sm:text-xs font-bold text-[#14243A]">
                    EUA → Seu Destino
                  </p>
                  <p className="text-[9px] sm:text-[11px] text-[#14243A]/65">
                    Ciclos de 15 em 15 dias
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-Point Summary Strip */}
        <div className="mt-4 bg-white rounded-2xl border border-[#14243A]/10 px-5 py-3.5 grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-0 lg:divide-x divide-[#14243A]/10">
          <div className="flex items-center gap-2.5 lg:px-5 first:lg:pl-1">
            <ShieldCheck className="w-4.5 h-4.5 text-[#14243A] shrink-0" />
            <span className="text-xs sm:text-sm font-semibold text-[#14243A]">
              Compra segura
            </span>
          </div>

          <div className="flex items-center gap-2.5 lg:px-5">
            <Globe className="w-4.5 h-4.5 text-[#1769AA] shrink-0" />
            <span className="text-xs sm:text-sm font-semibold text-[#14243A]">
              Origem nos EUA
            </span>
          </div>

          <div className="flex items-center gap-2.5 lg:px-5">
            <Headphones className="w-4.5 h-4.5 text-[#E83E83] shrink-0" />
            <span className="text-xs sm:text-sm font-semibold text-[#14243A]">
              Apoio MK
            </span>
          </div>

          <div className="flex items-center gap-2.5 lg:px-5">
            <Truck className="w-4.5 h-4.5 text-[#C9A66B] shrink-0" />
            <span className="text-xs sm:text-sm font-semibold text-[#14243A]">
              Envios a cada 15 dias
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
