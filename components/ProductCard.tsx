
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (p: Product) => void;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, onAddToCart }) => {
  const discountPercent = product.discountPrice 
    ? Math.round((1 - (product.discountPrice / product.price)) * 100) 
    : 0;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm hover:shadow-md transition-shadow group overflow-hidden border border-gray-100 dark:border-slate-700 flex flex-col h-full relative">
      {discountPercent > 0 && (
        <div className="absolute top-2 left-2 z-10 bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded shadow-md animate-pulse">
          {discountPercent}% OFF
        </div>
      )}
      
      <div 
        className="aspect-square overflow-hidden cursor-pointer"
        onClick={() => onClick(product)}
      >
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="text-xs text-gray-500 dark:text-slate-400 uppercase tracking-wide mb-1">{product.category}</div>
        <h3 
          className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 hover:text-orange-600 cursor-pointer h-12"
          onClick={() => onClick(product)}
        >
          {product.name}
        </h3>
        
        <div className="flex items-center gap-1 mb-2">
          <div className="flex text-yellow-400">
            {'★'.repeat(Math.floor(product.rating))}
            {product.rating % 1 !== 0 && '½'}
          </div>
          <span className="text-sm text-blue-600 dark:text-blue-400">({product.reviewsCount})</span>
        </div>
        
        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-3">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              <span className="text-sm align-top mr-0.5">₹</span>
              {(product.discountPrice || product.price).toLocaleString('en-IN')}
            </div>
            {product.discountPrice && (
              <div className="text-sm text-gray-400 line-through">
                ₹{product.price.toLocaleString('en-IN')}
              </div>
            )}
          </div>
          
          <button 
            onClick={() => onAddToCart(product)}
            className="w-full bg-orange-400 hover:bg-orange-500 text-slate-900 font-medium py-2 rounded-full shadow-sm active:scale-95 transition-all text-sm"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
