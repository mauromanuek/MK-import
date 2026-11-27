import { BrandLogo } from './BrandLogo';
import { CATEGORIES } from '../data/demoData';
import { CategoryId } from '../types/mk';

interface FooterProps {
  onNavigateSection: (id: string) => void;
  onSelectCategory: (cat: CategoryId) => void;
  onOpenWhatsApp: () => void;
  onOpenAdmin: () => void;
}

export function Footer({
  onNavigateSection,
  onSelectCategory,
  onOpenWhatsApp,
  onOpenAdmin,
}: FooterProps) {
  return (
    <footer className="bg-[#14243A] text-white pt-14 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo inverted onClick={() => onNavigateSection('inicio')} />
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Plataforma de compras com origem nos Estados Unidos e importação personalizada para
              diferentes mercados de destino.
            </p>
            <p className="font-display text-sm font-semibold text-[#C9A66B]">
              MK IMPORT — O mundo mais perto de si.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-white/55">
              Navegação
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('inicio')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('produtos')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Produtos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('como-funciona')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Como funciona
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('agendamento')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Agendamento
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-white/55">
              Categorias
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      onNavigateSection('produtos');
                    }}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Import, Tracking & Contacts */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-white/55">
              Serviços e Contactos
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('importar')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Importação personalizada
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('acompanhar')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Acompanhar encomenda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="hover:text-[#E83E83] transition-colors cursor-pointer"
                >
                  Mensagens WhatsApp (Demo)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="hover:text-[#C9A66B] transition-colors cursor-pointer"
                >
                  Administração demonstrativa
                </button>
              </li>
              <li className="text-xs text-white/55 pt-1">
                Contactos oficiais a definir após aprovação comercial.
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>Demonstração conceptual desenvolvida pela Lusowebs.</p>
          <p>Origem comercial: Estados Unidos · Projecto demonstrativo sem transacções reais</p>
        </div>
      </div>
    </footer>
  );
}
