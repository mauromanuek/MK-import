import { useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Link2,
  Search,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/demoData';
import { Category, CategoryId, Product } from '../types/mk';

interface CatalogSectionProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: CategoryId | 'all';
  onCategoryChange: (cat: CategoryId | 'all') => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onRequestCustomFromSearch: (term: string) => void;
  onOpenProductModal: (product: Product) => void;
}

interface CategoryCarouselProps {
  category: Category;
  products: Product[];
  justAddedId: string | null;
  onOpenModal: (product: Product) => void;
  onQuickQuote: (product: Product) => void;
  onRequestCustom: (categoryName: string) => void;
}

function CategoryCarousel({
  category,
  products,
  justAddedId,
  onOpenModal,
  onQuickQuote,
  onRequestCustom,
}: CategoryCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: 'left' | 'right') => {
    if (!trackRef.current) return;
    const offset = direction === 'left' ? -340 : 340;
    trackRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F4F6F9]/65 rounded-2xl border border-[#14243A]/10 p-5 sm:p-6">
      {/* Category Carousel Header */}
      <div className="flex items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3.5 min-w-0">
          <img
            src={category.image}
            alt={category.name}
            referrerPolicy="no-referrer"
            className="w-12 h-12 rounded-xl object-cover bg-white border border-[#14243A]/10 shrink-0"
          />
          <div className="min-w-0">
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#14243A] truncate">
              {category.name}
            </h3>
            <p className="text-xs text-[#14243A]/65 truncate">
              {products.length} {products.length === 1 ? 'produto disponível' : 'produtos disponíveis'} · Origem Estados Unidos
            </p>
          </div>
        </div>

        {/* Carousel Navigation Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollTrack('left')}
            aria-label={`Anterior em ${category.name}`}
            className="w-9 h-9 rounded-full bg-white border border-[#14243A]/15 text-[#14243A] hover:border-[#1769AA] hover:text-[#1769AA] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack('right')}
            aria-label={`Seguinte em ${category.name}`}
            className="w-9 h-9 rounded-full bg-white border border-[#14243A]/15 text-[#14243A] hover:border-[#1769AA] hover:text-[#1769AA] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel Track */}
      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2 scroll-smooth"
      >
        {products.map((product) => {
          const isAdded = justAddedId === product.id;
          return (
            <article
              key={product.id}
              className="snap-start shrink-0 w-[280px] sm:w-[300px] group bg-white rounded-xl overflow-hidden border border-[#14243A]/10 hover:border-[#1769AA]/45 transition-all duration-200 flex flex-col"
            >
              <button
                type="button"
                onClick={() => onOpenModal(product)}
                className="aspect-[4/3] overflow-hidden bg-[#F4F6F9] text-left cursor-pointer"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </button>

              <div className="p-4.5 flex flex-col flex-1">
                <p className="text-[11px] text-[#14243A]/55 font-medium truncate">
                  {product.categoryName} · {product.origin}
                </p>

                <h4 className="mt-1 font-display text-base font-bold text-[#14243A]">
                  {product.name}
                </h4>

                <p className="mt-1.5 text-xs text-[#14243A]/70 line-clamp-2 flex-1">
                  {product.shortDescription}
                </p>

                <div className="mt-3.5 pt-3 border-t border-[#14243A]/8 flex items-center justify-between text-[11px]">
                  <span className="text-[#1769AA] font-medium">Disponível para solicitação</span>
                  <span className="font-semibold text-[#14243A]">Consultar orçamento</span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenModal(product)}
                    className="py-2 px-2.5 text-xs font-semibold text-[#14243A] bg-[#F4F6F9] hover:bg-[#14243A]/10 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Ver produto
                  </button>

                  <button
                    type="button"
                    onClick={() => onQuickQuote(product)}
                    className={`py-2 px-2.5 text-xs font-semibold text-white rounded-lg transition-colors whitespace-nowrap inline-flex items-center justify-center gap-1 cursor-pointer ${
                      isAdded ? 'bg-[#1769AA]' : 'bg-[#14243A] hover:bg-[#E83E83]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span>Adicionado</span>
                      </>
                    ) : (
                      <span>Solicitar orçamento</span>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}

        {/* Custom US Link Card at End of Carousel */}
        <div className="snap-start shrink-0 w-[250px] sm:w-[270px] bg-white rounded-xl border border-dashed border-[#14243A]/20 p-5 flex flex-col items-center justify-center text-center">
          <div className="w-11 h-11 rounded-full bg-[#F4F6F9] text-[#E83E83] flex items-center justify-center mb-3">
            <Link2 className="w-5 h-5" />
          </div>
          <h4 className="font-display text-sm font-bold text-[#14243A]">
            Outro artigo em {category.name}?
          </h4>
          <p className="mt-1.5 text-xs text-[#14243A]/65 leading-relaxed">
            Envie o link de uma loja nos EUA para importação personalizada.
          </p>
          <button
            type="button"
            onClick={() => onRequestCustom(category.name)}
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1769AA] hover:bg-[#14243A] rounded-full transition-colors cursor-pointer"
          >
            <span>Solicitar por link</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function CatalogSection({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onAddToCart,
  onRequestCustomFromSearch,
  onOpenProductModal,
}: CatalogSectionProps) {
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleCategories = CATEGORIES.filter(
    (cat) => selectedCategory === 'all' || cat.id === selectedCategory
  );

  const categoryBuckets = visibleCategories
    .map((cat) => {
      const items = PRODUCTS.filter((product) => {
        if (product.categoryId !== cat.id) return false;
        if (!normalizedQuery) return true;
        return (
          product.name.toLowerCase().includes(normalizedQuery) ||
          product.categoryName.toLowerCase().includes(normalizedQuery) ||
          product.shortDescription.toLowerCase().includes(normalizedQuery)
        );
      });
      return { category: cat, items };
    })
    .filter((bucket) => bucket.items.length > 0);

  const handleQuickQuote = (product: Product) => {
    onAddToCart(product, 1);
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((prev) => (prev === product.id ? null : prev));
    }, 1800);
  };

  const openModal = (product: Product) => {
    onOpenProductModal(product);
  };

  return (
    <section id="categorias" className="py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Alibaba / AliExpress Inspired Left Category Navigation */}
          <aside className="lg:col-span-3 bg-[#F4F6F9] rounded-2xl border border-[#14243A]/10 p-5 lg:sticky lg:top-32">
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#14243A]/70 mb-3">
              Categorias nos EUA
            </h2>
            <ul className="space-y-1.5">
              <li>
                <button
                  type="button"
                  onClick={() => onCategoryChange('all')}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-left text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'bg-[#14243A] text-white'
                      : 'text-[#14243A]/80 hover:bg-white'
                  }`}
                >
                  <span>Todas as categorias</span>
                  <span className="text-xs opacity-75 tabular-nums">6</span>
                </button>
              </li>
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
                return (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() => onCategoryChange(cat.id)}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-left text-sm font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#1769AA] text-white'
                          : 'text-[#14243A]/80 hover:bg-white'
                      }`}
                    >
                      <span className="truncate">{cat.name}</span>
                      <span className="inline-flex items-center gap-1 text-xs opacity-75 shrink-0 tabular-nums">
                        {count}
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 pt-4 border-t border-[#14243A]/10">
              <button
                type="button"
                onClick={() => onRequestCustomFromSearch(searchQuery)}
                className="w-full py-2.5 px-3 text-xs font-semibold text-[#E83E83] bg-white border border-[#E83E83]/30 hover:bg-[#E83E83] hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                Pedir produto por link dos EUA
              </button>
            </div>
          </aside>

          {/* Right Main Area: Category Carousels */}
          <div id="produtos" className="lg:col-span-9 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14243A] tracking-tight">
                  Produtos por Categoria
                </h2>
                {searchQuery && (
                  <p className="text-xs text-[#1769AA] mt-1">
                    Resultados para &ldquo;{searchQuery}&rdquo;{' '}
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      className="underline ml-1 cursor-pointer"
                    >
                      Limpar pesquisa
                    </button>
                  </p>
                )}
              </div>

              {selectedCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => onCategoryChange('all')}
                  className="text-xs font-semibold text-[#1769AA] hover:text-[#14243A] cursor-pointer"
                >
                  Mostrar todas as categorias
                </button>
              )}
            </div>

            {categoryBuckets.length > 0 ? (
              <div className="space-y-6">
                {categoryBuckets.map(({ category, items }) => (
                  <CategoryCarousel
                    key={category.id}
                    category={category}
                    products={items}
                    justAddedId={justAddedId}
                    onOpenModal={openModal}
                    onQuickQuote={handleQuickQuote}
                    onRequestCustom={(catName) => onRequestCustomFromSearch(catName)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-[#F4F6F9] rounded-2xl border border-[#14243A]/10 p-8 sm:p-10 text-center">
                <Search className="w-7 h-7 text-[#E83E83] mx-auto mb-3" />
                <p className="text-sm sm:text-base text-[#14243A] font-medium max-w-md mx-auto leading-relaxed">
                  Não encontrou o que procura? Envie-nos o link de uma loja dos Estados Unidos e
                  solicite a sua importação.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => onRequestCustomFromSearch(searchQuery)}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#E83E83] hover:bg-[#14243A] rounded-full transition-colors cursor-pointer"
                  >
                    Solicitar produto personalizado
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSearchChange('');
                      onCategoryChange('all');
                    }}
                    className="px-4 py-2.5 text-sm font-semibold text-[#14243A] bg-white border border-[#14243A]/15 rounded-full cursor-pointer"
                  >
                    Ver todos os produtos
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
