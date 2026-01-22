
import React from 'react';
import { Product } from '../types';

interface GiftCardPageProps {
  onAddToCart: (p: Product) => void;
}

const GIFT_CARDS: Product[] = [
  {
    id: 'gc_1',
    name: 'Nexus Bronze Gift Card',
    price: 1000.00,
    description: 'Perfect for small surprises. Can be used across all categories.',
    category: 'Gift Cards',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80',
    rating: 4.9,
    reviewsCount: 1200,
    sellerId: 'nexus',
    stock: 999
  },
  {
    id: 'gc_2',
    name: 'Nexus Silver Gift Card',
    price: 5000.00,
    description: 'Elevate the experience with our Silver card. Premium packaging included.',
    category: 'Gift Cards',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80',
    rating: 5.0,
    reviewsCount: 850,
    sellerId: 'nexus',
    stock: 999
  },
  {
    id: 'gc_3',
    name: 'Nexus Gold Gift Card',
    price: 10000.00,
    description: 'The ultimate gift. Includes 10% instant discount logic for high-value shoppers!',
    category: 'Gift Cards',
    image: 'https://images.unsplash.com/photo-1621243804936-775306a8f2e3?w=800&q=80',
    rating: 5.0,
    reviewsCount: 340,
    sellerId: 'nexus',
    stock: 999
  }
];

const GiftCardPage: React.FC<GiftCardPageProps> = ({ onAddToCart }) => {
  return (
    <div className="animate-fadeIn">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-10 text-white mb-10 relative overflow-hidden shadow-2xl">
        <div className="z-10 relative">
          <h1 className="text-5xl font-black mb-4">Nexus Gift Store</h1>
          <p className="text-xl opacity-90 mb-6 max-w-xl">Share the future of shopping. Purchase any gift card above ₹10,000 and unlock a 10% instant checkout discount!</p>
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm font-bold backdrop-blur-md">
             🎉 Special Offer: Shop > ₹10,000 for 10% OFF
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {GIFT_CARDS.map(card => (
          <div key={card.id} className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg border dark:border-slate-700 flex flex-col hover:scale-[1.02] transition-transform duration-300">
            <div className="h-48">
              <img src={card.image} alt={card.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold mb-2">{card.name}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 flex-grow">{card.description}</p>
              <div className="text-3xl font-black mb-4">₹{card.price.toLocaleString('en-IN')}</div>
              <button 
                onClick={() => onAddToCart(card)}
                className="w-full bg-slate-900 dark:bg-slate-100 dark:text-slate-900 text-white font-bold py-3 rounded-xl hover:opacity-90 transition-all"
              >
                Purchase Card
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GiftCardPage;
