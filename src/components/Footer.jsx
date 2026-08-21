import React from 'react';
import { ShieldCheck, Code2, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full max-w-6xl mx-auto px-4 py-8 mt-12 border-t border-slate-800/60 light:border-slate-200">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 light:text-slate-600">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-cyan-400" />
          <span className="font-mono font-bold text-slate-300 light:text-slate-700">
            SecureOTP Engine
          </span>
          <span>— Portfolio Showcase Project</span>
        </div>

        <div className="flex items-center gap-4 font-mono text-[11px]">
          <span className="flex items-center gap-1">
            <Code2 className="w-3.5 h-3.5 text-emerald-400" /> React + Vite + Web Crypto
          </span>
          <span>•</span>
          <span>Zero Server Dependencies</span>
        </div>
      </div>
    </footer>
  );
}
