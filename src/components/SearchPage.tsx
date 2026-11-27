import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/demoData';
import { Product } from '../types/mk';

interface SearchPageProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onCloseSearchPage: () => void;
  onOpenProductModal: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onRequestCustomFromSearch: (term: string) => void;
}

export function SearchPage({
  searchQuery,
  onSearchChange,
  onCloseSearchPage,
  onOpenProductModal,
  onAddToCart,
  onRequestCustomFromSearch,
}: SearchPageProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingProducts = normalizedQuery
    ? PRODUCTS.filter(
        (product) =>
          product.name.toLowerCase().includes(normalizedQuery) ||
          product.categoryName.toLowerCase().includes(normalizedQuery)
      )
    : [];

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product, 1);
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((prev) => (prev === product.id ? null : prev));
    }, 1600);
  };

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col min-h-dvh w-full max-w-full overflow-y-auto overflow-x-hidden">
      {/* Top Bar Fitted to Mobile & Desktop Viewports */}
      <header className="sticky top-0 z-10 w-full bg-white/95 backdrop-blur-md border-b border-[#14243A]/10">
        <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 min-h-[64px] py-2.5 flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onCloseSearchPage}
            aria-label="Voltar"
            className="inline-flex items-center justify-center gap-1.5 w-10 h-10 sm:w-auto sm:h-auto sm:px-4 sm:py-2 text-sm font-semibold text-[#14243A] bg-[#F4F6F9] hover:bg-[#14243A]/10 rounded-full transition-colors shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Voltar</span>
          </button>

          <div className="flex-1 min-w-0 flex items-center bg-[#F4F6F9] rounded-full border border-[#14243A]/15 focus-within:bg-white focus-within:border-[#1769AA] focus-within:ring-2 focus-within:ring-[#1769AA]/15 px-3 sm:px-4 py-2 transition-all">
            <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#14243A]/50 shrink-0 mr-2" />
            <input
              ref={inputRef}
              type="search"
              enterKeyHint="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Escreva o produto..."
              aria-label="Pesquisar produtos disponíveis"
              className="flex-1 min-w-0 w-full py-0.5 text-sm sm:text-base text-[#14243A] placeholder:text-[#14243A]/45 bg-transparent focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  inputRef.current?.focus();
                }}
                aria-label="Limpar pesquisa"
                className="p-1 text-[#14243A]/50 hover:text-[#14243A] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area — Perfectly Framed Inside Viewport */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 flex flex-col">
        {!normalizedQuery ? (
          <div className="flex-1 flex items-center justify-center py-12 px-4 text-center">
            <p className="text-sm sm:text-base text-[#14243A]/50 max-w-sm">
              Comece a escrever para ver os produtos disponíveis.
            </p>
          </div>
        ) : matchingProducts.length > 0 ? (
          <div className="w-full">
            <p className="text-xs font-semibold text-[#14243A]/60 mb-4 sm:mb-6 tabular-nums break-words">
              {matchingProducts.length}{' '}
              {matchingProducts.length === 1 ? 'produto disponível' : 'produtos disponíveis'} para
              &ldquo;{searchQuery}&rdquo;
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {matchingProducts.map((product) => {
                const isAdded = justAddedId === product.id;
                return (
                  <article
                    key={product.id}
                    className="min-w-0 w-full group bg-white rounded-xl overflow-hidden border border-[#14243A]/10 hover:border-[#1769AA]/45 transition-all flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenProductModal(product)}
                      className="w-full aspect-[4/3] overflow-hidden bg-[#F4F6F9] text-left cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </button>

                    <div className="p-4 flex flex-col flex-1 min-w-0">
                      <p className="text-[11px] text-[#14243A]/55 font-medium truncate">
                        {product.categoryName} · {product.origin}
                      </p>
                      <h2 className="mt-1 font-display text-base font-bold text-[#14243A] truncate">
                        {product.name}
                      </h2>
                      <p className="mt-1.5 text-xs text-[#14243A]/70 line-clamp-2 flex-1">
                        {product.shortDescription}
                      </p>

                      <div className="mt-3 pt-3 border-t border-[#14243A]/8 flex items-center justify-between gap-2 text-[11px]">
                        <span className="text-[#1769AA] font-medium truncate">
                          Disponível para solicitação
                        </span>
                        <span className="font-semibold text-[#14243A] shrink-0">
                          Consultar orçamento
                        </span>
                      </div>

                      <div className="mt-3 grid grid-cols-1 min-[380px]:grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenProductModal(product)}
                          className="w-full py-2.5 px-3 text-xs font-semibold text-[#14243A] bg-[#F4F6F9] hover:bg-[#14243A]/10 rounded-lg transition-colors cursor-pointer truncate"
                        >
                          Ver produto
                        </button>

                        <button
                          type="button"
                          onClick={() => handleQuickAdd(product)}
                          className={`w-full py-2.5 px-3 text-xs font-semibold text-white rounded-lg transition-colors inline-flex items-center justify-center gap-1 cursor-pointer truncate ${
                            isAdded ? 'bg-[#1769AA]' : 'bg-[#14243A] hover:bg-[#E83E83]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5 shrink-0" />
                              <span>Adicionado</span>
                            </>
                          ) : (
                            <span className="truncate">Solicitar orçamento</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center py-8">
            <div className="w-full max-w-md py-10 px-5 sm:px-8 bg-[#F4F6F9] rounded-2xl border border-[#14243A]/10 text-center">
              <Search className="w-7 h-7 text-[#E83E83] mx-auto mb-3" />
              <p className="text-sm sm:text-base font-medium text-[#14243A] leading-relaxed">
                Não encontrou o que procura? Envie-nos o link de uma loja dos Estados Unidos e
                solicite a sua importação.
              </p>
              <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5">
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
                    inputRef.current?.focus();
                  }}
                  className="px-4 py-2.5 text-sm font-semibold text-[#14243A] bg-white border border-[#14243A]/15 rounded-full cursor-pointer"
                >
                  Limpar pesquisa
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
