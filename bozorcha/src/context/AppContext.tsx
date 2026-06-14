import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, Category, CartItem, Order, OrderStatus, UserProfile } from '../types';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from '../mockData';
import { TRANSLATIONS, LanguageType } from '../translations';

interface AppContextProps {
  products: Product[];
  categories: Category[];
  favorites: string[];
  cart: CartItem[];
  orders: Order[];
  userProfile: UserProfile;
  isAdminMode: boolean;
  currentTab: 'asosiy' | 'katalog' | 'sevimlilar' | 'savatcha' | 'sozlamalar';
  activeAdminTab: 'mahsulotlar' | 'buyurtmalar';
  toggleFavorite: (productId: string) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  checkoutCart: (details: { name: string; phone: string; address: string; paymentMethod: string }) => boolean;
  addProduct: (productArgs: Omit<Product, 'id' | 'rating' | 'salesCount'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  setIsAdminMode: (isAdmin: boolean) => void;
  setCurrentTab: (tab: 'asosiy' | 'katalog' | 'sevimlilar' | 'savatcha' | 'sozlamalar') => void;
  setActiveAdminTab: (tab: 'mahsulotlar' | 'buyurtmalar') => void;
  
  // New features
  language: LanguageType;
  setLanguage: (lang: LanguageType) => void;
  t: (key: string) => string;
  currentPath: string;
  navigateTo: (path: string) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (p: Product | null) => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  // Load initial states from localStorage if available, else use defaults
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('bozorcha_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('bozorcha_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('bozorcha_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('bozorcha_orders');
    return saved ? JSON.parse(saved) : [
      // Default order for illustration on first load
      {
        id: 'O-9481',
        items: [
          { product: INITIAL_PRODUCTS[0], quantity: 1 },
          { product: INITIAL_PRODUCTS[7], quantity: 2 }
        ],
        totalPrice: INITIAL_PRODUCTS[0].price + (INITIAL_PRODUCTS[7].price * 2),
        customerName: 'Anvar Halimov',
        customerPhone: '+998 90 123 45 67',
        customerAddress: 'Toshkent shahar, Yunusobod tumani, 4-mavze, 12-uy',
        paymentMethod: 'Naqd pul (eski uslub)',
        orderDate: '2026-06-14 05:22',
        status: 'Kutilmoqda'
      }
    ];
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('bozorcha_user_profile');
    return saved ? JSON.parse(saved) : {
      name: 'Sherzod Asadov',
      phone: '+998 93 111 22 33',
      address: 'Xorazm viloyati, Urganch shahari, Al-Xorazmiy ko\'chasi, 24-uy',
      balance: 15400000,
      isDarkMode: false
    };
  });

  // URL-based Router Path State
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Sync route path changes with window popstate (back/forward buttons)
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
  };

  // Language translation state
  const [language, setLanguageState] = useState<LanguageType>(() => {
    const saved = localStorage.getItem('bozorcha_language');
    return (saved as LanguageType) || 'uz';
  });

  const setLanguage = (lang: LanguageType) => {
    setLanguageState(lang);
    localStorage.setItem('bozorcha_language', lang);
  };

  const t = (key: string): string => {
    const dict = TRANSLATIONS[language];
    return dict[key] || TRANSLATIONS['uz'][key] || key;
  };

  // computed state: isAdminMode is determined strictly if the URL contains "/admin" or starts with /admin
  const isAdminMode = currentPath.startsWith('/admin');

  // fallback/backward compatibility tab trackers
  const [currentTab, setCurrentTabState] = useState<'asosiy' | 'katalog' | 'sevimlilar' | 'savatcha' | 'sozlamalar'>('asosiy');
  const [activeAdminTab, setActiveAdminTabState] = useState<'mahsulotlar' | 'buyurtmalar'>('mahsulotlar');

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('bozorcha_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('bozorcha_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('bozorcha_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('bozorcha_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('bozorcha_user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  // Handle Dark Mode Sync dynamically in the HTML tag
  useEffect(() => {
    const root = window.document.documentElement;
    if (userProfile.isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [userProfile.isDarkMode]);

  // ACTIONS
  const toggleFavorite = (productId: string) => {
    setFavorites(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const nextCart = [...prev];
        nextCart[existingIndex] = {
          ...nextCart[existingIndex],
          quantity: nextCart[existingIndex].quantity + quantity
        };
        return nextCart;
      } else {
        return [...prev, { product, quantity }];
      }
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const checkoutCart = (details: { name: string; phone: string; address: string; paymentMethod: string }) => {
    if (cart.length === 0) return false;

    const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const date = new Date();
    const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    
    // Auto-generate high-quality order code
    const orderId = `B-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: orderId,
      items: [...cart],
      totalPrice: total,
      customerName: details.name || userProfile.name,
      customerPhone: details.phone || userProfile.phone,
      customerAddress: details.address || userProfile.address,
      paymentMethod: details.paymentMethod || 'Naqd pul (eski uslub)',
      orderDate: formattedDate,
      status: 'Kutilmoqda'
    };

    setOrders(prev => [newOrder, ...prev]);
    
    // Optionally simulation-deduct from balance
    setUserProfile(prev => ({
      ...prev,
      balance: Math.max(0, prev.balance - total),
      name: details.name || prev.name,
      phone: details.phone || prev.phone,
      address: details.address || prev.address,
    }));

    setCart([]); // Clear original cart
    return true;
  };

  // ADMIN OPERATIONS
  const addProduct = (productArgs: Omit<Product, 'id' | 'rating' | 'salesCount'>) => {
    const newId = `prod-${Date.now()}`;
    const newProduct: Product = {
      ...productArgs,
      id: newId,
      rating: 5.0, // Default rating for new items
      salesCount: 0 // New products have 0 sales Initially
    };
    setProducts(prev => [newProduct, ...prev]);
  };

  const updateProduct = (updated: Product) => {
    setProducts(prev =>
      prev.map(p => (p.id === updated.id ? updated : p))
    );
  };

  const deleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    // Also cleanup favorites & cart
    setFavorites(prev => prev.filter(id => id !== productId));
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev =>
      prev.map(o => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const updateProfile = (profile: Partial<UserProfile>) => {
    setUserProfile(prev => ({ ...prev, ...profile }));
  };

  const setIsAdminMode = (isAdmin: boolean) => {
    navigateTo(isAdmin ? '/admin' : '/');
  };

  const setCurrentTab = (tab: 'asosiy' | 'katalog' | 'sevimlilar' | 'savatcha' | 'sozlamalar') => {
    setCurrentTabState(tab);
    // If we're on /admin, navigating back to client should set route to /
    if (window.location.pathname.startsWith('/admin')) {
      navigateTo('/');
    }
  };

  const setActiveAdminTab = (tab: 'mahsulotlar' | 'buyurtmalar') => {
    setActiveAdminTabState(tab);
  };

  return (
    <AppContext.Provider
      value={{
        products,
        categories: INITIAL_CATEGORIES,
        favorites,
        cart,
        orders,
        userProfile,
        isAdminMode,
        currentTab,
        activeAdminTab,
        toggleFavorite,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        checkoutCart,
        addProduct,
        updateProduct,
        deleteProduct,
        updateOrderStatus,
        updateProfile,
        setIsAdminMode,
        setCurrentTab,
        setActiveAdminTab,
        
        // New systems
        language,
        setLanguage,
        t,
        currentPath,
        navigateTo,
        selectedProduct,
        setSelectedProduct
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
