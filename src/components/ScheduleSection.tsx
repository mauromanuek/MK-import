import { useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import {
  addDays,
  formatIsoDate,
  formatPtDate,
  getCycleArrivalDates,
} from '../data/demoData';
import { CycleConfig, OrderRecord } from '../types/mk';

interface ScheduleSectionProps {
  orders: OrderRecord[];
  cycleConfig: CycleConfig;
  onAssignDeliveryDate: (orderCode: string, isoDate: string) => void;
}

const WEEKDAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

export function ScheduleSection({
  orders,
  cycleConfig,
  onAssignDeliveryDate,
}: ScheduleSectionProps) {
  const confirmedOrders = useMemo(
    () =>
      orders.filter((o) =>
        [
          'Pagamento confirmado',
          'Compra realizada nos Estados Unidos',
          'Em transporte internacional',
          'Recebido no destino',
        ].includes(o.status)
      ),
    [orders]
  );

  const availableCycleDates = useMemo(
    () => getCycleArrivalDates(cycleConfig, 8),
    [cycleConfig]
  );

  const minSelectableDate = useMemo(
    () => formatIsoDate(addDays(new Date(), cycleConfig.minLeadDays)),
    [cycleConfig.minLeadDays]
  );

  const [selectedOrderCode, setSelectedOrderCode] = useState<string>(
    confirmedOrders[0]?.code ?? orders[0]?.code ?? ''
  );

  const firstCycleParts = availableCycleDates[0]?.split('-').map(Number);
  const [viewYear, setViewYear] = useState<number>(
    firstCycleParts ? firstCycleParts[0] : new Date().getFullYear()
  );
  const [viewMonth, setViewMonth] = useState<number>(
    firstCycleParts ? firstCycleParts[1] - 1 : new Date().getMonth()
  );
  const [confirmedSelection, setConfirmedSelection] = useState<{
    code: string;
    date: string;
  } | null>(null);

  const activeOrder =
    confirmedOrders.find((o) => o.code === selectedOrderCode) ?? confirmedOrders[0] ?? null;

  const monthLabel = new Intl.DateTimeFormat('pt-PT', {
    month: 'long',
    year: 'numeric',
  }).format(new Date(viewYear, viewMonth, 1));

  const calendarCells = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    // Monday = 0 ... Sunday = 6
    const startOffset = (firstDayOfMonth.getDay() + 6) % 7;

    const cells: Array<{
      iso: string | null;
      day: number | null;
      isCycleDate: boolean;
      isBeforeMin: boolean;
    }> = [];

    for (let i = 0; i < startOffset; i++) {
      cells.push({ iso: null, day: null, isCycleDate: false, isBeforeMin: true });
    }

    for (let day = 1; day <= totalDays; day++) {
      const dt = new Date(viewYear, viewMonth, day);
      const iso = formatIsoDate(dt);
      const isBeforeMin = iso < minSelectableDate;
      const isCycleDate = !isBeforeMin && availableCycleDates.includes(iso);
      cells.push({ iso, day, isCycleDate, isBeforeMin });
    }
    return cells;
  }, [viewYear, viewMonth, minSelectableDate, availableCycleDates]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDate = (isoDate: string) => {
    if (!activeOrder) return;
    onAssignDeliveryDate(activeOrder.code, isoDate);
    setConfirmedSelection({ code: activeOrder.code, date: isoDate });
  };

  return (
    <section id="agendamento" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Explanation & Confirmed Order Selector */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14243A] tracking-tight text-balance">
                Agendamento de recebimento
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#14243A]/75 leading-relaxed">
                Organize o recebimento da sua encomenda de acordo com os ciclos de transporte da MK.
              </p>
            </div>

            {/* Order Selector */}
            <div className="bg-[#F4F6F9] rounded-xl p-5 border border-[#14243A]/10 space-y-3">
              <div>
                <label
                  htmlFor="schedule-order-select"
                  className="block text-xs font-semibold text-[#14243A] mb-1.5"
                >
                  Encomenda confirmada
                </label>
                {confirmedOrders.length > 0 ? (
                  <select
                    id="schedule-order-select"
                    value={activeOrder?.code ?? ''}
                    onChange={(e) => {
                      setSelectedOrderCode(e.target.value);
                      setConfirmedSelection(null);
                    }}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#14243A]/15 rounded-lg font-medium text-[#14243A] focus:outline-none focus:border-[#1769AA]"
                  >
                    {confirmedOrders.map((order) => (
                      <option key={order.code} value={order.code}>
                        {order.code} — {order.clientName} ({order.destinationCountry})
                      </option>
                    ))}
                  </select>
                ) : (
                  <p className="text-sm text-[#14243A]/70">
                    Nenhuma encomenda confirmada disponível de momento.
                  </p>
                )}
              </div>

              {activeOrder && (
                <div className="pt-3 border-t border-[#14243A]/10 text-xs flex items-center justify-between gap-2 text-[#14243A]/75">
                  <span className="truncate">{activeOrder.productSummary}</span>
                  <span className="font-semibold text-[#14243A] tabular-nums shrink-0">
                    {formatPtDate(activeOrder.expectedDeliveryDate)}
                  </span>
                </div>
              )}
            </div>

            {/* Upcoming Cycle Dates Quick List */}
            <div>
              <h3 className="text-xs font-semibold text-[#14243A]/65 mb-2">
                Próximas datas ({cycleConfig.cycleIntervalDays} em {cycleConfig.cycleIntervalDays} dias)
              </h3>
              <div className="flex flex-wrap gap-2">
                {availableCycleDates.slice(0, 4).map((iso) => {
                  const isAssigned = activeOrder?.expectedDeliveryDate === iso;
                  return (
                    <button
                      key={iso}
                      type="button"
                      disabled={!activeOrder}
                      onClick={() => handleSelectDate(iso)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors tabular-nums cursor-pointer disabled:opacity-50 ${
                        isAssigned
                          ? 'bg-[#14243A] text-white border-[#14243A]'
                          : 'bg-white text-[#14243A] border-[#14243A]/15 hover:border-[#1769AA] hover:text-[#1769AA]'
                      }`}
                    >
                      {formatPtDate(iso)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-start gap-2 text-xs text-[#14243A]/60">
              <Info className="w-4 h-4 text-[#C9A66B] shrink-0 mt-0.5" />
              <p>
                Previsão demonstrativa com intervalo mínimo de {cycleConfig.minLeadDays} dias (não
                constitui garantia de entrega).
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Monthly Calendar */}
          <div className="lg:col-span-7">
            <div className="bg-[#F4F6F9] rounded-2xl border border-[#14243A]/10 p-5 sm:p-7">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <CalendarDays className="w-5 h-5 text-[#1769AA]" />
                  <h3 className="font-display text-lg font-bold text-[#14243A] capitalize">
                    {monthLabel}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrevMonth}
                    aria-label="Mês anterior"
                    className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-white border border-[#14243A]/10 text-[#14243A] hover:bg-[#14243A]/5 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNextMonth}
                    aria-label="Mês seguinte"
                    className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-white border border-[#14243A]/10 text-[#14243A] hover:bg-[#14243A]/5 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Weekday Headers */}
              <div className="grid grid-cols-7 gap-1.5 mb-2">
                {WEEKDAYS.map((dayName) => (
                  <div
                    key={dayName}
                    className="text-center text-[11px] font-semibold uppercase tracking-wider text-[#14243A]/55 py-1"
                  >
                    {dayName}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1.5">
                {calendarCells.map((cell, idx) => {
                  if (!cell.iso || cell.day === null) {
                    return <div key={`empty-${idx}`} className="h-11 sm:h-12" />;
                  }
                  const isAssigned = activeOrder?.expectedDeliveryDate === cell.iso;
                  const canSelect = cell.isCycleDate && Boolean(activeOrder);

                  return (
                    <button
                      key={cell.iso}
                      type="button"
                      disabled={!canSelect}
                      onClick={() => canSelect && cell.iso && handleSelectDate(cell.iso)}
                      aria-label={
                        canSelect
                          ? `Seleccionar ciclo ${formatPtDate(cell.iso)}`
                          : `Dia ${cell.day} indisponível`
                      }
                      className={`h-11 sm:h-12 rounded-lg text-sm font-medium tabular-nums flex flex-col items-center justify-center transition-all ${
                        isAssigned
                          ? 'bg-[#E83E83] text-white font-bold shadow-sm cursor-pointer'
                          : canSelect
                          ? 'bg-white text-[#14243A] border-2 border-[#1769AA] hover:bg-[#1769AA] hover:text-white font-semibold cursor-pointer'
                          : 'bg-white/50 text-[#14243A]/30 cursor-not-allowed'
                      }`}
                    >
                      <span>{cell.day}</span>
                      {canSelect && !isAssigned && (
                        <span className="text-[9px] leading-none text-[#1769AA] font-semibold mt-0.5 hidden sm:block">
                          Ciclo
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="mt-5 pt-4 border-t border-[#14243A]/10 flex flex-wrap items-center gap-5 text-xs text-[#14243A]/70">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded border-2 border-[#1769AA] bg-white inline-block" />
                  <span>Data de ciclo disponível</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded bg-[#E83E83] inline-block" />
                  <span>Data seleccionada</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded bg-white/50 border border-[#14243A]/10 inline-block" />
                  <span>Fora do ciclo / inferior a {cycleConfig.minLeadDays} dias</span>
                </div>
              </div>

              {/* Confirmation Toast inside Card */}
              {confirmedSelection && (
                <div className="mt-5 bg-white rounded-xl p-4 border border-[#1769AA]/30 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1769AA] shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-[#14243A]">
                    <p className="font-semibold">
                      Previsão registada para a encomenda{' '}
                      <span className="font-mono">{confirmedSelection.code}</span>
                    </p>
                    <p className="text-[#14243A]/70 mt-0.5">
                      Ciclo previsto seleccionado:{' '}
                      <strong className="text-[#14243A]">
                        {formatPtDate(confirmedSelection.date)}
                      </strong>
                      . Pode consultar esta actualização no acompanhamento e na administração demo.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
