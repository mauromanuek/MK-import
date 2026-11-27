import { FormEvent, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { DESTINATION_COUNTRIES } from '../data/demoData';
import { CartItem } from '../types/mk';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onSubmitCartQuote: (clientName: string, phone: string, destinationCountry: string) => string;
  onTrackOrder: (code: string) => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onSubmitCartQuote,
  onTrackOrder,
}: CartDrawerProps) {
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [destinationCountry, setDestinationCountry] = useState('Angola');
  const [error, setError] = useState('');
  const [createdCode, setCreatedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const totalUnits = items.reduce((acc, item) => acc + item.quantity, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (clientName.trim().length < 2 || phone.trim().length < 6) {
      setError('Indique o seu nome e um telefone de contacto para gerar o pedido.');
      return;
    }
    setError('');
    const code = onSubmitCartQuote(clientName.trim(), phone.trim(), destinationCountry);
    setCreatedCode(code);
    setClientName('');
    setPhone('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Lista de solicitação de orçamento"
      className="fixed inset-0 z-50 flex justify-end bg-[#14243A]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#14243A]/10 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[#14243A]">
              Carrinho de Orçamento
            </h2>
            <p className="text-xs text-[#14243A]/60 tabular-nums">
              {totalUnits} {totalUnits === 1 ? 'artigo seleccionado' : 'artigos seleccionados'} ·
              Demonstração
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setCreatedCode(null);
              onClose();
            }}
            aria-label="Fechar carrinho"
            className="p-2 rounded-lg text-[#14243A]/60 hover:text-[#14243A] hover:bg-[#F4F6F9] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {createdCode ? (
            <div className="bg-[#F4F6F9] rounded-xl p-6 border border-[#1769AA]/25 space-y-4">
              <div className="flex items-center gap-2.5 text-[#1769AA]">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <h3 className="font-display text-lg font-bold text-[#14243A]">
                  Solicitação enviada (Demo)
                </h3>
              </div>
              <p className="text-sm text-[#14243A]/75 leading-relaxed">
                O seu pedido de orçamento foi registado sem compromisso ou pagamento. Código gerado:
              </p>
              <div className="bg-white rounded-lg p-4 border border-[#14243A]/10 text-center">
                <span className="font-mono text-xl font-bold text-[#14243A] tabular-nums">
                  {createdCode}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const codeToTrack = createdCode;
                    setCreatedCode(null);
                    onClose();
                    onTrackOrder(codeToTrack);
                  }}
                  className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#1769AA] hover:bg-[#14243A] rounded-lg transition-colors cursor-pointer"
                >
                  Acompanhar este código
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCreatedCode(null);
                    onClose();
                  }}
                  className="w-full py-2.5 px-4 text-sm font-semibold text-[#14243A] bg-white border border-[#14243A]/15 rounded-lg cursor-pointer"
                >
                  Continuar a explorar
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#14243A]/25 mx-auto" />
              <h3 className="font-display text-base font-bold text-[#14243A]">
                A sua lista está vazia
              </h3>
              <p className="text-sm text-[#14243A]/65 max-w-xs mx-auto">
                Adicione produtos do catálogo dos Estados Unidos para solicitar um orçamento
                demonstrativo.
              </p>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-[#14243A]/10">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="py-4 first:pt-0 flex items-start gap-3.5">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-lg object-cover bg-[#F4F6F9] shrink-0 border border-[#14243A]/10"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-[#14243A]/55 truncate">{product.categoryName}</p>
                      <h4 className="font-display text-sm font-bold text-[#14243A] truncate">
                        {product.name}
                      </h4>
                      <p className="text-xs text-[#1769AA] mt-0.5">Consultar orçamento</p>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#14243A]/15 rounded-md">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label={`Diminuir quantidade de ${product.name}`}
                            className="w-7 h-7 inline-flex items-center justify-center hover:bg-[#F4F6F9] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label={`Aumentar quantidade de ${product.name}`}
                            className="w-7 h-7 inline-flex items-center justify-center hover:bg-[#F4F6F9] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remover ${product.name}`}
                          className="p-1.5 text-[#14243A]/45 hover:text-[#E83E83] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <form onSubmit={handleSubmit} className="pt-4 border-t border-[#14243A]/10 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#14243A]/65">
                  Dados para orçamento demonstrativo
                </h3>
                <div>
                  <label htmlFor="cart-name" className="sr-only">
                    Nome completo
                  </label>
                  <input
                    id="cart-name"
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="O seu nome completo"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6F9] border border-[#14243A]/15 rounded-lg focus:outline-none focus:border-[#1769AA]"
                  />
                </div>
                <div>
                  <label htmlFor="cart-phone" className="sr-only">
                    Telefone
                  </label>
                  <input
                    id="cart-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Número de telefone"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6F9] border border-[#14243A]/15 rounded-lg focus:outline-none focus:border-[#1769AA]"
                  />
                </div>
                <div>
                  <label htmlFor="cart-country" className="sr-only">
                    País de destino
                  </label>
                  <select
                    id="cart-country"
                    value={destinationCountry}
                    onChange={(e) => setDestinationCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6F9] border border-[#14243A]/15 rounded-lg focus:outline-none focus:border-[#1769AA]"
                  >
                    {DESTINATION_COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        Destino: {c}
                      </option>
                    ))}
                  </select>
                </div>

                {error && <p className="text-xs text-[#E83E83] font-medium">{error}</p>}

                <button
                  type="submit"
                  className="w-full py-3.5 px-4 text-sm font-semibold text-white bg-[#14243A] hover:bg-[#E83E83] rounded-lg transition-colors cursor-pointer"
                >
                  Solicitar orçamento ({totalUnits})
                </button>
                <p className="text-[11px] text-[#14243A]/55 text-center">
                  Sem pagamentos reais. Demonstração comercial Lusowebs.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
