import React from 'react';
import { ShieldCheck, Moon, Sun, Eye, EyeOff, Lock, Sparkles } from 'lucide-react';

export function Header({ isDark, setIsDark, demoMode, setDemoMode, status }) {
  return (
    <header className="w-full max-w-6xl mx-auto px-4 py-6 flex items-center justify-between border-b border-slate-800/60 light:border-slate-200">
      {/* Brand Logo & Name */}
      <div className="flex items-center gap-3">
        <div className="relative p-2.5 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border border-cyan-500/30 text-cyan-400 shadow-lg shadow-cyan-500/10">
          <ShieldCheck className="w-7 h-7" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-slate-100 light:text-slate-900 font-mono">
              Secure<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">OTP</span>
            </h1>
            <span className="hidden sm:inline-flex items-center gap-1 text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <Lock className="w-3 h-3" /> Web Crypto API
            </span>
          </div>
          <p className="text-xs text-slate-400 light:text-slate-500">
            Real-Time Generator & Verification Engine
          </p>
        </div>
      </div>

      {/* Header Controls: Demo Mode & Theme Toggle */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Demo Mode Badge / Toggle */}
        <button
          onClick={() => setDemoMode(!demoMode)}
          aria-label={demoMode ? 'Disable Demo Mode' : 'Enable Demo Mode'}
          className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl transition-all duration-200 border ${
            demoMode
              ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/25 shadow-sm shadow-cyan-500/10'
              : 'bg-slate-800/50 border-slate-700/50 text-slate-400 hover:bg-slate-800 light:bg-slate-200 light:border-slate-300 light:text-slate-700'
          }`}
          title="Demo Mode toggles visible display of the generated OTP for portfolio demonstration."
        >
          {demoMode ? (
            <>
              <Eye className="w-3.5 h-3.5 text-cyan-400" />
              <span>Demo Mode</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
            </>
          ) : (
            <>
              <EyeOff className="w-3.5 h-3.5 text-slate-400" />
              <span>Prod Mode</span>
            </>
          )}
        </button>

        {/* Dark / Light Theme Toggle */}
        <button
          onClick={() => setIsDark(!isDark)}
          aria-label={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          className="p-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-300 hover:text-white hover:bg-slate-800 light:bg-slate-200/80 light:border-slate-300 light:text-slate-700 light:hover:bg-slate-300 transition-all duration-200"
          title="Toggle Dark / Light Theme"
        >
          {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
        </button>
      </div>
    </header>
  );
}
