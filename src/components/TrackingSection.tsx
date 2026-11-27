import { FormEvent, useEffect, useState } from 'react';
import { Check, PackageSearch, Search } from 'lucide-react';
import { ORDER_STATUS_STEPS, formatPtDate } from '../data/demoData';
import { OrderRecord } from '../types/mk';

interface TrackingSectionProps {
  orders: OrderRecord[];
  activeTrackingCode: string;
  onSelectTrackingCode: (code: string) => void;
}

export function TrackingSection({
  orders,
  activeTrackingCode,
  onSelectTrackingCode,
}: TrackingSectionProps) {
  const [inputCode, setInputCode] = useState(activeTrackingCode || 'MK-2026-001');
  const [searchedCode, setSearchedCode] = useState(activeTrackingCode || 'MK-2026-001');

  useEffect(() => {
    if (activeTrackingCode) {
      setInputCode(activeTrackingCode);
      setSearchedCode(activeTrackingCode);
    }
  }, [activeTrackingCode]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = inputCode.trim().toUpperCase();
    setSearchedCode(cleaned);
    onSelectTrackingCode(cleaned);
  };

  const matchedOrder = orders.find(
    (o) => o.code.toUpperCase() === searchedCode.trim().toUpperCase()
  );

  const currentStepIndex = matchedOrder
    ? ORDER_STATUS_STEPS.indexOf(matchedOrder.status)
    : -1;

  return (
    <section id="acompanhar" className="py-16 lg:py-24 bg-[#F4F6F9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#14243A] tracking-tight text-balance">
            Onde está a sua encomenda?
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#14243A]/70">
            Introduza o código para acompanhar os 7 estados da encomenda.
          </p>

          {/* Lookup Form */}
          <form
            onSubmit={handleSubmit}
            className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-white p-1.5 rounded-xl border border-[#14243A]/15 shadow-xs"
          >
            <label htmlFor="tracking-code-input" className="sr-only">
              Código de referência da encomenda
            </label>
            <div className="flex items-center flex-1 px-3">
              <Search className="w-4 h-4 text-[#14243A]/45 shrink-0 mr-2.5" />
              <input
                id="tracking-code-input"
                type="text"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder="Ex.: MK-2026-001"
                className="w-full py-2.5 text-sm font-mono uppercase text-[#14243A] placeholder:normal-case placeholder:font-sans placeholder:text-[#14243A]/45 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 text-sm font-semibold text-white bg-[#14243A] hover:bg-[#1769AA] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Consultar estado
            </button>
          </form>

          {/* Quick Demo Reference Buttons */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#14243A]/65">
            <span>Exemplos fictícios:</span>
            {orders.slice(0, 4).map((ord) => (
              <button
                key={ord.code}
                type="button"
                onClick={() => {
                  setInputCode(ord.code);
                  setSearchedCode(ord.code);
                  onSelectTrackingCode(ord.code);
                }}
                className={`px-2.5 py-1 font-mono rounded border transition-colors cursor-pointer ${
                  searchedCode.toUpperCase() === ord.code.toUpperCase()
                    ? 'bg-[#14243A] text-white border-[#14243A]'
                    : 'bg-white text-[#14243A] border-[#14243A]/15 hover:border-[#1769AA]'
                }`}
              >
                {ord.code}
              </button>
            ))}
          </div>
        </div>

        {/* Tracking Result Card */}
        <div className="mt-10 max-w-5xl mx-auto bg-white rounded-2xl border border-[#14243A]/10 p-6 sm:p-8 lg:p-10">
          {matchedOrder ? (
            <div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#14243A]/10">
                <div>
                  <div className="text-xs text-[#14243A]/55 font-medium">
                    Dados demonstrativos · Origem: Estados Unidos → {matchedOrder.destinationCountry}
                  </div>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#14243A]">
                    <span className="font-mono">{matchedOrder.code}</span> · {matchedOrder.clientName}
                  </h3>
                  <p className="mt-1 text-sm text-[#14243A]/75">{matchedOrder.productSummary}</p>
                </div>

                <div className="text-left md:text-right shrink-0">
                  <span className="text-xs text-[#14243A]/55 block">Previsão de recebimento</span>
                  <span className="text-base font-bold text-[#14243A] tabular-nums">
                    {formatPtDate(matchedOrder.expectedDeliveryDate)}
                  </span>
                </div>
              </div>

              {/* 7-Stage Progress Timeline */}
              <ol className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
                {ORDER_STATUS_STEPS.map((stepLabel, index) => {
                  const isCompleted = index < currentStepIndex;
                  const isCurrent = index === currentStepIndex;

                  return (
                    <li
                      key={stepLabel}
                      className={`relative p-4 rounded-xl border transition-colors ${
                        isCurrent
                          ? 'bg-[#14243A] text-white border-[#14243A]'
                          : isCompleted
                          ? 'bg-[#F4F6F9] text-[#14243A] border-[#1769AA]/30'
                          : 'bg-white text-[#14243A]/45 border-[#14243A]/10'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2.5">
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums ${
                            isCurrent
                              ? 'text-[#E83E83]'
                              : isCompleted
                              ? 'text-[#1769AA]'
                              : 'text-[#14243A]/40'
                          }`}
                        >
                          0{index + 1}
                        </span>
                        {isCompleted && <Check className="w-4 h-4 text-[#1769AA]" />}
                        {isCurrent && (
                          <span className="text-[11px] font-semibold text-[#C9A66B]">Actual</span>
                        )}
                      </div>
                      <p
                        className={`text-xs font-semibold leading-snug ${
                          isCurrent ? 'text-white' : ''
                        }`}
                      >
                        {stepLabel}
                      </p>
                    </li>
                  );
                })}
              </ol>

              <p className="mt-6 text-xs text-[#14243A]/55">
                Nota: Todos os códigos, nomes e estados apresentados nesta secção são exclusivamente
                demonstrativos e não representam integração com transportadoras reais.
              </p>
            </div>
          ) : (
            <div className="py-8 text-center">
              <PackageSearch className="w-8 h-8 text-[#14243A]/40 mx-auto mb-3" />
              <h3 className="font-display text-lg font-bold text-[#14243A]">
                Código não encontrado nesta demonstração
              </h3>
              <p className="mt-1.5 text-sm text-[#14243A]/65">
                Experimente o exemplo <span className="font-mono font-semibold">MK-2026-001</span>{' '}
                ou crie um novo pedido na secção de importação personalizada.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
