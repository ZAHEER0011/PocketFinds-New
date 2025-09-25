import { createContext, useContext, useEffect, useMemo, useState } from 'react';

export interface WishlistItem {
  id: string;
  title: string;
  handle: string;
  image?: { url: string; altText?: string } | null;
  price?: { amount: string; currencyCode: string } | null;
}

interface WishlistContextValue {
  items: WishlistItem[];
  isInWishlist: (productId: string) => boolean;
  add: (item: WishlistItem) => void;
  remove: (productId: string) => void;
  toggle: (item: WishlistItem) => void;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

const STORAGE_KEY = 'pocketfinds-wishlist-v1';

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  const value = useMemo<WishlistContextValue>(() => ({
    items,
    isInWishlist: (productId: string) => items.some(i => i.id === productId),
    add: (item: WishlistItem) => setItems(prev => prev.some(i => i.id === item.id) ? prev : [...prev, item]),
    remove: (productId: string) => setItems(prev => prev.filter(i => i.id !== productId)),
    toggle: (item: WishlistItem) => setItems(prev => prev.some(i => i.id === item.id) ? prev.filter(i => i.id !== item.id) : [...prev, item]),
  }), [items]);

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}


