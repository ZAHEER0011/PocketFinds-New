import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from '@/hooks/use-toast';

export interface CartItem {
  id: string;
  variantId: string;
  productId: string;
  title: string;
  handle: string;
  quantity: number;
  price: {
    amount: string;
    currencyCode: string;
  };
  image?: {
    id: string;
    url: string;
    altText?: string;
  };
  variant: {
    id: string;
    title: string;
    availableForSale: boolean;
  };
}

interface CartContextType {
  cart: CartItem[];
  isLoading: boolean;
  itemCount: number;
  subtotal: number;
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

const CART_STORAGE_KEY = 'pocketfinds_cart';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + (parseFloat(item.price.amount) * item.quantity), 0);

  const addToCart = (newItem: Omit<CartItem, 'id'>) => {
    setIsLoading(true);
    try {
      const existingItemIndex = cart.findIndex(item => item.variantId === newItem.variantId);
      
      if (existingItemIndex > -1) {
        // Update existing item quantity
        const updatedCart = [...cart];
        updatedCart[existingItemIndex].quantity += newItem.quantity;
        setCart(updatedCart);
      } else {
        // Add new item
        const cartItem: CartItem = {
          ...newItem,
          id: `cart_${Date.now()}_${Math.random()}`,
        };
        setCart(prev => [...prev, cartItem]);
      }

      toast({
        title: "Added to cart",
        description: `${newItem.title} has been added to your cart.`,
      });
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    setIsLoading(true);
    try {
      const updatedCart = cart.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      );
      setCart(updatedCart);

      toast({
        title: "Cart updated",
        description: "Item quantity has been updated.",
      });
    } catch (error) {
      console.error('Error updating quantity:', error);
      toast({
        title: "Error",
        description: "Failed to update item quantity. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const removeFromCart = (itemId: string) => {
    setIsLoading(true);
    try {
      const updatedCart = cart.filter(item => item.id !== itemId);
      setCart(updatedCart);

      toast({
        title: "Item removed",
        description: "Item has been removed from your cart.",
      });
    } catch (error) {
      console.error('Error removing from cart:', error);
      toast({
        title: "Error",
        description: "Failed to remove item from cart. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem(CART_STORAGE_KEY);
    toast({
      title: "Cart cleared",
      description: "All items have been removed from your cart.",
    });
  };

  const value: CartContextType = {
    cart,
    isLoading,
    itemCount,
    subtotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};