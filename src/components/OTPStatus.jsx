import React from 'react';
import { Activity, ShieldCheck, Cpu, KeyRound, AlertOctagon, CheckCircle2 } from 'lucide-react';

export function OTPStatus({ status, timeLeft, attemptsLeft, maxAttempts, demoMode }) {
  const getStatusBadge = () => {
    switch (status) {
      case 'idle':
        return { label: 'Ready to Generate', color: 'bg-slate-500/10 text-slate-400 border-slate-700/50' };
      case 'generated':
        return { label: 'Active & Waiting', color: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30' };
      case 'verifying':
        return { label: 'Verifying...', color: 'bg-amber-500/10 text-amber-400 border-amber-500/30' };
      case 'success':
        return { label: 'Verified ✓', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' };
      case 'invalid':
        return { label: 'Invalid Code', color: 'bg-rose-500/10 text-rose-400 border-rose-500/30' };
      case 'expired':
        return { label: 'Expired', color: 'bg-rose-500/10 text-rose-400 border-rose-500/30' };
      case 'locked':
        return { label: 'Locked Out', color: 'bg-rose-500/20 text-rose-300 border-rose-500/50' };
      default:
        return { label: 'Unknown', color: 'bg-slate-500/10 text-slate-400' };
    }
  };

  const badge = getStatusBadge();

  return (
    <div className="glass-card rounded-2xl p-5 w-full">
      <div className="flex items-center justify-between border-b border-slate-800/80 light:border-slate-200 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-bold tracking-tight text-slate-200 light:text-slate-800 font-mono uppercase">
            OTP System Status
          </h3>
        </div>
        <span
          className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${badge.color}`}
        >
          {badge.label}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Status Item 1: Generated/State */}
        <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800/50 light:bg-slate-100 light:border-slate-200">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 light:text-slate-500 mb-1">
            <KeyRound className="w-3.5 h-3.5 text-cyan-400" />
            <span>State</span>
          </div>
          <span className="text-sm font-bold font-mono text-slate-200 light:text-slate-900 capitalize">
            {status}
          </span>
        </div>

        {/* Status Item 2: Expires */}
        <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800/50 light:bg-slate-100 light:border-slate-200">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 light:text-slate-500 mb-1">
            <Cpu className="w-3.5 h-3.5 text-emerald-400" />
            <span>Time Left</span>
          </div>
          <span className="text-sm font-bold font-mono text-slate-200 light:text-slate-900">
            {status === 'idle' ? '--' : `${timeLeft}s`}
          </span>
        </div>

        {/* Status Item 3: Attempts */}
        <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800/50 light:bg-slate-100 light:border-slate-200">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 light:text-slate-500 mb-1">
            <AlertOctagon className="w-3.5 h-3.5 text-amber-400" />
            <span>Attempts</span>
          </div>
          <span
            className={`text-sm font-bold font-mono ${
              attemptsLeft <= 1 ? 'text-rose-400' : 'text-slate-200 light:text-slate-900'
            }`}
          >
            {attemptsLeft} / {maxAttempts}
          </span>
        </div>

        {/* Status Item 4: Security Engine */}
        <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800/50 light:bg-slate-100 light:border-slate-200">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 light:text-slate-500 mb-1">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>Security</span>
          </div>
          <span className="text-sm font-bold font-mono text-emerald-400">
            Strong (CSPRNG)
          </span>
        </div>
      </div>
    </div>
  );
}
