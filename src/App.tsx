import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { AdminDashboard } from './components/AdminDashboard';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CustomImportSection, CustomImportSubmission } from './components/CustomImportSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ScheduleSection } from './components/ScheduleSection';
import { SearchPage } from './components/SearchPage';
import { TrackingSection } from './components/TrackingSection';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import {
  DEFAULT_CYCLE_CONFIG,
  createInitialDemoOrders,
  formatIsoDate,
} from './data/demoData';
import {
  CartItem,
  CategoryId,
  CycleConfig,
  OrderRecord,
  OrderStatus,
  Product,
} from './types/mk';

const STORAGE_ORDERS_KEY = 'mk_import_demo_orders_v1';
const STORAGE_CART_KEY = 'mk_import_demo_cart_v1';
const STORAGE_CYCLE_KEY = 'mk_import_demo_cycle_v1';

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [mode, setMode] = useState<'storefront' | 'search' | 'admin'>('storefront');
  const [cycleConfig, setCycleConfig] = useState<CycleConfig>(() =>
    readStoredJson<CycleConfig>(STORAGE_CYCLE_KEY, DEFAULT_CYCLE_CONFIG)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStoredJson<OrderRecord[]>(
      STORAGE_ORDERS_KEY,
      createInitialDemoOrders(DEFAULT_CYCLE_CONFIG)
    )
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readStoredJson<CartItem[]>(STORAGE_CART_KEY, [])
  );
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [activeProductModal, setActiveProductModal] = useState<Product | null>(null);
  const [modalQty, setModalQty] = useState(1);
  const [customImportPrefill, setCustomImportPrefill] = useState('');
  const [activeTrackingCode, setActiveTrackingCode] = useState('MK-2026-001');
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CYCLE_KEY, JSON.stringify(cycleConfig));
    } catch {
      // Ignore storage quota errors
    }
  }, [cycleConfig]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenProductModal = (product: Product) => {
    setModalQty(1);
    setActiveProductModal(product);
  };

  const handleAddToCart = (product: Product, quantity: number) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const generateNextOrderCode = (currentOrders: OrderRecord[]): string => {
    const nextNum = currentOrders.length + 1;
    return `MK-2026-${String(nextNum).padStart(3, '0')}`;
  };

  const handleSubmitCartQuote = (
    clientName: string,
    phone: string,
    destinationCountry: string
  ): string => {
    const code = generateNextOrderCode(orders);
    const totalQty = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    const summary = cartItems
      .map((item) => `${item.product.name} (${item.quantity}x)`)
      .join(', ');

    const newOrder: OrderRecord = {
      code,
      clientName,
      phone,
      productSummary: summary,
      category: cartItems[0]?.product.categoryName ?? 'Catálogo',
      quantity: totalQty,
      destinationCountry,
      status: 'Pedido recebido',
      createdAt: formatIsoDate(new Date()),
      expectedDeliveryDate: null,
      sourceType: 'Catálogo',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    setActiveTrackingCode(code);
    return code;
  };

  const handleSubmitCustomImport = (data: CustomImportSubmission): string => {
    const code = generateNextOrderCode(orders);
    const newOrder: OrderRecord = {
      code,
      clientName: data.clientName,
      phone: data.phone,
      productSummary: data.productName,
      category: data.category,
      quantity: data.quantity,
      destinationCountry: data.destinationCountry,
      status: 'Pedido recebido',
      createdAt: formatIsoDate(new Date()),
      expectedDeliveryDate: null,
      sourceType: 'Personalizado',
      productUrl: data.productUrl,
      notes: data.notes,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveTrackingCode(code);
    return code;
  };

  const handleAssignDeliveryDate = (orderCode: string, isoDate: string | null) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.code === orderCode ? { ...order, expectedDeliveryDate: isoDate } : order
      )
    );
  };

  const handleUpdateOrderStatus = (orderCode: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => (order.code === orderCode ? { ...order, status } : order))
    );
  };

  const handleTrackCode = (code: string) => {
    setActiveTrackingCode(code);
    if (mode !== 'storefront') {
      setMode('storefront');
      setTimeout(() => scrollToSection('acompanhar'), 100);
    } else {
      scrollToSection('acompanhar');
    }
  };

  const handleRequestCustomFromSearch = (term: string) => {
    setCustomImportPrefill(term);
    if (mode !== 'storefront') {
      setMode('storefront');
      setTimeout(() => scrollToSection('importar'), 100);
    } else {
      scrollToSection('importar');
    }
  };

  const handleResetDemoData = () => {
    setCycleConfig(DEFAULT_CYCLE_CONFIG);
    setOrders(createInitialDemoOrders(DEFAULT_CYCLE_CONFIG));
    setCartItems([]);
    setActiveTrackingCode('MK-2026-001');
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#14243A]">
      <Header
        mode={mode}
        onSwitchMode={setMode}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateSection={scrollToSection}
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {mode === 'storefront' && (
        <>
          <main className="flex-1">
            <HeroSection
              onExploreCatalog={() => scrollToSection('categorias')}
              onGoToCustomImport={() => scrollToSection('importar')}
            />

            <CatalogSection
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              onAddToCart={handleAddToCart}
              onRequestCustomFromSearch={handleRequestCustomFromSearch}
              onOpenProductModal={handleOpenProductModal}
            />

            <CustomImportSection
              prefillTerm={customImportPrefill}
              onSubmitImportRequest={handleSubmitCustomImport}
              onTrackGeneratedOrder={handleTrackCode}
            />

            <HowItWorksSection />

            <ScheduleSection
              orders={orders}
              cycleConfig={cycleConfig}
              onAssignDeliveryDate={handleAssignDeliveryDate}
            />

            <TrackingSection
              orders={orders}
              activeTrackingCode={activeTrackingCode}
              onSelectTrackingCode={setActiveTrackingCode}
            />
          </main>

          <Footer
            onNavigateSection={scrollToSection}
            onSelectCategory={(cat) => setSelectedCategory(cat)}
            onOpenWhatsApp={() => setWhatsAppOpen(true)}
            onOpenAdmin={() => {
              setMode('admin');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </>
      )}

      {mode === 'search' && (
        <SearchPage
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onCloseSearchPage={() => setMode('storefront')}
          onOpenProductModal={handleOpenProductModal}
          onAddToCart={handleAddToCart}
          onRequestCustomFromSearch={handleRequestCustomFromSearch}
        />
      )}

      {mode === 'admin' && (
        <AdminDashboard
          orders={orders}
          cycleConfig={cycleConfig}
          onUpdateOrderStatus={handleUpdateOrderStatus}
          onUpdateOrderDeliveryDate={handleAssignDeliveryDate}
          onUpdateCycleConfig={setCycleConfig}
          onBackToStorefront={() => setMode('storefront')}
          onInspectOrderInTracking={handleTrackCode}
          onResetDemo={handleResetDemoData}
        />
      )}

      {/* Shared Product Detail Modal */}
      {activeProductModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdp-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#14243A]/60 backdrop-blur-xs"
          onClick={() => setActiveProductModal(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#14243A]/10 grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#F4F6F9] aspect-[4/3] md:aspect-auto md:h-full">
              <img
                src={activeProductModal.image}
                alt={activeProductModal.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs font-medium text-[#1769AA]">
                    {activeProductModal.categoryName} · {activeProductModal.origin}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveProductModal(null)}
                    aria-label="Fechar"
                    className="p-1 text-[#14243A]/55 hover:text-[#14243A] rounded-lg cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h3
                  id="pdp-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[#14243A]"
                >
                  {activeProductModal.name}
                </h3>

                <p className="mt-2.5 text-sm text-[#14243A]/75 leading-relaxed">
                  {activeProductModal.fullDescription}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#14243A]/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#14243A]">Quantidade</span>
                  <div className="inline-flex items-center border border-[#14243A]/15 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                      aria-label="Diminuir quantidade"
                      className="w-9 h-9 inline-flex items-center justify-center hover:bg-[#F4F6F9] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-9 text-center text-sm font-semibold tabular-nums">
                      {modalQty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalQty((q) => q + 1)}
                      aria-label="Aumentar quantidade"
                      className="w-9 h-9 inline-flex items-center justify-center hover:bg-[#F4F6F9] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    handleAddToCart(activeProductModal, modalQty);
                    setActiveProductModal(null);
                  }}
                  className="w-full py-3.5 px-5 text-sm font-semibold text-white bg-[#14243A] hover:bg-[#E83E83] rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Solicitar importação ({modalQty})</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {mode !== 'admin' && (
        <>
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            items={cartItems}
            onUpdateQty={handleUpdateCartQty}
            onRemoveItem={handleRemoveCartItem}
            onSubmitCartQuote={handleSubmitCartQuote}
            onTrackOrder={handleTrackCode}
          />

          <WhatsAppWidget
            externalOpen={whatsAppOpen}
            onExternalClose={() => setWhatsAppOpen(false)}
          />
        </>
      )}
    </div>
  );
}
