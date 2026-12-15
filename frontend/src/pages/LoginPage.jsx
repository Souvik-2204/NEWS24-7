import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, DEMO_ACCOUNTS } from '../context/AuthContext';
import { Lock, Mail, Key, Sparkles, AlertCircle } from 'lucide-react';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [demoMessage, setDemoMessage] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const pickDemoAccount = (accEmail) => {
    setEmail(accEmail);
    setPassword('password123');
    setDemoMessage(`Populated ${accEmail} with demo password: password123`);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-[#dce3d1] rounded-[2rem] p-8 shadow-xl space-y-6 text-[#152c21]">
        
        <div className="text-center space-y-2">
          <Link to="/" className="inline-block">
            <h2 className="font-sans tracking-[-0.04em] text-3xl font-bold text-[#152c21]">
              NEWS{' '}
              <span className="px-2 py-0.5 rounded-full bg-[#e6eed8] text-[#2c3f1d] text-2xl font-semibold">
                24*7
              </span>
            </h2>
          </Link>
          <p className="text-xs text-[#566355] uppercase tracking-widest font-mono font-bold">
            Accredited Subscriber Sign In
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {demoMessage && (
          <div className="p-3.5 rounded-xl bg-[#eef2e6] border border-[#cfe0b6] text-[#152c21] text-xs flex items-center space-x-2">
            <Sparkles className="w-4 h-4 shrink-0 text-[#4b612e]" />
            <span>{demoMessage}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#152c21] uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@news247.global"
                className="w-full bg-[#f7f8f3] border border-[#dce3d1] focus:border-[#5c723b] text-xs text-[#152c21] rounded-xl pl-10 pr-4 py-3 outline-none transition-colors"
              />
              <Mail className="w-4 h-4 text-[#566355] absolute left-3.5 top-3.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#152c21] uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#f7f8f3] border border-[#dce3d1] focus:border-[#5c723b] text-xs text-[#152c21] rounded-xl pl-10 pr-4 py-3 outline-none transition-colors"
              />
              <Lock className="w-4 h-4 text-[#566355] absolute left-3.5 top-3.5" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-[#152c21] hover:bg-[#224433] text-white font-semibold text-xs uppercase tracking-wider transition-all duration-200 hover:scale-[1.01] shadow-md disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In to NEWS 24*7'}
          </button>
        </form>

        <div className="pt-4 border-t border-[#e9eee0]">
          <p className="text-[11px] font-bold text-[#4b612e] uppercase tracking-wider mb-2 flex items-center space-x-1">
            <Key className="w-3.5 h-3.5 text-[#4b612e]" />
            <span>Instant Demo Login (1-Click)</span>
          </p>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                type="button"
                onClick={() => pickDemoAccount(acc.email)}
                className="p-2.5 rounded-xl bg-[#f7f8f3] hover:bg-[#eef2e6] border border-[#dce3d1] text-left transition-colors"
              >
                <span className="font-bold text-[#152c21] block truncate">{acc.role}</span>
                <span className="text-[10px] text-[#566355] block truncate">{acc.name}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-[#566355]">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#4b612e] hover:underline font-bold">
            Create Reader Account
          </Link>
        </p>

      </div>
    </div>
  );
};
