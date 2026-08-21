import React from 'react';
import { Lock, Timer, ShieldAlert, RefreshCw, Smartphone, CheckCircle } from 'lucide-react';

export function SecurityFeatures() {
  const trustBadges = [
    {
      icon: Lock,
      title: 'Cryptographic Generation',
      desc: 'Uses Web Crypto API (crypto.getRandomValues) for CSPRNG randomness.',
      color: 'text-cyan-400',
    },
    {
      icon: Timer,
      title: 'Auto Expiration',
      desc: 'Strict 60-second validity window protects against replay attacks.',
      color: 'text-emerald-400',
    },
    {
      icon: ShieldAlert,
      title: 'Attempt Lockout',
      desc: 'Enforces max 5 failed attempts before temporarily locking verification.',
      color: 'text-amber-400',
    },
    {
      icon: RefreshCw,
      title: 'Cooldown Protection',
      desc: '30-second rate limiting prevents spam and automated floods.',
      color: 'text-indigo-400',
    },
    {
      icon: Smartphone,
      title: 'Mobile Accessible',
      desc: 'Supports mobile numeric keypads, touch targets, and full keyboard flow.',
      color: 'text-cyan-400',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Generate',
      desc: 'Create a cryptographically secure 6-digit one-time password.',
    },
    {
      step: '02',
      title: 'Verify',
      desc: 'Enter the OTP digits into the input fields before the 60s timer expires.',
    },
    {
      step: '03',
      title: 'Protected',
      desc: 'Failed verification attempts are rate-limited and locked automatically.',
    },
  ];

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* 3-Step How It Works Section */}
      <div className="glass-card rounded-2xl p-5">
        <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-400 light:text-slate-600 mb-4">
          How It Works
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="relative p-4 rounded-xl bg-slate-900/40 border border-slate-800/60 light:bg-slate-100 light:border-slate-200 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
                  {item.step}
                </span>
                <span className="w-2 h-2 rounded-full bg-cyan-400/50"></span>
              </div>
              <h4 className="text-sm font-bold text-slate-200 light:text-slate-800 mb-1">
                {item.title}
              </h4>
              <p className="text-xs text-slate-400 light:text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Trust Badges List */}
      <div className="glass-card rounded-2xl p-5">
        <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-400 light:text-slate-600 mb-4">
          Security & Trust Architecture
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {trustBadges.map((badge, index) => {
            const IconComp = badge.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/30 border border-slate-800/50 light:bg-slate-50 light:border-slate-200 transition-all duration-200 hover:border-slate-700/60"
              >
                <div className={`p-2 rounded-lg bg-slate-800/50 border border-slate-700/50 ${badge.color}`}>
                  <IconComp className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200 light:text-slate-800 mb-0.5">
                    {badge.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 light:text-slate-600 leading-tight">
                    {badge.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
