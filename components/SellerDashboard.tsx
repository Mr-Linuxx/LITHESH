
import React, { useState } from 'react';
import { User, Product } from '../types';
import { CATEGORIES, ICONS } from '../constants';
import { generateProductDescription } from '../services/geminiService';

interface SellerDashboardProps {
  user: User | null;
  onAddProduct: (p: Product) => void;
  onAuthClick: () => void;
}

const SellerDashboard: React.FC<SellerDashboardProps> = ({ user, onAddProduct, onAuthClick }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: CATEGORIES[1],
    price: '',
    stock: '',
    features: '',
    description: '',
    image: ''
  });

  if (!user) {
    return (
      <div className="max-w-xl mx-auto py-20 text-center animate-fadeIn">
        <div className="text-6xl mb-6">🏪</div>
        <h2 className="text-3xl font-bold mb-4">Ready to start selling?</h2>
        <p className="text-slate-500 mb-8">Sign in to your Nexus account to list products and manage your seller dashboard.</p>
        <button 
          onClick={onAuthClick}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 rounded-2xl shadow-xl transition-all active:scale-95"
        >
          Sign In to Seller Central
        </button>
      </div>
    );
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData(prev => ({ ...prev, image: reader.result as string }));
      reader.readAsDataURL(file);
    }
  };

  const handleAIHelp = async () => {
    if (!formData.name || !formData.features) {
      alert("Please provide at least a name and some features for the AI to work with.");
      return;
    }
    setIsGenerating(true);
    const aiDescription = await generateProductDescription(formData.name, formData.category, formData.features);
    setFormData(prev => ({ ...prev, description: aiDescription }));
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalImage = formData.image || `https://picsum.photos/seed/${Math.random()}/600/600`;
    const newProduct: Product = {
      id: Date.now().toString(),
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      category: formData.category,
      image: finalImage,
      rating: 5,
      reviewsCount: 0,
      sellerId: user.id,
      stock: parseInt(formData.stock)
    };
    onAddProduct(newProduct);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 border dark:border-slate-700 animate-fadeIn">
      <div className="flex items-center gap-4 mb-8 border-b dark:border-slate-700 pb-6">
        <div className="bg-orange-100 dark:bg-orange-900/30 p-4 rounded-full text-orange-600 dark:text-orange-400">
          <ICONS.Store />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Seller Dashboard</h1>
          <p className="text-gray-500 dark:text-slate-400">Welcome back, {user.name}. List a new item to the Nexus global market.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">Product Name</label>
            <input 
              type="text" 
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-white"
              placeholder="e.g. Vintage Leather Messenger Bag"
              value={formData.name}
              onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">Category</label>
              <select 
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                value={formData.category}
                onChange={e => setFormData(prev => ({ ...prev, category: e.target.value }))}
              >
                {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">Price (₹)</label>
              <input 
                type="number" 
                step="0.01"
                required
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                placeholder="499.00"
                value={formData.price}
                onChange={e => setFormData(prev => ({ ...prev, price: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">Stock Quantity</label>
            <input 
              type="number" 
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-white"
              placeholder="100"
              value={formData.stock}
              onChange={e => setFormData(prev => ({ ...prev, stock: e.target.value }))}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">Upload Product Image</label>
            <div className="relative h-40 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center bg-slate-50 dark:bg-slate-900 overflow-hidden group">
              {formData.image ? (
                <img src={formData.image} className="w-full h-full object-cover" />
              ) : (
                <div className="text-center p-4">
                  <div className="text-4xl mb-2">📸</div>
                  <p className="text-xs text-slate-400">Drop image here or click to browse</p>
                </div>
              )}
              <input 
                type="file" 
                className="absolute inset-0 opacity-0 cursor-pointer" 
                onChange={handleFileUpload} 
                accept="image/*" 
              />
              {formData.image && (
                <button 
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, image: '' }))}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6 flex flex-col">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-slate-300">AI-Powered Features</label>
              <button 
                type="button"
                onClick={handleAIHelp}
                disabled={isGenerating}
                className="text-xs font-bold flex items-center gap-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-1.5 rounded-full hover:opacity-90 disabled:opacity-50 transition-all shadow-md"
              >
                <ICONS.Sparkles /> {isGenerating ? 'Generating...' : 'Enhance Description'}
              </button>
            </div>
            <textarea 
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none h-24 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
              placeholder="List key features (e.g. Waterproof, 2-year warranty) for AI enhancement..."
              value={formData.features}
              onChange={e => setFormData(prev => ({ ...prev, features: e.target.value }))}
            />
          </div>

          <div className="flex-grow">
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">Full Description</label>
            <textarea 
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none h-[18rem] dark:bg-slate-700 dark:border-slate-600 dark:text-white"
              placeholder="Tell buyers more about your product..."
              value={formData.description}
              onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button 
              type="submit"
              className="flex-grow bg-slate-900 dark:bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-slate-800 dark:hover:bg-orange-600 transition-colors shadow-lg"
            >
              List Product
            </button>
            <button 
              type="button"
              className="px-6 py-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors dark:text-white dark:border-slate-600"
              onClick={() => setFormData({ name: '', category: CATEGORIES[1], price: '', stock: '', features: '', description: '', image: '' })}
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SellerDashboard;
