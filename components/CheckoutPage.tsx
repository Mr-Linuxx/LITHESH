
import React, { useState } from 'react';
import { CartItem, User } from '../types';

interface CheckoutPageProps {
  items: CartItem[];
  user: User | null;
  onPlaceOrder: () => void;
  onBackToCart: () => void;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ items, user, onPlaceOrder, onBackToCart }) => {
  const [address, setAddress] = useState({
    fullName: user?.name || '',
    street: '123 AI Boulevard',
    city: 'Silicon Valley',
    state: 'CA',
    zip: '94025',
    country: 'USA'
  });

  const subtotal = items.reduce((acc, item) => acc + ((item.discountPrice || item.price) * item.quantity), 0);
  const shipping = 0; // Free Shipping
  const taxRate = 0.12; // 12% GST/Tax
  const estimatedTax = subtotal * taxRate;
  const total = subtotal + shipping + estimatedTax;

  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fadeIn">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Column: Checkout Details */}
        <div className="flex-grow space-y-6 lg:w-2/3">
          <header className="flex items-center justify-between border-b pb-4 mb-6">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Checkout</h1>
            <button 
              onClick={onBackToCart}
              className="text-blue-600 hover:underline text-sm font-medium"
            >
              Back to Cart
            </button>
          </header>

          {/* 1. Shipping Address */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border dark:border-slate-700 overflow-hidden">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <span className="text-slate-400">1</span> Shipping Address
                </h2>
                <button className="text-blue-600 text-sm hover:underline">Change</button>
              </div>
              <div className="text-slate-700 dark:text-slate-300 ml-6">
                <p className="font-bold">{address.fullName}</p>
                <p>{address.street}</p>
                <p>{address.city}, {address.state} {address.zip}</p>
                <p>{address.country}</p>
                <button className="mt-2 text-blue-600 text-sm hover:underline">+ Add delivery instructions</button>
              </div>
            </div>
          </section>

          {/* 2. Payment Method */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border dark:border-slate-700 overflow-hidden">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <span className="text-slate-400">2</span> Payment Method
                </h2>
                <button className="text-blue-600 text-sm hover:underline">Change</button>
              </div>
              <div className="ml-6 flex items-center gap-4">
                <div className="bg-slate-100 dark:bg-slate-700 p-2 rounded border dark:border-slate-600">
                  <span className="font-bold text-xs uppercase tracking-widest">Nexus Pay</span>
                </div>
                <div className="text-slate-700 dark:text-slate-300">
                  <p className="font-medium">Ending in 4242</p>
                  <p className="text-xs text-slate-500">Billing address: Same as shipping address</p>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Review Items and Shipping */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border dark:border-slate-700 overflow-hidden">
            <div className="p-6">
              <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
                <span className="text-slate-400">3</span> Review Items & Shipping
              </h2>
              
              <div className="space-y-6 ml-6">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4 border-b dark:border-slate-700 pb-4 last:border-0 last:pb-0">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded border" />
                    <div className="flex-grow">
                      <h4 className="font-bold text-sm line-clamp-1">{item.name}</h4>
                      <p className="text-xs text-orange-600 font-bold mt-1">₹{(item.discountPrice || item.price).toLocaleString('en-IN')}</p>
                      <p className="text-xs text-slate-500 mt-1">Quantity: {item.quantity}</p>
                      <p className="text-xs text-green-700 font-bold mt-1 flex items-center gap-1">
                        <span className="text-lg">✓</span> Delivered by {deliveryDate.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Order Summary (Amazon style sticky) */}
        <div className="lg:w-1/3">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border dark:border-slate-700 p-6 sticky top-28">
            <button 
              onClick={onPlaceOrder}
              className="w-full bg-orange-400 hover:bg-orange-500 text-slate-900 font-bold py-3 rounded-xl shadow-md transition-all active:scale-95 mb-4"
            >
              Place your order
            </button>
            <p className="text-[10px] text-slate-500 text-center mb-6 px-4">
              By placing your order, you agree to NexusMarket's privacy notice and conditions of use.
            </p>

            <div className="border-t dark:border-slate-700 pt-4">
              <h3 className="font-bold text-lg mb-4">Order Summary</h3>
              
              <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Items:</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping & handling:</span>
                  <span className="text-green-700 font-medium">Free</span>
                </div>
                <div className="flex justify-between border-b dark:border-slate-700 pb-2">
                  <span>Estimated Tax:</span>
                  <span>₹{estimatedTax.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                </div>
              </div>

              <div className="flex justify-between text-xl font-bold text-red-700 mt-4">
                <span>Order Total:</span>
                <span>₹{total.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

            <div className="mt-6 bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border dark:border-slate-700">
              <div className="text-xs font-bold text-blue-600 mb-1">How are shipping costs calculated?</div>
              <p className="text-[10px] text-slate-500">Shipping costs for items are calculated based on the weight and dimensions of the package and the delivery method selected.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
