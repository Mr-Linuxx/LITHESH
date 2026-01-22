
import React, { useState, useEffect, useMemo } from 'react';
import { Product, CartItem, View, User, Order, Currency } from './types';
import { CATEGORIES, INITIAL_PRODUCTS, ICONS } from './constants';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import SellerDashboard from './components/SellerDashboard';
import ProductDetail from './components/ProductDetail';
import CartPage from './components/CartPage';
import AIAssistant from './components/AIAssistant';
import NexusStudios from './components/NexusStudios';
import NexusMaps from './components/NexusMaps';
import AuthModal from './components/AuthModal';
import GiftCardPage from './components/GiftCardPage';
import PaymentModal from './components/PaymentModal';
import CheckoutPage from './components/CheckoutPage';
import SplashScreen from './components/SplashScreen';

const CURRENCIES: Currency[] = [
  { code: 'INR', symbol: '₹', rate: 1 },
  { code: 'USD', symbol: '$', rate: 0.012 },
  { code: 'EUR', symbol: '€', rate: 0.011 }
];

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('nexus_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });
  
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('nexus_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('nexus_orders');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAuth, setShowAuth] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [currency, setCurrency] = useState<Currency>(CURRENCIES[0]);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('nexus_theme') === 'dark';
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('nexus_active_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('nexus_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('nexus_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('nexus_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('nexus_theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const convertPrice = (price: number) => {
    return (price * currency.rate).toLocaleString(undefined, { 
      style: 'currency', 
      currency: currency.code 
    });
  };

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesDeal = currentView === 'deals' ? !!p.discountPrice : true;
      return matchesSearch && matchesCategory && matchesDeal;
    });
  }, [products, searchQuery, selectedCategory, currentView]);

  const addToCart = (product: Product) => {
    if (product.stock <= 0) {
      alert("This item is currently out of stock.");
      return;
    }
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleBuyNow = (product: Product) => {
    addToCart(product);
    if (!currentUser) {
      setShowAuth(true);
    } else {
      setCurrentView('checkout');
    }
  };

  const handleOrderSuccess = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
    // Deduct stock
    setProducts(prev => prev.map(p => {
      const orderedItem = newOrder.items.find(item => item.id === p.id);
      if (orderedItem) {
        return { ...p, stock: p.stock - orderedItem.quantity };
      }
      return p;
    }));
    setCart([]);
    setShowPayment(false);
    setCurrentView('home');
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 animate-fadeIn ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <Navbar 
        onNavigate={setCurrentView} 
        cartCount={totalCartItems}
        onSearch={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onAuthClick={() => setShowAuth(true)}
        currentUser={currentUser}
        onLogout={() => {
          setCurrentUser(null);
          localStorage.removeItem('nexus_active_user');
        }}
      />
      
      <main className="flex-grow container mx-auto px-4 py-6">
        <div className="flex justify-end mb-4">
           <select 
              className="bg-white dark:bg-slate-800 text-xs font-bold p-2 rounded-lg border dark:border-slate-700 outline-none"
              value={currency.code}
              onChange={(e) => setCurrency(CURRENCIES.find(c => c.code === e.target.value) || CURRENCIES[0])}
            >
              {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>)}
           </select>
        </div>

        {currentView === 'home' && (
          <ProductList 
            products={filteredProducts} 
            onProductClick={(p) => { setSelectedProduct(p); setCurrentView('product-detail'); }} 
            onAddToCart={addToCart} 
            currencySymbol={currency.symbol}
            currencyRate={currency.rate}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutPage 
            items={cart} 
            user={currentUser}
            onPlaceOrder={() => setShowPayment(true)}
            onBackToCart={() => setCurrentView('cart')}
          />
        )}
        
        {currentView === 'product-detail' && selectedProduct && (
          <ProductDetail 
            product={selectedProduct} 
            onAddToCart={addToCart} 
            onBuyNow={handleBuyNow}
            onBack={() => setCurrentView('home')} 
            currencySymbol={currency.symbol}
            currencyRate={currency.rate}
            similarProducts={products.filter(p => p.category === selectedProduct.category && p.id !== selectedProduct.id).slice(0, 4)}
          />
        )}

        {currentView === 'cart' && (
          <CartPage 
            items={cart} 
            onRemove={removeFromCart} 
            onUpdateQty={updateQuantity}
            onCheckout={() => currentUser ? setCurrentView('checkout') : setShowAuth(true)}
            currencySymbol={currency.symbol}
            currencyRate={currency.rate}
          />
        )}

        {/* Existing views... studios, maps, sell etc. */}
        {currentView === 'studios' && <NexusStudios />}
        {currentView === 'maps' && <NexusMaps />}
        {currentView === 'sell' && <SellerDashboard user={currentUser} onAddProduct={(p) => { setProducts(prev => [p, ...prev]); setCurrentView('home'); }} onAuthClick={() => setShowAuth(true)} />}
      </main>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onSuccess={(u) => { setCurrentUser(u); setShowAuth(false); }} />}
      {showPayment && (
        <PaymentModal 
          onClose={() => setShowPayment(false)} 
          onSuccess={handleOrderSuccess}
          cartItems={cart}
          currency={currency}
        />
      )}
      <AIAssistant products={products} onProductClick={(p) => { setSelectedProduct(p); setCurrentView('product-detail'); }} />
    </div>
  );
};

export default App;
