'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  cart: 'terrian-next-cart',
  wishlist: 'terrian-next-wishlist',
  theme: 'terrian-next-theme',
};

function makeLineId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    const savedCart = window.localStorage.getItem(STORAGE_KEYS.cart);
    const savedWishlist = window.localStorage.getItem(STORAGE_KEYS.wishlist);
    const savedTheme = window.localStorage.getItem(STORAGE_KEYS.theme);

    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }

    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist));
    }

    if (savedTheme === 'dark') {
      setIsDarkMode(true);
    }

    setHasHydrated(true);
  }, []);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEYS.theme, isDarkMode ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode, hasHydrated]);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const cartCount = useMemo(
    () => cart.reduce((accumulator, item) => accumulator + item.quantity, 0),
    [cart],
  );

  const cartTotal = useMemo(
    () => cart.reduce((accumulator, item) => accumulator + item.price * item.quantity, 0),
    [cart],
  );

  function toggleTheme() {
    setIsDarkMode((current) => !current);
  }

  function addToCart(item) {
    setCart((current) => [...current, { ...item, id: item.id ?? makeLineId() }]);
    setToast(`${item.title} added to bag.`);
    setIsCartOpen(true);
  }

  function removeFromCart(id) {
    setCart((current) => current.filter((item) => item.id !== id));
    setToast('Item removed from bag.');
  }

  function updateQuantity(id, delta) {
    setCart((current) => current.map((item) => {
      if (item.id !== id) {
        return item;
      }

      return {
        ...item,
        quantity: Math.max(1, item.quantity + delta),
      };
    }));
  }

  function toggleWishlist(productId) {
    setWishlist((current) => {
      const nextWishlist = current.includes(productId)
        ? current.filter((item) => item !== productId)
        : [...current, productId];

      setToast(current.includes(productId) ? 'Removed from wishlist.' : 'Added to wishlist.');
      return nextWishlist;
    });
  }

  const value = {
    addToCart,
    cart,
    cartCount,
    cartTotal,
    hasHydrated,
    isCartOpen,
    isDarkMode,
    removeFromCart,
    setIsCartOpen,
    setToast,
    toast,
    toggleTheme,
    toggleWishlist,
    updateQuantity,
    wishlist,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error('useStore must be used inside StoreProvider');
  }

  return context;
}
