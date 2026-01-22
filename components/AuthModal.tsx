
import React, { useState, useEffect, useRef } from 'react';
import { User, UserAccount } from '../types';

interface AuthModalProps {
  onClose: () => void;
  onSuccess: (user: User) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onSuccess }) => {
  const [view, setView] = useState<'signin' | 'register' | 'otp'>('signin');
  const [formData, setFormData] = useState({ email: '', password: '', name: '', contact: '' });
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) return;
    
    setIsLoading(true);
    setTimeout(() => {
      // Simulate checking against database
      if (formData.email === 'user@nexus.com' && formData.password === 'password') {
        onSuccess({ id: '1', name: 'Demo User', email: formData.email, isSeller: false });
      } else {
        const newAttempts = attempts + 1;
        setAttempts(newAttempts);
        setError(`Invalid credentials. ${3 - newAttempts} attempts remaining.`);
        if (newAttempts >= 3) {
          setIsLocked(true);
          setError("Account locked for 60 seconds due to multiple failed attempts.");
          setTimeout(() => { setIsLocked(false); setAttempts(0); setError(''); }, 60000);
        }
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-slate-800 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border dark:border-white/10 relative p-8">
        <h2 className="text-2xl font-bold mb-6">{isLocked ? '⛔ Account Locked' : 'Secure Sign In'}</h2>
        {error && <div className="mb-4 p-3 bg-red-50 text-red-600 text-xs rounded-lg">{error}</div>}
        
        <form onSubmit={handleSignIn} className="space-y-4">
          <input 
            type="email" 
            placeholder="Email" 
            disabled={isLocked}
            className="w-full p-4 rounded-xl border dark:bg-slate-700 dark:border-slate-600 outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50"
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
          <input 
            type="password" 
            placeholder="Password" 
            disabled={isLocked}
            className="w-full p-4 rounded-xl border dark:bg-slate-700 dark:border-slate-600 outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50"
            onChange={e => setFormData({...formData, password: e.target.value})}
          />
          <button 
            type="submit" 
            disabled={isLocked || isLoading}
            className="w-full bg-orange-500 text-white font-bold py-4 rounded-xl disabled:grayscale"
          >
            {isLoading ? 'Verifying...' : 'Sign In'}
          </button>
        </form>
        <button onClick={onClose} className="mt-4 text-xs text-slate-400 hover:text-slate-600 w-full text-center">✕ Close</button>
      </div>
    </div>
  );
};

export default AuthModal;
