import { useState } from 'react';
import { CalendarClock, CheckCircle2, Eye, Plane, ShoppingBag, SlidersHorizontal, ArrowLeft, Search, RotateCcw } from 'lucide-react';
import {
  ORDER_STATUS_STEPS,
  formatPtDate,
  getCycleArrivalDates,
} from '../data/demoData';
import { CycleConfig, OrderRecord, OrderStatus } from '../types/mk';

interface AdminDashboardProps {
  orders: OrderRecord[];
  cycleConfig: CycleConfig;
  onUpdateOrderStatus: (code: string, status: OrderStatus) => void;
  onUpdateOrderDeliveryDate: (code: string, isoDate: string | null) => void;
  onUpdateCycleConfig: (config: CycleConfig) => void;
  onBackToStorefront: () => void;
  onInspectOrderInTracking: (code: string) => void;
  onResetDemo: () => void;
}

export function AdminDashboard({
  orders,
  cycleConfig,
  onUpdateOrderStatus,
  onUpdateOrderDeliveryDate,
  onUpdateCycleConfig,
  onBackToStorefront,
  onInspectOrderInTracking,
  onResetDemo,
}: AdminDashboardProps) {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrderCode, setSelectedOrderCode] = useState<string | null>(
    orders[0]?.code ?? null
  );

  const totalPedidos = orders.length;
  const pedidosPendentes = orders.filter((o) => o.status === 'Pedido recebido').length;
  const orcamentos = orders.filter((o) => o.status === 'Orçamento preparado').length;
  const comprasConfirmadas = orders.filter((o) =>
    ['Pagamento confirmado', 'Compra realizada nos Estados Unidos'].includes(o.status)
  ).length;
  const emTransporte = orders.filter(
    (o) => o.status === 'Em transporte internacional'
  ).length;
  const agendamentos = orders.filter((o) => Boolean(o.expectedDeliveryDate)).length;

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      order.code.toLowerCase().includes(q) ||
      order.clientName.toLowerCase().includes(q) ||
      order.productSummary.toLowerCase().includes(q) ||
      order.destinationCountry.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const selectedOrder =
    orders.find((o) => o.code === selectedOrderCode) ?? filteredOrders[0] ?? null;

  const previewCycleDates = getCycleArrivalDates(cycleConfig, 5);

  const kpis = [
    { label: 'Total de pedidos', value: totalPedidos, icon: ShoppingBag },
    { label: 'Pedidos pendentes', value: pedidosPendentes, icon: SlidersHorizontal },
    { label: 'Orçamentos', value: orcamentos, icon: Eye },
    { label: 'Compras confirmadas', value: comprasConfirmadas, icon: CheckCircle2 },
    { label: 'Em transporte', value: emTransporte, icon: Plane },
    { label: 'Agendamentos', value: agendamentos, icon: CalendarClock },
  ];

  return (
    <main className="min-h-[calc(100vh-100px)] bg-[#F4F6F9] py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Admin Header & Disclaimer */}
        <div className="bg-white rounded-2xl border border-[#14243A]/10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#E83E83] mb-1.5">
              Interface Administrativa Demonstrativa · Dados Fictícios
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14243A] tracking-tight">
              Gestão de Pedidos e Ciclos — MK IMPORT
            </h1>
            <p className="mt-2 text-sm text-[#14243A]/70 max-w-2xl">
              Área de demonstração concebida para apresentar à proprietária como poderá acompanhar
              solicitações, actualizar estados e ajustar os ciclos quinzenais de envio. Não
              representa um sistema de produção.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onResetDemo}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#14243A]/75 bg-white border border-[#14243A]/15 hover:border-[#E83E83] hover:text-[#E83E83] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Repor dados</span>
            </button>
            <button
              type="button"
              onClick={onBackToStorefront}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#14243A] bg-[#F4F6F9] hover:bg-[#14243A] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar à experiência do cliente</span>
            </button>
          </div>
        </div>

        {/* 6 KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {kpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className="bg-white rounded-xl border border-[#14243A]/10 p-5 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between text-[#14243A]/55">
                  <span className="text-xs font-medium leading-snug">{kpi.label}</span>
                  <Icon className="w-4 h-4 text-[#1769AA] shrink-0" />
                </div>
                <p className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[#14243A] tabular-nums">
                  {kpi.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Main Workspace Split: Orders Table + Selected Order / Cycle Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Orders Table */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#14243A]/10 overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-[#14243A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="font-display text-lg font-bold text-[#14243A]">
                Pedidos Demonstrativos ({filteredOrders.length})
              </h2>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#14243A]/45 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Filtrar código ou cliente..."
                    className="pl-9 pr-3 py-2 text-xs sm:text-sm bg-[#F4F6F9] border border-[#14243A]/10 rounded-lg focus:outline-none focus:border-[#1769AA]"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  aria-label="Filtrar por estado"
                  className="px-3 py-2 text-xs sm:text-sm bg-[#F4F6F9] border border-[#14243A]/10 rounded-lg focus:outline-none focus:border-[#1769AA]"
                >
                  <option value="all">Todos os estados</option>
                  {ORDER_STATUS_STEPS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#14243A]/10 bg-[#F4F6F9]/70 text-[11px] font-semibold uppercase tracking-wider text-[#14243A]/60">
                    <th className="py-3.5 px-4">Código</th>
                    <th className="py-3.5 px-4">Cliente</th>
                    <th className="py-3.5 px-4">Produto</th>
                    <th className="py-3.5 px-4">Destino</th>
                    <th className="py-3.5 px-4">Estado</th>
                    <th className="py-3.5 px-4">Previsão</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#14243A]/10 text-xs sm:text-sm">
                  {filteredOrders.map((order) => {
                    const isSelected = selectedOrder?.code === order.code;
                    return (
                      <tr
                        key={order.code}
                        onClick={() => setSelectedOrderCode(order.code)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-[#1769AA]/6' : 'hover:bg-[#F4F6F9]/80'
                        }`}
                      >
                        <td className="py-3.5 px-4 font-mono font-semibold text-[#14243A] whitespace-nowrap tabular-nums">
                          {order.code}
                        </td>
                        <td className="py-3.5 px-4 font-medium text-[#14243A] whitespace-nowrap">
                          {order.clientName}
                        </td>
                        <td className="py-3.5 px-4 text-[#14243A]/75 max-w-[200px] truncate">
                          {order.productSummary}
                        </td>
                        <td className="py-3.5 px-4 text-[#14243A]/75 whitespace-nowrap">
                          {order.destinationCountry}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap font-medium text-[#1769AA]">
                          {order.status}
                        </td>
                        <td className="py-3.5 px-4 text-[#14243A]/75 whitespace-nowrap tabular-nums">
                          {formatPtDate(order.expectedDeliveryDate)}
                        </td>
                      </tr>
                    );
                  })}
                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-sm text-[#14243A]/60">
                        Nenhum pedido corresponde aos filtros seleccionados.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Panel: Order Editor + Cycle Settings */}
          <div className="lg:col-span-4 space-y-6">
            {/* Selected Order Inspector */}
            {selectedOrder && (
              <div className="bg-white rounded-2xl border border-[#14243A]/10 p-6 space-y-4">
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#14243A]/10">
                  <div>
                    <span className="text-xs text-[#14243A]/55 block">
                      Pedido seleccionado · {selectedOrder.sourceType}
                    </span>
                    <h3 className="font-mono text-lg font-bold text-[#14243A] tabular-nums">
                      {selectedOrder.code}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onInspectOrderInTracking(selectedOrder.code)}
                    className="text-xs font-semibold text-[#1769AA] hover:text-[#14243A] cursor-pointer"
                  >
                    Ver no acompanhamento
                  </button>
                </div>

                <div className="text-xs space-y-1.5 text-[#14243A]/75">
                  <p>
                    <strong className="text-[#14243A]">Cliente:</strong> {selectedOrder.clientName}
                  </p>
                  <p>
                    <strong className="text-[#14243A]">Produto:</strong>{' '}
                    {selectedOrder.productSummary} ({selectedOrder.quantity} un.)
                  </p>
                  <p>
                    <strong className="text-[#14243A]">Destino:</strong>{' '}
                    {selectedOrder.destinationCountry}
                  </p>
                  {selectedOrder.productUrl && (
                    <p className="truncate">
                      <strong className="text-[#14243A]">Link EUA:</strong>{' '}
                      {selectedOrder.productUrl}
                    </p>
                  )}
                </div>

                <div className="pt-2 space-y-3">
                  <div>
                    <label
                      htmlFor="admin-order-status"
                      className="block text-xs font-semibold text-[#14243A] mb-1.5"
                    >
                      Actualizar estado demonstrativo
                    </label>
                    <select
                      id="admin-order-status"
                      value={selectedOrder.status}
                      onChange={(e) =>
                        onUpdateOrderStatus(selectedOrder.code, e.target.value as OrderStatus)
                      }
                      className="w-full px-3 py-2.5 text-sm bg-[#F4F6F9] border border-[#14243A]/15 rounded-lg font-medium text-[#14243A] focus:outline-none focus:border-[#1769AA]"
                    >
                      {ORDER_STATUS_STEPS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="admin-delivery-date"
                      className="block text-xs font-semibold text-[#14243A] mb-1.5"
                    >
                      Alterar data prevista de recebimento
                    </label>
                    <input
                      id="admin-delivery-date"
                      type="date"
                      value={selectedOrder.expectedDeliveryDate ?? ''}
                      onChange={(e) =>
                        onUpdateOrderDeliveryDate(
                          selectedOrder.code,
                          e.target.value ? e.target.value : null
                        )
                      }
                      className="w-full px-3 py-2.5 text-sm bg-[#F4F6F9] border border-[#14243A]/15 rounded-lg tabular-nums focus:outline-none focus:border-[#1769AA]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 15-Day Cycle Configuration */}
            <div className="bg-white rounded-2xl border border-[#14243A]/10 p-6 space-y-4">
              <div>
                <h3 className="font-display text-base font-bold text-[#14243A]">
                  Gestão de Ciclos de Transporte
                </h3>
                <p className="text-xs text-[#14243A]/65 mt-1">
                  Ajuste os intervalos e prazos mínimos reflectidos no calendário do cliente.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="cycle-lead-days"
                    className="block text-xs font-semibold text-[#14243A] mb-1"
                  >
                    Prazo mínimo (dias)
                  </label>
                  <input
                    id="cycle-lead-days"
                    type="number"
                    min={15}
                    max={45}
                    value={cycleConfig.minLeadDays}
                    onChange={(e) =>
                      onUpdateCycleConfig({
                        ...cycleConfig,
                        minLeadDays: Math.max(15, Number(e.target.value) || 15),
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#F4F6F9] border border-[#14243A]/15 rounded-lg tabular-nums focus:outline-none focus:border-[#1769AA]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cycle-interval-days"
                    className="block text-xs font-semibold text-[#14243A] mb-1"
                  >
                    Intervalo (dias)
                  </label>
                  <input
                    id="cycle-interval-days"
                    type="number"
                    min={7}
                    max={30}
                    value={cycleConfig.cycleIntervalDays}
                    onChange={(e) =>
                      onUpdateCycleConfig({
                        ...cycleConfig,
                        cycleIntervalDays: Math.max(7, Number(e.target.value) || 15),
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#F4F6F9] border border-[#14243A]/15 rounded-lg tabular-nums focus:outline-none focus:border-[#1769AA]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cycle-offset-days"
                  className="block text-xs font-semibold text-[#14243A] mb-1"
                >
                  Deslocamento do próximo ciclo (+ dias)
                </label>
                <input
                  id="cycle-offset-days"
                  type="range"
                  min={0}
                  max={14}
                  value={cycleConfig.anchorOffsetDays}
                  onChange={(e) =>
                    onUpdateCycleConfig({
                      ...cycleConfig,
                      anchorOffsetDays: Number(e.target.value),
                    })
                  }
                  className="w-full accent-[#1769AA]"
                />
                <div className="flex justify-between text-[11px] text-[#14243A]/60 tabular-nums">
                  <span>0 dias</span>
                  <span>+{cycleConfig.anchorOffsetDays} dias</span>
                  <span>+14 dias</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#14243A]/10">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#14243A]/55 block mb-2">
                  Datas calculadas no calendário
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {previewCycleDates.map((d) => (
                    <span
                      key={d}
                      className="px-2 py-1 text-[11px] font-medium bg-[#F4F6F9] text-[#14243A] rounded tabular-nums"
                    >
                      {formatPtDate(d)}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
