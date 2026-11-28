import React, { useState } from 'react';
import { Lock, Mail, Tractor } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (email: string) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('farmer@gopala.app');
  const [password, setPassword] = useState('password');
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Enter email');
      return;
    }
    if (!password.trim()) {
      setError('Enter password');
      return;
    }
    setError('');
    onLogin(email.trim());
  };

  return (
    <div className="min-h-screen bg-[#f5f7f5] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-lg border border-green-100 p-8">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-[#2E7D32]/10 flex items-center justify-center mb-4">
            <Tractor className="w-11 h-11 text-[#2E7D32]" />
          </div>
          <p className="text-sm font-medium text-gray-500">moo-nitors</p>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Gopala</h1>
          <p className="text-sm text-gray-500 mt-1">Smart Cattle Monitoring</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="farmer@gopala.app"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-red-600 font-medium">{error}</p>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white font-semibold text-sm transition-colors cursor-pointer shadow-sm"
          >
            {isSignUp ? 'Create Account' : 'Login'}
          </button>
        </form>

        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={() => {
              setIsSignUp((v) => !v);
              setError('');
            }}
            className="text-sm font-medium text-[#2E7D32] hover:underline cursor-pointer"
          >
            {isSignUp ? 'Already have an account? Login' : 'Create Account'}
          </button>
        </div>
      </div>
    </div>
  );
};
