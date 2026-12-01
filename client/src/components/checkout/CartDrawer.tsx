import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const CartDrawer: React.FC = () => {
  const { cart, removeFromCart, clearCart, isCartDrawerOpen, setIsCartDrawerOpen, openCheckout, couponCode, discountPercent } = useCart();

  if (!isCartDrawerOpen) return null;

  const totalGross = cart.reduce((acc, c) => acc + c.price, 0);
  const totalDiscount = Math.round((totalGross * discountPercent) / 100);
  const finalTotal = Math.max(0, totalGross - totalDiscount);

  const handleCheckoutAll = () => {
    if (cart.length === 0) return;
    setIsCartDrawerOpen(false);
    // Open checkout for first item or bundle
    openCheckout({
      type: 'course',
      item: cart[0],
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={() => setIsCartDrawerOpen(false)} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10 w-full sm:max-w-md">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full bg-[#121216] border-l border-white/[0.08] text-slate-100 flex flex-col shadow-2xl relative"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/[0.08] flex items-center justify-between bg-[#0D0D11]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-brand-400" />
              <h2 className="font-heading text-lg font-bold text-white">Your Learning Cart</h2>
              <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-300">
                {cart.length}
              </span>
            </div>
            <button
              onClick={() => setIsCartDrawerOpen(false)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="w-16 h-16 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mx-auto text-slate-500">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="text-base font-semibold text-slate-300">Your cart is empty</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Explore practical courses in AI, Design, Finance, and Life Readiness to add to your cart.
                </p>
              </div>
            ) : (
              cart.map((course) => (
                <div
                  key={course.id}
                  className="p-3 bg-[#09090B] border border-white/[0.08] rounded-xl flex items-center gap-3"
                >
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-16 h-14 object-cover rounded-lg border border-white/[0.08] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-semibold text-white truncate">{course.title}</h4>
                    <p className="text-[11px] text-slate-400">{course.instructor.name}</p>
                    <div className="font-mono text-xs font-bold text-brand-400 mt-1">₹{course.price}</div>
                  </div>
                  <button
                    onClick={() => removeFromCart(course.id)}
                    className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-white/[0.08] bg-[#0D0D11] space-y-4">
              <div className="space-y-1.5 text-xs text-slate-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono text-slate-200">₹{totalGross}</span>
                </div>
                {totalDiscount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Coupon ({couponCode})</span>
                    <span className="font-mono">-₹{totalDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/[0.08]">
                  <span>Total Payable</span>
                  <span className="font-mono text-brand-400">₹{finalTotal}</span>
                </div>
              </div>

              <button
                onClick={handleCheckoutAll}
                className="w-full py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold flex items-center justify-center gap-2 shadow-glow-purple transition-all"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  256-Bit SSL Encrypted
                </span>
                <button
                  onClick={clearCart}
                  className="hover:text-red-400 transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
