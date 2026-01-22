
import React from 'react';
import { CartItem } from '../types';

interface CartPageProps {
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onCheckout: () => void;
}

const CartPage: React.FC<CartPageProps> = ({ items, onRemove, onUpdateQty, onCheckout }) => {
  const subtotal = items.reduce((acc, item) => acc + ((item.discountPrice || item.price) * item.quantity), 0);
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="bg-white p-12 rounded-xl shadow text-center">
        <h2 className="text-3xl font-bold mb-4">Your Shopping Cart is empty.</h2>
        <p className="text-gray-600 mb-8">Check out today's deals and start shopping!</p>
        <div className="inline-block px-8 py-3 bg-orange-400 rounded-full font-bold cursor-pointer hover:bg-orange-500 transition-colors">
          Browse Products
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3 bg-white p-6 rounded-xl shadow-sm border">
        <h1 className="text-2xl font-bold mb-6 border-b pb-4">Shopping Cart</h1>
        
        <div className="space-y-6">
          {items.map(item => (
            <div key={item.id} className="flex gap-6 border-b pb-6 last:border-0 last:pb-0">
              <div className="w-40 h-40 rounded-lg overflow-hidden border flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-grow space-y-2">
                <div className="flex justify-between">
                  <h3 className="text-lg font-bold hover:text-orange-600 cursor-pointer">{item.name}</h3>
                  <span className="text-xl font-bold">₹{((item.discountPrice || item.price) * item.quantity).toLocaleString('en-IN')}</span>
                </div>
                <p className="text-sm text-green-700 font-medium">In Stock</p>
                <div className="flex items-center gap-4 text-sm mt-4">
                  <div className="flex items-center border rounded-lg bg-gray-50">
                    <button 
                      className="px-3 py-1 hover:bg-gray-200 transition-colors"
                      onClick={() => onUpdateQty(item.id, -1)}
                    >
                      -
                    </button>
                    <span className="px-3 font-bold">{item.quantity}</span>
                    <button 
                      className="px-3 py-1 hover:bg-gray-200 transition-colors"
                      onClick={() => onUpdateQty(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                  <div className="h-4 w-px bg-gray-300" />
                  <button 
                    className="text-blue-600 hover:underline"
                    onClick={() => onRemove(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border h-fit sticky top-28">
        <div className="space-y-4">
          <div className="text-lg">
            Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'}):
            <span className="font-bold block text-2xl mt-1">₹{subtotal.toLocaleString('en-IN')}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <input type="checkbox" id="gift" className="w-4 h-4 text-orange-500 rounded" />
            <label htmlFor="gift">This order contains a gift</label>
          </div>
          
          <button 
            onClick={onCheckout}
            className="w-full bg-orange-400 hover:bg-orange-500 font-bold py-3 rounded-xl shadow-sm transition-all"
          >
            Proceed to Checkout
          </button>
          
          <div className="mt-6">
             <div className="text-xs font-bold text-gray-500 uppercase mb-2">Nexus Protection Plan</div>
             <p className="text-xs text-gray-400">Add 3-year extended warranty for ₹1,499</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
