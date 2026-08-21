import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X, AlertTriangle } from 'lucide-react';

export function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onClose();
    }, 3200);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const { message, type } = toast;

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />;
      default:
        return <Info className="w-4 h-4 text-cyan-400 shrink-0" />;
    }
  };

  const getStyles = () => {
    switch (type) {
      case 'success':
        return 'bg-emerald-950/80 border-emerald-500/40 text-emerald-200';
      case 'error':
        return 'bg-rose-950/80 border-rose-500/40 text-rose-200';
      case 'warning':
        return 'bg-amber-950/80 border-amber-500/40 text-amber-200';
      default:
        return 'bg-slate-900/90 border-cyan-500/40 text-cyan-200';
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce-in max-w-sm">
      <div
        className={`flex items-center gap-3 p-3.5 px-4 rounded-xl border backdrop-blur-md shadow-2xl ${getStyles()}`}
      >
        {getIcon()}
        <span className="text-xs font-semibold">{message}</span>
        <button
          onClick={onClose}
          className="ml-auto text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
