
import React from 'react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onBuyNow: (p: Product) => void;
  onBack: () => void;
  currencySymbol: string;
  currencyRate: number;
  similarProducts: Product[];
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onAddToCart, onBuyNow, onBack, currencySymbol, currencyRate, similarProducts }) => {
  const displayPrice = (price: number) => (price * currencyRate).toLocaleString(undefined, { minimumFractionDigits: 2 });

  return (
    <div className="space-y-12 animate-fadeIn">
      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 transition-colors border dark:border-slate-700">
        <button onClick={onBack} className="text-blue-600 mb-8 flex items-center gap-2 group font-bold">
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="aspect-square rounded-2xl overflow-hidden border bg-white flex items-center justify-center p-8">
            <img src={product.image} className="max-w-full max-h-full object-contain" alt={product.name} />
          </div>

          <div className="space-y-6">
            <h1 className="text-4xl font-black text-slate-900 dark:text-white leading-tight">{product.name}</h1>
            <div className="flex items-center gap-2 text-yellow-400">
               {'★'.repeat(Math.floor(product.rating))} <span className="text-slate-400 text-xs ml-2">({product.reviewsCount} reviews)</span>
            </div>
            
            <div className="py-4 border-y dark:border-slate-700">
               <div className="text-4xl font-black text-red-600">
                  <span className="text-lg align-top mr-1">{currencySymbol}</span>
                  {displayPrice(product.discountPrice || product.price)}
               </div>
               <p className={`text-sm mt-2 font-bold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                 {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Currently Out of Stock'}
               </p>
            </div>

            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{product.description}</p>

            <div className="flex gap-4">
              <button 
                onClick={() => onAddToCart(product)}
                disabled={product.stock <= 0}
                className="flex-1 bg-orange-400 text-slate-900 font-bold py-4 rounded-2xl shadow-lg hover:bg-orange-500 disabled:opacity-50"
              >
                Add to Cart
              </button>
              <button 
                onClick={() => onBuyNow(product)}
                disabled={product.stock <= 0}
                className="flex-1 bg-orange-500 text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-orange-600 disabled:opacity-50"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {similarProducts.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-6 px-2 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-orange-500 rounded-full" />
            Frequently Bought Together
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
             {similarProducts.map(p => (
               <div key={p.id} className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border dark:border-slate-700 hover:shadow-md transition-all group cursor-pointer" onClick={() => window.scrollTo(0,0)}>
                  <div className="aspect-square rounded-xl overflow-hidden mb-3">
                    <img src={p.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <h4 className="font-bold text-sm line-clamp-1">{p.name}</h4>
                  <p className="text-orange-600 font-black mt-1">{currencySymbol}{displayPrice(p.discountPrice || p.price)}</p>
               </div>
             ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
