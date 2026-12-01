import React, { createContext, useContext, useState, useEffect } from 'react';
import { Course, Pathway } from '../types';

export type CheckoutTarget = {
  type: 'course' | 'pathway';
  item: Course | Pathway;
};

interface CartContextType {
  cart: Course[];
  addToCart: (course: Course) => void;
  removeFromCart: (courseId: string) => void;
  isInCart: (courseId: string) => boolean;
  clearCart: () => void;
  couponCode: string;
  discountPercent: number;
  applyCoupon: (code: string) => { success: boolean; message: string; discount: number };
  removeCoupon: () => void;
  isCheckoutOpen: boolean;
  activeCheckout: CheckoutTarget | null;
  openCheckout: (target: CheckoutTarget) => void;
  closeCheckout: () => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType>({
  cart: [],
  addToCart: () => {},
  removeFromCart: () => {},
  isInCart: () => false,
  clearCart: () => {},
  couponCode: '',
  discountPercent: 0,
  applyCoupon: () => ({ success: false, message: '', discount: 0 }),
  removeCoupon: () => {},
  isCheckoutOpen: false,
  activeCheckout: null,
  openCheckout: () => {},
  closeCheckout: () => {},
  isCartDrawerOpen: false,
  setIsCartDrawerOpen: () => {},
});

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<Course[]>(() => {
    try {
      const saved = localStorage.getItem('skillora_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [couponCode, setCouponCode] = useState<string>('SKILLORA20');
  const [discountPercent, setDiscountPercent] = useState<number>(20);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeCheckout, setActiveCheckout] = useState<CheckoutTarget | null>(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('skillora_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (course: Course) => {
    setCart((prev) => {
      if (prev.some((c) => c.id === course.id)) return prev;
      return [...prev, course];
    });
    setIsCartDrawerOpen(true);
  };

  const removeFromCart = (courseId: string) => {
    setCart((prev) => prev.filter((c) => c.id !== courseId));
  };

  const isInCart = (courseId: string) => {
    return cart.some((c) => c.id === courseId);
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'SKILLORA20') {
      setCouponCode('SKILLORA20');
      setDiscountPercent(20);
      return { success: true, message: '20% Special Launch Discount Applied!', discount: 20 };
    } else if (clean === 'WELCOME50') {
      setCouponCode('WELCOME50');
      setDiscountPercent(50);
      return { success: true, message: '50% First-Time Learner Discount Applied!', discount: 50 };
    } else if (clean === 'CREATOR97') {
      setCouponCode('CREATOR97');
      setDiscountPercent(15);
      return { success: true, message: '15% Creator Referral Discount Applied!', discount: 15 };
    } else {
      return { success: false, message: 'Invalid or expired promotional code', discount: 0 };
    }
  };

  const removeCoupon = () => {
    setCouponCode('');
    setDiscountPercent(0);
  };

  const openCheckout = (target: CheckoutTarget) => {
    setActiveCheckout(target);
    setIsCheckoutOpen(true);
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    setActiveCheckout(null);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        isInCart,
        clearCart,
        couponCode,
        discountPercent,
        applyCoupon,
        removeCoupon,
        isCheckoutOpen,
        activeCheckout,
        openCheckout,
        closeCheckout,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
