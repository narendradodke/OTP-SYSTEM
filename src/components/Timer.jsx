import React from 'react';
import { Clock, AlertTriangle } from 'lucide-react';

export function Timer({ timeLeft, maxTime = 60, status }) {
  const isWarning = timeLeft > 0 && timeLeft <= 10;
  const isExpired = status === 'expired' || timeLeft === 0;

  // Format seconds to 00:57 style
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // SVG Circular progress math
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(1, timeLeft / maxTime));
  const strokeDashoffset = circumference - progress * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-900/40 border border-slate-800/80 light:bg-slate-100 light:border-slate-200">
      <div className="relative w-24 h-24 flex items-center justify-center">
        {/* Background Circle */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 90 90">
          <circle
            cx="45"
            cy="45"
            r={radius}
            className="text-slate-800 light:text-slate-200 stroke-current"
            strokeWidth="6"
            fill="transparent"
          />
          {/* Progress Ring */}
          <circle
            cx="45"
            cy="45"
            r={radius}
            className={`stroke-current transition-all duration-1000 ease-linear ${
              isExpired
                ? 'text-rose-500'
                : isWarning
                ? 'text-amber-400'
                : 'text-cyan-400'
            }`}
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>

        {/* Center Countdown Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          {isWarning ? (
            <AlertTriangle className="w-4 h-4 text-amber-400 animate-bounce mb-0.5" />
          ) : (
            <Clock className={`w-3.5 h-3.5 mb-0.5 ${isExpired ? 'text-rose-400' : 'text-cyan-400'}`} />
          )}
          <span
            className={`text-lg font-bold font-mono tracking-tight ${
              isExpired
                ? 'text-rose-400'
                : isWarning
                ? 'text-amber-300 animate-pulse'
                : 'text-slate-100 light:text-slate-900'
            }`}
          >
            {formatTime(timeLeft)}
          </span>
        </div>
      </div>

      <span className="text-[11px] font-medium text-slate-400 light:text-slate-600 mt-1 uppercase tracking-wider">
        {isExpired ? 'OTP Expired' : isWarning ? 'Expiring Soon!' : 'Expires In'}
      </span>
    </div>
  );
}
