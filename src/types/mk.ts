export type CategoryId = 'beleza' | 'tecnologia' | 'moda';

export interface Category {
  id: CategoryId;
  name: string;
  shortDescription: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  categoryId: CategoryId;
  categoryName: string;
  shortDescription: string;
  fullDescription: string;
  origin: string;
  image: string;
  highlights: string[];
}

export type OrderStatus =
  | 'Pedido recebido'
  | 'Orçamento preparado'
  | 'Pagamento confirmado'
  | 'Compra realizada nos Estados Unidos'
  | 'Em transporte internacional'
  | 'Recebido no destino'
  | 'Entregue';

export interface OrderRecord {
  code: string;
  clientName: string;
  phone: string;
  productSummary: string;
  category: string;
  quantity: number;
  destinationCountry: string;
  status: OrderStatus;
  createdAt: string;
  expectedDeliveryDate: string | null;
  sourceType: 'Catálogo' | 'Personalizado';
  productUrl?: string;
  notes?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CycleConfig {
  minLeadDays: number;
  cycleIntervalDays: number;
  anchorOffsetDays: number;
}
