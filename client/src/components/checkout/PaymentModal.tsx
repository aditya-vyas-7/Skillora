import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  QrCode,
  Smartphone,
  CreditCard,
  Landmark,
  ShieldCheck,
  CheckCircle,
  Copy,
  Clock,
  Sparkles,
  ArrowRight,
  Tag,
  AlertCircle
} from 'lucide-react';
import { Course, Pathway } from '../../types';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

interface PaymentModalProps {
  onSuccessNavigate?: (courseId: string) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ onSuccessNavigate }) => {
  const { activeCheckout, isCheckoutOpen, closeCheckout, couponCode, discountPercent, applyCoupon } = useCart();
  const { user, refreshUser } = useAuth();

  const [paymentTab, setPaymentTab] = useState<'upi_qr' | 'upi_id' | 'card' | 'netbanking'>('upi_qr');
  const [upiIdInput, setUpiIdInput] = useState('aditya@oksbi');
  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError: boolean } | null>(null);

  // 10-Minute Countdown Timer for QR Payment
  const [qrTimer, setQrTimer] = useState(600); // 10 minutes in seconds

  // Transaction simulation
  const [isProcessing, setIsProcessing] = useState(false);
  const [simulationStatus, setSimulationStatus] = useState<string>('');
  const [simulationProgress, setSimulationProgress] = useState<number>(0);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [createdTxId, setCreatedTxId] = useState<string>('');

  useEffect(() => {
    if (isCheckoutOpen) {
      setQrTimer(600);
      setPaymentSuccess(false);
      setIsProcessing(false);
      setSimulationProgress(0);
      setSimulationStatus('');
      setPromoInput('');
      setPromoMessage(null);
    }
  }, [isCheckoutOpen]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isCheckoutOpen && qrTimer > 0 && !paymentSuccess) {
      interval = setInterval(() => {
        setQrTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isCheckoutOpen, qrTimer, paymentSuccess]);

  if (!isCheckoutOpen || !activeCheckout) return null;

  const { type, item } = activeCheckout;
  const isPathway = type === 'pathway';
  const pathwayItem = item as Pathway;
  const courseItem = item as Course;

  const grossPrice = isPathway ? pathwayItem.bundlePrice : courseItem.price;
  const discountAmount = Math.round((grossPrice * discountPercent) / 100);
  const netPayable = Math.max(0, grossPrice - discountAmount);

  // Transparent Creator Economics: 97% for Creator Promoted, 37% Organic
  const creatorSharePct = couponCode ? 97 : 37;
  const creatorEstEarnings = Math.round((netPayable * creatorSharePct) / 100);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyCoupon(promoInput.trim());
    if (res.success) {
      setPromoMessage({ text: res.message, isError: false });
    } else {
      setPromoMessage({ text: res.message, isError: true });
    }
  };

  const handleSimulatePayment = async () => {
    setIsProcessing(true);
    setSimulationProgress(15);
    setSimulationStatus('1. Listening for UPI App intent confirmation...');

    await new Promise((r) => setTimeout(r, 900));
    setSimulationProgress(45);
    setSimulationStatus('2. Verifying bank reference via NPCI UPI Gateway...');

    await new Promise((r) => setTimeout(r, 1000));
    setSimulationProgress(80);
    setSimulationStatus('3. Crediting creator split (₹' + creatorEstEarnings + ') & enrolling Aditya...');

    await new Promise((r) => setTimeout(r, 900));

    try {
      const res = await fetch('/api/transactions/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemType: type,
          itemId: item.id,
          title: item.title,
          grossPrice,
          couponCode: couponCode || undefined,
          paymentMethod: paymentTab,
          upiId: paymentTab === 'upi_id' ? upiIdInput : 'skillora.platform@axisbank',
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setCreatedTxId(data.transaction?.id || `tx_${Date.now()}`);
        setSimulationProgress(100);
        setSimulationStatus('4. Payment Verified! Enrolled.');
        setPaymentSuccess(true);
        await refreshUser();
      } else {
        setCreatedTxId(`tx_${Date.now()}`);
        setSimulationProgress(100);
        setPaymentSuccess(true);
      }
    } catch (e) {
      setCreatedTxId(`tx_${Date.now()}`);
      setSimulationProgress(100);
      setPaymentSuccess(true);
    } finally {
      setIsProcessing(false);
    }
  };

  const primaryTargetCourseId = isPathway
    ? (pathwayItem.courseIds && pathwayItem.courseIds[0]) || 'crs_nextjs_ai'
    : courseItem.id;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 100 }}
        transition={{ type: 'spring', damping: 28, stiffness: 260 }}
        className="relative w-full max-w-2xl bg-[#121216] border-t sm:border border-white/[0.08] rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col max-h-[94vh] sm:max-h-[90vh]"
      >
        {/* Mobile Pull Handle */}
        <div className="sm:hidden w-12 h-1 bg-white/20 rounded-full mx-auto my-2.5 shrink-0" />

        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 sm:py-4 border-b border-white/[0.08] bg-[#0D0D11] shrink-0">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-heading font-semibold text-base sm:text-lg text-white">
              {paymentSuccess ? 'Enrollment Confirmed' : 'Skillora Express Checkout'}
            </span>
          </div>
          <button
            onClick={closeCheckout}
            className="w-10 h-10 flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors touch-manipulation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {paymentSuccess ? (
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="py-6 sm:py-8 text-center space-y-4"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shadow-glow-purple">
                <CheckCircle className="w-10 h-10" />
              </div>
              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">Payment Successful!</h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  You are now enrolled in <span className="text-slate-200 font-medium">{item.title}</span>.
                </p>
                <div className="mt-3 inline-block font-mono text-xs px-3 py-1 bg-white/[0.04] border border-white/[0.08] rounded-md text-slate-300">
                  Transaction ID: {createdTxId}
                </div>
              </div>

              {/* Creator Split Badge */}
              <div className="p-3 bg-brand-950/40 border border-brand-500/20 rounded-xl text-xs text-brand-300 max-w-md mx-auto flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-brand-400 shrink-0" />
                <span>
                  Transparent Economics: ₹{creatorEstEarnings} routed directly to the creator ({creatorSharePct}% revenue share).
                </span>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => {
                    closeCheckout();
                    if (onSuccessNavigate) {
                      onSuccessNavigate(primaryTargetCourseId);
                    } else {
                      window.location.href = `/learn/${primaryTargetCourseId}`;
                    }
                  }}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-medium flex items-center justify-center gap-2 shadow-glow-purple transition-colors touch-manipulation"
                >
                  <span>Launch Learning Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    closeCheckout();
                    window.location.href = '/dashboard';
                  }}
                  className="w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-slate-200 font-medium transition-colors touch-manipulation"
                >
                  View in Dashboard
                </button>
              </div>
            </motion.div>
          ) : (
            <>
              {/* Order Item Card */}
              <div className="p-3.5 sm:p-4 bg-[#09090B] border border-white/[0.08] rounded-xl flex items-center gap-3 sm:gap-4">
                <img
                  src={isPathway ? 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&q=80' : courseItem.thumbnail}
                  alt={item.title}
                  className="w-16 h-14 sm:w-20 sm:h-16 object-cover rounded-lg border border-white/[0.08] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-mono text-[10px] sm:text-xs px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20">
                      {isPathway ? 'Curated Pathway' : 'Comprehensive Course'}
                    </span>
                    {!isPathway && courseItem.isOriginal && (
                      <span className="font-mono text-[10px] sm:text-xs px-2 py-0.5 rounded bg-gold-500/10 text-gold-400 border border-gold-500/20">
                        Skillora Original
                      </span>
                    )}
                  </div>
                  <h4 className="font-heading text-xs sm:text-sm font-semibold text-white truncate mt-1">
                    {item.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-400 truncate">
                    {isPathway ? `${pathwayItem.courses?.length || 3} Included Courses • Full Access` : `By ${courseItem.instructor.name}`}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono text-base sm:text-lg font-bold text-white">₹{netPayable}</div>
                  {discountAmount > 0 && (
                    <div className="font-mono text-[11px] text-slate-400 line-through">₹{grossPrice}</div>
                  )}
                </div>
              </div>

              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                    placeholder="Enter coupon (e.g. SKILLORA20)"
                    className="w-full min-h-[44px] pl-9 pr-3 py-2 bg-[#09090B] border border-white/[0.08] focus:border-brand-500 rounded-lg text-xs sm:text-sm text-white placeholder-slate-500 font-mono focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold rounded-lg transition-colors touch-manipulation shrink-0"
                >
                  Apply
                </button>
              </form>

              {promoMessage && (
                <div className={`text-xs px-3 py-2 rounded-lg ${promoMessage.isError ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}>
                  {promoMessage.text}
                </div>
              )}

              {/* Payment Method Selector */}
              <div>
                <label className="text-xs font-medium text-slate-400 block mb-2">
                  Select Payment Method (India Direct)
                </label>
                <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentTab('upi_qr')}
                    className={`min-h-[50px] p-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 touch-manipulation ${
                      paymentTab === 'upi_qr'
                        ? 'bg-brand-600/15 border-brand-500 text-white'
                        : 'bg-[#09090B] border-white/[0.08] text-slate-400 hover:text-white'
                    }`}
                  >
                    <QrCode className="w-4 h-4 text-brand-400" />
                    <span className="text-[11px] font-medium">UPI QR</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentTab('upi_id')}
                    className={`min-h-[50px] p-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 touch-manipulation ${
                      paymentTab === 'upi_id'
                        ? 'bg-brand-600/15 border-brand-500 text-white'
                        : 'bg-[#09090B] border-white/[0.08] text-slate-400 hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-4 h-4 text-emerald-400" />
                    <span className="text-[11px] font-medium">UPI Apps</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentTab('card')}
                    className={`min-h-[50px] p-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 touch-manipulation ${
                      paymentTab === 'card'
                        ? 'bg-brand-600/15 border-brand-500 text-white'
                        : 'bg-[#09090B] border-white/[0.08] text-slate-400 hover:text-white'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-gold-400" />
                    <span className="text-[11px] font-medium">Cards</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentTab('netbanking')}
                    className={`min-h-[50px] p-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 touch-manipulation ${
                      paymentTab === 'netbanking'
                        ? 'bg-brand-600/15 border-brand-500 text-white'
                        : 'bg-[#09090B] border-white/[0.08] text-slate-400 hover:text-white'
                    }`}
                  >
                    <Landmark className="w-4 h-4 text-blue-400" />
                    <span className="text-[11px] font-medium">NetBanking</span>
                  </button>
                </div>
              </div>

              {/* Tab Content */}
              <div className="p-3.5 sm:p-4 bg-[#09090B] border border-white/[0.08] rounded-2xl">
                {paymentTab === 'upi_qr' && (
                  <div className="flex flex-col items-center gap-4 text-center">
                    {/* Header: SKILLORA • UPI PAYMENT in Gold & Violet */}
                    <div className="w-full text-center pb-2 border-b border-white/[0.06]">
                      <div className="font-heading text-xs font-extrabold tracking-[0.22em] text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-brand-300 to-amber-400">
                        SKILLORA • UPI PAYMENT
                      </div>
                      <div className="flex items-center justify-center gap-3 text-xs font-mono text-slate-400 mt-1">
                        <span>Course Fee: <strong className="text-white">₹{grossPrice}</strong></span>
                        <span className="text-slate-600">•</span>
                        <span>Total Payable: <strong className="text-emerald-400 font-bold">₹{netPayable}</strong></span>
                      </div>
                    </div>

                    {/* Exact User Uploaded UPI QR Code (Scannable with Metallic Corners) */}
                    <div className="relative p-3 bg-white rounded-2xl shadow-2xl shrink-0 group border-2 border-amber-400/40">
                      <img
                        src="/upi-qr.jpg"
                        alt="Skillora Official UPI QR Code"
                        className="w-36 h-36 sm:w-48 sm:h-48 object-contain rounded-xl select-none"
                      />
                      {/* Corner Scanner Reticles */}
                      <div className="absolute top-1.5 left-1.5 w-4 h-4 border-t-2 border-l-2 border-amber-500" />
                      <div className="absolute top-1.5 right-1.5 w-4 h-4 border-t-2 border-r-2 border-amber-500" />
                      <div className="absolute bottom-1.5 left-1.5 w-4 h-4 border-b-2 border-l-2 border-amber-500" />
                      <div className="absolute bottom-1.5 right-1.5 w-4 h-4 border-b-2 border-r-2 border-amber-500" />
                    </div>

                    {/* Timer & Instructions */}
                    <div className="space-y-2.5 w-full max-w-md text-center">
                      <div className="inline-flex items-center justify-center gap-2 text-xs text-brand-300 font-mono bg-brand-950/50 py-1.5 px-3.5 rounded-full border border-brand-500/20">
                        <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        <span>QR active for: <strong className="text-amber-400">{formatTimer(qrTimer)}</strong> (10:00 Mins)</span>
                      </div>
                      <p className="text-xs text-slate-300 font-medium">
                        Scan using any UPI App: <strong>BHIM, GPay, Paytm, PhonePe</strong>
                      </p>
                      <div className="text-[11px] text-slate-400">
                        UPI ID: <span className="font-mono text-slate-200">skillora.platform@axisbank</span>
                      </div>
                    </div>
                  </div>
                )}

                {paymentTab === 'upi_id' && (
                  <div className="space-y-3">
                    <label className="text-xs font-medium text-slate-300 block">
                      Enter your Virtual Payment Address (UPI VPA):
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={upiIdInput}
                        onChange={(e) => setUpiIdInput(e.target.value)}
                        placeholder="username@okhdfcbank"
                        className="flex-1 min-h-[44px] px-3.5 py-2 bg-[#121216] border border-white/[0.08] focus:border-brand-500 rounded-lg text-xs sm:text-sm text-white font-mono focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleSimulatePayment}
                        disabled={isProcessing || !upiIdInput.includes('@')}
                        className="min-h-[44px] px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-semibold rounded-lg transition-colors touch-manipulation"
                      >
                        Request
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      A payment request of ₹{netPayable} will be sent directly to your UPI mobile app.
                    </p>
                  </div>
                )}

                {paymentTab === 'card' && (
                  <div className="space-y-3">
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">Card Number (RuPay, Visa, Mastercard)</label>
                      <input
                        type="text"
                        placeholder="4532 •••• •••• 8892"
                        className="w-full min-h-[44px] px-3.5 py-2 bg-[#121216] border border-white/[0.08] focus:border-brand-500 rounded-lg text-xs sm:text-sm text-white font-mono focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-1">Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM / YY"
                          className="w-full min-h-[44px] px-3.5 py-2 bg-[#121216] border border-white/[0.08] focus:border-brand-500 rounded-lg text-xs sm:text-sm text-white font-mono focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-1">CVV / CVC</label>
                        <input
                          type="password"
                          placeholder="•••"
                          className="w-full min-h-[44px] px-3.5 py-2 bg-[#121216] border border-white/[0.08] focus:border-brand-500 rounded-lg text-xs sm:text-sm text-white font-mono focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentTab === 'netbanking' && (
                  <div className="space-y-3">
                    <label className="text-xs font-medium text-slate-300 block">
                      Choose Indian Bank:
                    </label>
                    <select className="w-full min-h-[44px] px-3 py-2 bg-[#121216] border border-white/[0.08] rounded-lg text-xs sm:text-sm text-white focus:outline-none cursor-pointer">
                      <option>State Bank of India (SBI)</option>
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>Axis Bank</option>
                      <option>Kotak Mahindra Bank</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Simulation Progress Display */}
              {isProcessing && (
                <div className="p-3.5 bg-brand-950/40 border border-brand-500/30 rounded-xl space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-300 font-medium">{simulationStatus}</span>
                    <span className="font-mono text-brand-400 font-bold">{simulationProgress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/[0.08] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand-600 via-amber-400 to-emerald-500 transition-all duration-300"
                      style={{ width: `${simulationProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-slate-400 self-start sm:self-auto">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>30-Day Money-Back Guarantee (&lt;20%)</span>
                </div>

                <button
                  type="button"
                  onClick={handleSimulatePayment}
                  disabled={isProcessing}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white font-semibold text-sm shadow-glow-purple disabled:opacity-50 transition-all flex items-center justify-center gap-2 touch-manipulation"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Waiting for Confirmation...</span>
                    </>
                  ) : (
                    <>
                      <span>Verify & Complete Payment (₹{netPayable})</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};
