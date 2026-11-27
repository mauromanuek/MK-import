import { useState } from 'react';
import {
  LayoutDashboard,
  Menu,
  Plane,
  Search,
  ShoppingBag,
  Store,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/demoData';
import { CategoryId } from '../types/mk';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  mode: 'storefront' | 'search' | 'admin';
  onSwitchMode: (mode: 'storefront' | 'search' | 'admin') => void;
  cartCount: number;
  onOpenCart: () => void;
  onNavigateSection: (sectionId: string) => void;
  searchQuery: string;
  selectedCategory: CategoryId | 'all';
  onCategoryChange: (cat: CategoryId | 'all') => void;
}

const SECTION_LINKS = [
  { id: 'inicio', label: 'Início' },
  { id: 'categorias', label: 'Categorias' },
  { id: 'produtos', label: 'Produtos' },
  { id: 'importar', label: 'Importar por link' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'agendamento', label: 'Agendamento' },
  { id: 'acompanhar', label: 'Acompanhar encomenda' },
];

export function Header({
  mode,
  onSwitchMode,
  cartCount,
  onOpenCart,
  onNavigateSection,
  searchQuery,
  selectedCategory,
  onCategoryChange,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (mode !== 'storefront') {
      onSwitchMode('storefront');
      setTimeout(() => onNavigateSection(id), 80);
    } else {
      onNavigateSection(id);
    }
  };

  return (
    <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#14243A]/10">
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-3 sm:gap-5">
        <BrandLogo onClick={() => handleNavClick('inicio')} />

        {/* Top Search Trigger Bar — Clicking Opens Dedicated Blank Search Page */}
        {mode !== 'admin' ? (
          <div className="flex-1 max-w-2xl hidden md:flex items-center bg-[#F4F6F9] rounded-full border border-[#14243A]/15 hover:border-[#1769AA] transition-colors overflow-hidden">
            <label htmlFor="header-cat-select" className="sr-only">
              Categoria
            </label>
            <select
              id="header-cat-select"
              value={selectedCategory}
              onChange={(e) => {
                onCategoryChange(e.target.value as CategoryId | 'all');
                onSwitchMode('search');
              }}
              className="pl-4 pr-2 py-2.5 text-xs font-medium text-[#14243A]/80 bg-transparent border-r border-[#14243A]/10 focus:outline-none cursor-pointer max-w-[165px] truncate"
            >
              <option value="all">Todas as categorias</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => onSwitchMode('search')}
              className="flex-1 px-4 py-2 text-left text-sm text-[#14243A]/55 hover:text-[#14243A] truncate cursor-text"
            >
              {searchQuery
                ? searchQuery
                : 'Pesquisar Sérum facial, Smartphone, Bolsa feminina, Ténis...'}
            </button>

            <button
              type="button"
              onClick={() => onSwitchMode('search')}
              className="m-1 px-4 py-1.5 text-xs sm:text-sm font-semibold text-white bg-[#14243A] hover:bg-[#1769AA] rounded-full transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Pesquisar</span>
            </button>
          </div>
        ) : (
          <div className="hidden md:flex items-center text-sm font-medium text-[#14243A]/70">
            <span>Painel Administrativo Demonstrativo</span>
          </div>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {mode !== 'admin' ? (
            <>
              <button
                type="button"
                onClick={onOpenCart}
                aria-label={`Abrir carrinho (${cartCount} itens)`}
                className="relative w-10 h-10 inline-flex items-center justify-center rounded-full text-[#14243A]/80 hover:text-[#14243A] hover:bg-[#F4F6F9] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4.5 h-4.5" />
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E83E83] text-white text-[10px] font-bold leading-[18px] text-center tabular-nums">
                  {cartCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSwitchMode('admin')}
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#14243A]/75 hover:text-[#14243A] hover:bg-[#F4F6F9] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-[#1769AA]" />
                <span>Admin</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('importar')}
                className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4.5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#14243A] hover:bg-[#E83E83] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plane className="w-3.5 h-3.5" />
                <span>Importar produto</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => onSwitchMode('storefront')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#14243A] hover:bg-[#1769AA] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Store className="w-4 h-4" />
              <span>Voltar à Loja</span>
            </button>
          )}

          {mode !== 'admin' && (
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
              className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-full text-[#14243A] hover:bg-[#F4F6F9] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          )}
        </div>
      </header>

      {/* Mobile Compact Search Trigger inside Header */}
      {mode === 'storefront' && (
        <div className="md:hidden px-4 pb-3">
          <button
            type="button"
            onClick={() => onSwitchMode('search')}
            className="w-full flex items-center justify-between bg-[#F4F6F9] rounded-full border border-[#14243A]/15 px-3.5 py-2 text-left"
          >
            <span className="flex items-center gap-2 text-sm text-[#14243A]/55 truncate">
              <Search className="w-4 h-4 shrink-0" />
              <span>{searchQuery || 'Pesquisar produto dos EUA...'}</span>
            </span>
            <span className="px-3 py-1 text-xs font-semibold text-white bg-[#14243A] rounded-full shrink-0">
              Pesquisar
            </span>
          </button>
        </div>
      )}

      {/* Marketplace Section Links Strip */}
      {mode === 'storefront' && (
        <nav
          aria-label="Secções da plataforma"
          className="hidden md:block border-t border-[#14243A]/8 bg-[#F4F6F9]/75"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4 text-xs font-medium text-[#14243A]/75">
            <div className="flex items-center gap-6 overflow-x-auto">
              {SECTION_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className="hover:text-[#1769AA] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
                >
                  {link.label}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-[#14243A]/55 whitespace-nowrap shrink-0">
              Origem: Estados Unidos · Demonstração Comercial
            </span>
          </div>
        </nav>
      )}

      {/* Mobile Navigation Drawer */}
      {mode !== 'admin' && mobileOpen && (
        <div className="md:hidden border-t border-[#14243A]/10 bg-white px-4 py-4 space-y-2 shadow-lg">
          <nav className="flex flex-col space-y-1" aria-label="Navegação mobile">
            {SECTION_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#14243A] hover:bg-[#F4F6F9] rounded-lg transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#14243A]/10 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleNavClick('importar')}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#14243A] hover:bg-[#E83E83] rounded-lg transition-colors cursor-pointer"
            >
              Importar produto
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onSwitchMode('admin');
              }}
              className="w-full py-2.5 px-4 text-sm font-medium text-[#14243A] bg-[#F4F6F9] rounded-lg transition-colors cursor-pointer"
            >
              Administração Demo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
