import heroOwnerOfficeImg from '../assets/images/hero_owner_office_1795783593140.jpg';
import categoryBeautyImg from '../assets/images/category_beauty_personal_1795783589862.jpg';
import categoryTechImg from '../assets/images/category_tech_electronics_1795783590033.jpg';
import categoryFashionImg from '../assets/images/category_fashion_accessories_1795783590381.jpg';
import productFacialSerumImg from '../assets/images/product_facial_serum_1795783590854.jpg';
import productBodyCreamImg from '../assets/images/product_body_cream_1795783591154.jpg';
import productWirelessEarbudsImg from '../assets/images/product_wireless_earbuds_1795783591303.jpg';
import productSmartphoneImg from '../assets/images/product_smartphone_1795783591603.jpg';
import productWomensHandbagImg from '../assets/images/product_womens_handbag_1795783593053.jpg';
import productAthleticSneakersImg from '../assets/images/product_athletic_sneakers_1795783593543.jpg';

import { Category, CycleConfig, OrderRecord, OrderStatus, Product } from '../types/mk';

export const HERO_OWNER_IMAGE = heroOwnerOfficeImg;
export const ORIGINAL_REFERENCE_IMAGE =
  '/assets/aistudio/file_00000000d41c821081ca04e803e48185_d97f0369.png';

export const ORDER_STATUS_STEPS: OrderStatus[] = [
  'Pedido recebido',
  'Orçamento preparado',
  'Pagamento confirmado',
  'Compra realizada nos Estados Unidos',
  'Em transporte internacional',
  'Recebido no destino',
  'Entregue',
];

export const DESTINATION_COUNTRIES = [
  'Angola',
  'Moçambique',
  'Cabo Verde',
  'Portugal',
  'Brasil',
  'São Tomé e Príncipe',
  'Outro destino',
];

export const CATEGORIES: Category[] = [
  {
    id: 'beleza',
    name: 'Beleza e cuidados pessoais',
    shortDescription:
      'Formulações dermatológicas, séruns e cuidados diários comercializados nos Estados Unidos.',
    image: categoryBeautyImg,
  },
  {
    id: 'tecnologia',
    name: 'Tecnologia e electrónicos',
    shortDescription:
      'Dispositivos móveis e áudio sem fios adquiridos directamente em lojas americanas.',
    image: categoryTechImg,
  },
  {
    id: 'moda',
    name: 'Moda e acessórios',
    shortDescription:
      'Carteiras estruturadas e calçado desportivo seleccionados do retalho dos Estados Unidos.',
    image: categoryFashionImg,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-serum-facial',
    name: 'Sérum facial',
    categoryId: 'beleza',
    categoryName: 'Beleza e cuidados pessoais',
    shortDescription:
      'Concentrado hidratante e iluminador de rotina diária, adquirido em retalhistas oficiais dos EUA.',
    fullDescription:
      'Exemplo ilustrativo de sérum facial concentrado comercializado em farmácias especializadas e lojas de beleza nos Estados Unidos. A MK organiza a aquisição mediante confirmação do orçamento.',
    origin: 'Estados Unidos',
    image: productFacialSerumImg,
    highlights: [
      'Aquisição em lojas especializadas nos EUA',
      'Embalagem protegida para transporte internacional',
      'Quantidade ajustável no pedido de orçamento',
    ],
  },
  {
    id: 'prod-creme-corporal',
    name: 'Creme hidratante corporal',
    categoryId: 'beleza',
    categoryName: 'Beleza e cuidados pessoais',
    shortDescription:
      'Textura rica de hidratação prolongada para cuidados diários, disponível para importação dos EUA.',
    fullDescription:
      'Exemplo demonstrativo de creme hidratante corporal de elevada procura no mercado americano. Após o seu pedido, verificamos disponibilidade e apresentamos uma proposta completa.',
    origin: 'Estados Unidos',
    image: productBodyCreamImg,
    highlights: [
      'Disponível em diferentes formatos nos EUA',
      'Verificação prévia de lote e acondicionamento',
      'Incluído nos ciclos quinzenais de envio',
    ],
  },
  {
    id: 'prod-auriculares',
    name: 'Auriculares sem fios',
    categoryId: 'tecnologia',
    categoryName: 'Tecnologia e electrónicos',
    shortDescription:
      'Áudio compacto com estojo de carregamento e cancelamento de ruído, comprado nos EUA.',
    fullDescription:
      'Exemplo ilustrativo de auriculares sem fios de gama actual comercializados no mercado norte-americano. A MK apoia a compra segura e o envio organizado até ao país de destino.',
    origin: 'Estados Unidos',
    image: productWirelessEarbudsImg,
    highlights: [
      'Compra em distribuidores autorizados nos EUA',
      'Conferência de selo original antes do despacho',
      'Acompanhamento de estados até à entrega',
    ],
  },
  {
    id: 'prod-smartphone',
    name: 'Smartphone',
    categoryId: 'tecnologia',
    categoryName: 'Tecnologia e electrónicos',
    shortDescription:
      'Dispositivo móvel desbloqueado adquirido no mercado americano sob encomenda.',
    fullDescription:
      'Exemplo demonstrativo de smartphone desbloqueado disponível em lojas oficiais nos Estados Unidos. Pode indicar a capacidade e cor pretendidas ao solicitar o orçamento.',
    origin: 'Estados Unidos',
    image: productSmartphoneImg,
    highlights: [
      'Modelo desbloqueado para utilização internacional',
      'Verificação técnica básica de embalagem',
      'Envio acompanhado por código de referência',
    ],
  },
  {
    id: 'prod-bolsa-feminina',
    name: 'Bolsa feminina',
    categoryId: 'moda',
    categoryName: 'Moda e acessórios',
    shortDescription:
      'Carteira estruturada de acabamento elegante, seleccionada no catálogo de lojas americanas.',
    fullDescription:
      'Exemplo ilustrativo de bolsa feminina estruturada proveniente de lojas de moda e grandes armazéns dos Estados Unidos. Acondicionada com protecção para preservar a forma durante a viagem.',
    origin: 'Estados Unidos',
    image: productWomensHandbagImg,
    highlights: [
      'Acondicionamento estruturado anti-deformação',
      'Possibilidade de escolha de cor mediante stock nos EUA',
      'Orçamento transparente antes da compra',
    ],
  },
  {
    id: 'prod-tenis-desportivos',
    name: 'Ténis desportivos',
    categoryId: 'moda',
    categoryName: 'Moda e acessórios',
    shortDescription:
      'Calçado leve de treino e uso urbano disponível em lojas desportivas dos Estados Unidos.',
    fullDescription:
      'Exemplo demonstrativo de ténis desportivos comercializados nos Estados Unidos. Indique o tamanho pretendido nas observações para confirmarmos a disponibilidade e o orçamento.',
    origin: 'Estados Unidos',
    image: productAthleticSneakersImg,
    highlights: [
      'Conversão e confirmação de numeração EUA',
      'Envio com ou sem caixa original conforme preferência',
      'Disponível para múltiplos países de destino',
    ],
  },
];

