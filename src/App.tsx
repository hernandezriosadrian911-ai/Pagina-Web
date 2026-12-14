import { useCallback, useEffect, useState } from 'react';
import type { CategoryId, Product } from '@/types';
import { CartProvider, useCart } from '@/context/CartContext';
import Header from '@/components/shop/Header';
import Home from '@/components/shop/Home';
import Catalog from '@/components/shop/Catalog';
import ProductDetail from '@/components/shop/ProductDetail';
import CartDrawer from '@/components/shop/CartDrawer';
import Checkout from '@/components/shop/Checkout';
import Branches from '@/components/shop/Branches';
import Footer from '@/components/shop/Footer';
import PrivacyNotice from '@/components/shop/PrivacyNotice';
import Modal from '@/components/ui/Modal';
import { CheckCircle2 } from 'lucide-react';

type View = 'home' | 'catalog' | 'branches' | 'checkout' | 'privacy';

function Toast() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div className="animate-pop-in fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-2xl bg-navy px-5 py-3 text-sm font-medium text-white shadow-2xl ring-1 ring-cyanx/40">
      <CheckCircle2 className="h-4 w-4 text-cyanx" />
      {toast}
    </div>
  );
}

function Store() {
  const { addToCart } = useCart();
  const [view, setView] = useState<View>('home');
  const [catalogCategory, setCatalogCategory] = useState<CategoryId | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selected, setSelected] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [catalogKey, setCatalogKey] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  const openCatalog = useCallback((category: CategoryId | 'all', term = '') => {
    setCatalogCategory(category);
    setSearchTerm(term);
    setCatalogKey((k) => k + 1);
    setView('catalog');
  }, []);

  const handleNavigate = useCallback(
    (target: string) => {
      if (['patente', 'genericos', 'curacion', 'cuidado'].includes(target)) {
        openCatalog(target as CategoryId);
      } else if (target === 'catalog') {
        openCatalog('all');
      } else if (target === 'home' || target === 'branches' || target === 'privacy') {
        setView(target as View);
      }
    },
    [openCatalog]
  );

  const handleSearch = useCallback(
    (term: string) => {
      openCatalog('all', term);
    },
    [openCatalog]
  );

  const handleAdd = useCallback((product: Product) => addToCart(product), [addToCart]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        onNavigate={handleNavigate}
        onOpenCart={() => setCartOpen(true)}
        onSearch={handleSearch}
        activeSection={view}
      />

      <main className="flex-1">
        {view === 'home' && (
          <Home
            onView={setSelected}
            onAdd={handleAdd}
            onExplore={() => openCatalog('all')}
            onNavigate={handleNavigate}
          />
        )}
        {view === 'catalog' && (
          <Catalog
            key={catalogKey}
            onView={setSelected}
            onAdd={handleAdd}
            initialCategory={catalogCategory}
            initialQuery={searchTerm}
          />
        )}
        {view === 'branches' && <Branches />}
        {view === 'checkout' && (
          <Checkout onBack={() => openCatalog('all')} onHome={() => setView('home')} />
        )}
        {view === 'privacy' && <PrivacyNotice onClose={() => setView('home')} />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <Modal open={selected !== null} onClose={() => setSelected(null)} wide>
        {selected && (
          <ProductDetail
            product={selected}
            onClose={() => setSelected(null)}
            onGoToCart={() => setCartOpen(true)}
          />
        )}
      </Modal>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onCheckout={() => {
        setCartOpen(false);
        setView('checkout');
      }} />

      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Store />
    </CartProvider>
  );
}
