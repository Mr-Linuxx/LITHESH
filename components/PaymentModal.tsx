
import React, { useState, useEffect, useRef } from 'react';
import { CartItem, Order, Currency } from '../types';

interface PaymentModalProps {
  onClose: () => void;
  onSuccess: (order: Order) => void;
  cartItems: CartItem[];
  currency: Currency;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ onClose, onSuccess, cartItems, currency }) => {
  const [step, setStep] = useState<'methods' | 'otp' | 'confirm'>('methods');
  const [otpValues, setOtpValues] = useState(['', '', '', '']);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [timer, setTimer] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showSMS, setShowSMS] = useState(false);
  const [transactionId] = useState(`NEX-TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`);

  const inputRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

  const rawSubtotal = cartItems.reduce((acc, item) => acc + ((item.discountPrice || item.price) * item.quantity), 0);
  const discount = rawSubtotal > 10000 ? rawSubtotal * 0.1 : 0;
  const total = (rawSubtotal - discount) * currency.rate;

  useEffect(() => {
    let interval: number;
    if (step === 'otp' && timer > 0) {
      interval = window.setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const sendOtp = () => {
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(code);
    setTimer(60);
    setOtpValues(['', '', '', '']);
    setShowSMS(true);
    setTimeout(() => setShowSMS(false), 8000); // Hide SMS after 8s
  };

  const handleOtpChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otpValues];
    newOtp[index] = value.substring(value.length - 1);
    setOtpValues(newOtp);
    if (value && index < 3) inputRefs[index + 1].current?.focus();
  };

  const verifyPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpValues.join('') === generatedOtp) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setStep('confirm');
      }, 1500);
    } else {
      setError('Invalid code.');
      setOtpValues(['', '', '', '']);
    }
  };

  const completeOrder = () => {
    const order: Order = {
      id: Date.now().toString(),
      items: [...cartItems],
      total: total,
      currency: currency.code,
      date: new Date().toISOString(),
      status: 'Processing',
      transactionId: transactionId
    };
    onSuccess(order);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-900/90 backdrop-blur-md animate-fadeIn">
      {/* MOCK SMS NOTIFICATION */}
      <div className={`fixed top-4 left-1/2 -translate-x-1/2 z-[300] w-[320px] bg-white/95 backdrop-blur shadow-2xl rounded-2xl p-4 border border-slate-200 transition-all duration-500 flex gap-4 items-start ${showSMS ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0 pointer-events-none'}`}>
        <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white shrink-0">💬</div>
        <div>
           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-0.5">Nexus Secure SMS</p>
           <p className="text-sm font-medium text-slate-800">Your security code for transaction {transactionId.slice(-4)} is: <span className="text-blue-600 font-black text-lg">{generatedOtp}</span></p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden relative mx-4 border dark:border-slate-700">
        {step === 'methods' && (
          <div className="p-8">
            <h2 className="text-2xl font-bold mb-4 dark:text-white">Transaction Security</h2>
            <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl mb-6 text-[10px] font-mono text-slate-400 break-all">
               STRICT_VALIDATION: {transactionId}
            </div>
            <button 
              onClick={() => { setStep('otp'); sendOtp(); }}
              className="w-full bg-orange-500 text-white font-black py-4 rounded-2xl"
            >
              Verify & Pay {currency.symbol}{total.toLocaleString()}
            </button>
          </div>
        )}

        {step === 'otp' && (
          <div className="p-8 text-center">
             <h2 className="text-2xl font-bold mb-2 dark:text-white">Identity Check</h2>
             <p className="text-sm text-slate-500 mb-8">Enter the code sent to your mobile device.</p>
             <form onSubmit={verifyPayment} className="space-y-8">
                <div className="flex justify-center gap-3">
                   {otpValues.map((v, i) => (
                     <input key={i} ref={inputRefs[i]} type="text" maxLength={1} value={v} onChange={(e) => handleOtpChange(i, e.target.value)} className="w-12 h-14 text-center text-2xl font-bold bg-slate-100 dark:bg-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-orange-500" />
                   ))}
                </div>
                {error && <p className="text-red-500 text-xs">{error}</p>}
                <button type="submit" disabled={isLoading} className="w-full bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-bold py-4 rounded-2xl">
                   {isLoading ? 'Encrypting...' : 'Authorize Transaction'}
                </button>
             </form>
          </div>
        )}

        {step === 'confirm' && (
          <div className="p-8 text-center animate-fadeIn">
             <div className="text-5xl mb-4 text-green-500">✅</div>
             <h2 className="text-2xl font-bold mb-2">Order Confirmed</h2>
             <p className="text-sm text-slate-500 mb-6">Txn ID: {transactionId}</p>
             <button onClick={completeOrder} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold">Done</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;