export const DEFAULT_CYCLE_CONFIG: CycleConfig = {
  minLeadDays: 15,
  cycleIntervalDays: 15,
  anchorOffsetDays: 0,
};

export function addDays(base: Date, days: number): Date {
  const result = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  result.setDate(result.getDate() + days);
  return result;
}

export function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatPtDate(iso: string | null): string {
  if (!iso) return 'Por agendar';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  const dt = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat('pt-PT', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(dt);
}

export function getCycleArrivalDates(config: CycleConfig, count = 6): string[] {
  const today = new Date();
  const firstAvailable = addDays(today, config.minLeadDays + config.anchorOffsetDays);
  const dates: string[] = [];
  for (let i = 0; i < count; i++) {
    dates.push(formatIsoDate(addDays(firstAvailable, i * config.cycleIntervalDays)));
  }
  return dates;
}

export function createInitialDemoOrders(
  config: CycleConfig = DEFAULT_CYCLE_CONFIG
): OrderRecord[] {
  const cycleDates = getCycleArrivalDates(config, 4);
  return [
    {
      code: 'MK-2026-001',
      clientName: 'Beatriz Monteiro',
      phone: 'Exemplo demonstrativo',
      productSummary: 'Sérum facial + Bolsa feminina',
      category: 'Beleza e cuidados pessoais',
      quantity: 2,
      destinationCountry: 'Angola',
      status: 'Em transporte internacional',
      createdAt: formatIsoDate(addDays(new Date(), -6)),
      expectedDeliveryDate: cycleDates[0],
      sourceType: 'Catálogo',
    },
    {
      code: 'MK-2026-002',
      clientName: 'Ricardo Tavares',
      phone: 'Exemplo demonstrativo',
      productSummary: 'Auriculares sem fios',
      category: 'Tecnologia e electrónicos',
      quantity: 1,
      destinationCountry: 'Moçambique',
      status: 'Pagamento confirmado',
      createdAt: formatIsoDate(addDays(new Date(), -3)),
      expectedDeliveryDate: cycleDates[1],
      sourceType: 'Catálogo',
    },
    {
      code: 'MK-2026-003',
      clientName: 'Carla Mendonça',
      phone: 'Exemplo demonstrativo',
      productSummary: 'Conjunto de cuidados capilares (loja dos EUA)',
      category: 'Beleza e cuidados pessoais',
      quantity: 3,
      destinationCountry: 'Portugal',
      status: 'Orçamento preparado',
      createdAt: formatIsoDate(addDays(new Date(), -1)),
      expectedDeliveryDate: null,
      sourceType: 'Personalizado',
      productUrl: 'https://www.example-us-store.com/hair-care-kit',
    },
  ];
}
