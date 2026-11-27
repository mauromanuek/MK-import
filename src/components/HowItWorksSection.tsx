import { Compass, Send, CheckSquare, PackageOpen, Globe, Link2, MapPin, HeartHandshake } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Encontre',
    description: 'Escolha no catálogo ou numa loja dos EUA.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Solicite',
    description: 'Envie o pedido e receba o orçamento.',
    icon: Send,
  },
  {
    number: '03',
    title: 'Confirme',
    description: 'Aprove a proposta e confirme a compra.',
    icon: CheckSquare,
  },
  {
    number: '04',
    title: 'Receba',
    description: 'Acompanhe e organize o recebimento.',
    icon: PackageOpen,
  },
];

const ADVANTAGES = [
  {
    title: 'Acesso ao mercado americano',
    description: 'Produtos comprados directamente nos Estados Unidos.',
    icon: Globe,
  },
  {
    title: 'Pedidos fora do catálogo',
    description: 'Envie o link de qualquer loja americana.',
    icon: Link2,
  },
  {
    title: 'Acompanhamento organizado',
    description: 'Estados claros do pedido até ao destino.',
    icon: MapPin,
  },
  {
    title: 'Apoio da equipa MK',
    description: 'Orientação em todas as etapas da compra.',
    icon: HeartHandshake,
  },
];

export function HowItWorksSection() {
  return (
    <>
      <section id="como-funciona" className="py-14 lg:py-20 bg-[#14243A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Como funciona em 4 passos
              </h2>
              <p className="mt-1.5 text-sm text-white/70">
                Simples da escolha nos Estados Unidos à entrega no destino.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="bg-white/5 border border-white/10 rounded-xl p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-[#C9A66B] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#E83E83] tabular-nums">
                      {step.number}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white mt-0.5">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-white/75 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F4F6F9] border-b border-[#14243A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#14243A] tracking-tight mb-6">
            Comprar nos Estados Unidos pode ser mais simples.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ADVANTAGES.map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.title}
                  className="bg-white rounded-xl p-5 border border-[#14243A]/10 flex items-start gap-3.5"
                >
                  <Icon className="w-5 h-5 text-[#1769AA] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#14243A]">{adv.title}</h3>
                    <p className="mt-1 text-xs text-[#14243A]/65 leading-relaxed">
                      {adv.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
