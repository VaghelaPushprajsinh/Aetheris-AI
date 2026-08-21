import React, { useState } from 'react';
import { X, Sparkles, Lock, Mail, User, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AuthModal({ isOpen, onClose }) {
  const { login, authMode, setAuthMode } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      login(email.trim(), password);
      setSuccessMsg(`Welcome, ${name || email.split('@')[0]}!`);
      setTimeout(() => {
        setSuccessMsg('');
        onClose();
      }, 600);
    }
  };

  const handleQuickDemoLogin = () => {
    login('pushpraj@aetheris.ai', 'password123');
    setSuccessMsg('Logged in as Pushpraj Vaghela (Pro AI Explorer)');
    setTimeout(() => {
      setSuccessMsg('');
      onClose();
    }, 600);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-dark-900 border border-dark-border rounded-3xl w-full max-w-md overflow-hidden shadow-2xl p-6 sm:p-8 relative">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-dark-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Branding */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-glow-cyan mx-auto mb-3 flex items-center justify-center">
            <div className="w-full h-full bg-dark-950 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
          <h3 className="text-xl font-heading font-bold text-white">
            {authMode === 'login' && 'Welcome to Aetheris AI'}
            {authMode === 'signup' && 'Create Your Intelligence Account'}
            {authMode === 'forgot' && 'Reset Account Access'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Access multi-turn AI reasoning, deep research, and private workspaces.
          </p>
        </div>

        {successMsg ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-cyan-400 mx-auto animate-bounce" />
            <p className="text-sm font-semibold text-white">{successMsg}</p>
          </div>
        ) : (
          <>
            {/* Quick Demo Login Option */}
            <button
              type="button"
              onClick={handleQuickDemoLogin}
              className="w-full py-2.5 px-3 rounded-xl bg-dark-850 hover:bg-dark-800 border border-cyan-500/30 text-xs font-semibold text-cyan-300 flex items-center justify-center space-x-2 transition-colors mb-4 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>1-Click Demo Login (Pushpraj Vaghela)</span>
            </button>

            <div className="flex items-center my-3">
              <div className="flex-1 border-t border-dark-border/80" />
              <span className="px-3 text-[10px] text-slate-500 font-mono uppercase">or continue with email</span>
              <div className="flex-1 border-t border-dark-border/80" />
            </div>

            {/* Auth Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              {authMode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Pushpraj Vaghela"
                      className="w-full pl-9 pr-3 py-2.5 bg-dark-850 border border-dark-border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="user@aetheris.ai"
                    className="w-full pl-9 pr-3 py-2.5 bg-dark-850 border border-dark-border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              {authMode !== 'forgot' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-9 pr-3 py-2.5 bg-dark-850 border border-dark-border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-xs shadow-glow-cyan flex items-center justify-center space-x-2 transition-all mt-4"
              >
                <span>
                  {authMode === 'login' && 'Log In to Account'}
                  {authMode === 'signup' && 'Create Free Account'}
                  {authMode === 'forgot' && 'Send Reset Instructions'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Footer Switching */}
            <div className="mt-4 text-center text-xs text-slate-400 space-y-1.5">
              {authMode === 'login' ? (
                <>
                  <p>
                    Don't have an account?{' '}
                    <button
                      type="button"
                      onClick={() => setAuthMode('signup')}
                      className="text-cyan-400 font-semibold hover:underline"
                    >
                      Sign Up
                    </button>
                  </p>
                  <p>
                    <button
                      type="button"
                      onClick={() => setAuthMode('forgot')}
                      className="text-slate-500 hover:text-slate-300 text-[11px]"
                    >
                      Forgot password?
                    </button>
                  </p>
                </>
              ) : (
                <p>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="text-cyan-400 font-semibold hover:underline"
                  >
                    Log In
                  </button>
                </p>
              )}
            </div>
          </>
        )}

      </div>
    </div>
  );
}
