
import React, { useState } from 'react';
import { ICONS, CATEGORIES } from '../constants';
import { View, User } from '../types';

interface NavbarProps {
  onNavigate: (view: View) => void;
  cartCount: number;
  onSearch: (query: string) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  onAuthClick: () => void;
  currentUser: User | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, cartCount, onSearch, selectedCategory, onCategoryChange, onAuthClick, currentUser, onLogout }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* Top Nav */}
      <div className="bg-slate-900 text-white px-4 py-2 flex items-center justify-between gap-4 border-b border-white/5">
        <div 
          className="text-2xl font-bold cursor-pointer hover:text-orange-400 transition-colors flex items-center shrink-0"
          onClick={() => onNavigate('home')}
        >
          <span className="text-orange-500">Nexus</span>Market
        </div>

        <div className="flex-grow max-w-3xl flex">
          <select 
            className="bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-slate-200 text-sm px-3 rounded-l-md border-r border-gray-300 dark:border-slate-700 outline-none focus:ring-2 focus:ring-orange-500 hidden md:block"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
          <input 
            type="text" 
            placeholder={`Search ${selectedCategory === 'All' ? 'products' : selectedCategory}...`}
            className="w-full px-4 py-2 text-slate-900 dark:text-white dark:bg-slate-700 outline-none focus:ring-2 focus:ring-orange-500 md:rounded-none rounded-l-md"
            onChange={(e) => onSearch(e.target.value)}
          />
          <button className="bg-orange-400 hover:bg-orange-500 px-5 py-2 rounded-r-md transition-colors text-slate-900">
            <ICONS.Search />
          </button>
        </div>

        <div className="flex items-center gap-6 shrink-0">
          <div 
            className="hidden lg:flex flex-col cursor-pointer group"
            onClick={() => onNavigate('studios')}
          >
            <span className="text-xs group-hover:text-orange-400 opacity-70">AI Creation</span>
            <span className="font-bold flex items-center gap-1 group-hover:text-orange-400 transition-colors">
              <ICONS.Sparkles /> Studios
            </span>
          </div>

          <div 
            className="hidden lg:flex flex-col cursor-pointer group"
            onClick={() => onNavigate('maps')}
          >
            <span className="text-xs group-hover:text-blue-400 opacity-70">Store Finder</span>
            <span className="font-bold flex items-center gap-1 group-hover:text-blue-400 transition-colors">
              <ICONS.Pin /> Nearby
            </span>
          </div>

          <div className="relative">
            <div 
              className="flex flex-col cursor-pointer hover:text-orange-400 transition-colors" 
              onClick={() => currentUser ? setShowUserMenu(!showUserMenu) : onAuthClick()}
            >
              <span className="text-xs opacity-70">Hello, {currentUser ? currentUser.name.split(' ')[0] : 'Sign In'}</span>
              <span className="font-bold flex items-center gap-1">Account {currentUser && <span className="text-[10px]">▼</span>}</span>
            </div>

            {showUserMenu && currentUser && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-2xl py-2 border dark:border-slate-700 animate-fadeIn overflow-hidden">
                <div className="px-4 py-2 border-b dark:border-slate-700">
                  <p className="text-xs text-slate-400">Signed in as</p>
                  <p className="font-bold truncate">{currentUser.email}</p>
                </div>
                <button 
                  onClick={() => { onNavigate('home'); setShowUserMenu(false); }}
                  className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  Your Account
                </button>
                <button 
                  onClick={() => { onLogout(); setShowUserMenu(false); }}
                  className="w-full text-left px-4 py-2 text-red-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors font-medium"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>

          <div 
            className="relative cursor-pointer hover:text-orange-400 transition-colors flex items-center gap-1"
            onClick={() => onNavigate('cart')}
          >
            <ICONS.Cart />
            <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-slate-900">
              {cartCount}
            </span>
            <span className="font-bold mt-2 hidden sm:inline">Cart</span>
          </div>
        </div>
      </div>

      {/* Sub Nav */}
      <div className="bg-slate-800 text-white px-4 py-2 flex items-center gap-6 text-sm overflow-x-auto whitespace-nowrap scrollbar-hide">
        <div 
          className="flex items-center gap-1 font-bold cursor-pointer hover:border-white border border-transparent px-2 py-1 transition-all"
          onClick={() => { onNavigate('home'); onCategoryChange('All'); }}
        >
          <span>☰ All Categories</span>
        </div>
        <div className="flex items-center gap-6">
          {['Nexus Studios', 'Local Pickup', 'Todays Deals', 'Gift Cards', 'Sell'].map(item => (
            <div 
              key={item} 
              className="cursor-pointer hover:border-white border border-transparent px-2 py-1 transition-all"
              onClick={() => {
                if (item === 'Sell') onNavigate('sell');
                if (item === 'Nexus Studios') onNavigate('studios');
                if (item === 'Local Pickup') onNavigate('maps');
                if (item === 'Todays Deals') onNavigate('deals');
                if (item === 'Gift Cards') onNavigate('gift-cards');
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
