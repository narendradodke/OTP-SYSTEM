import React from 'react';
import {
  Shield,
  KeyRound,
  Copy,
  Check,
  RotateCcw,
  Mail,
  MessageSquare,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
} from 'lucide-react';
import { OTPInput } from './OTPInput';
import { Timer } from './Timer';

export function OTPCard({
  status,
  otp,
  timeLeft,
  resendCooldown,
  attemptsLeft,
  maxAttempts,
  digits,
  setDigits,
  deliveryMethod,
  setDeliveryMethod,
  demoMode,
  generateNewOtp,
  verifyInput,
  resetOtp,
  copyOtpToClipboard,
}) {
  const isIdle = status === 'idle';
  const isSuccess = status === 'success';
  const isInvalid = status === 'invalid';
  const isExpired = status === 'expired';
  const isLocked = status === 'locked';
  const isVerifying = status === 'verifying';

  // Mask recipient for demo delivery presentation
  const getMaskedRecipient = () => {
    return deliveryMethod === 'email' ? 'y***@gmail.com' : '******4821';
  };

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 w-full max-w-xl mx-auto shadow-2xl relative overflow-hidden transition-all duration-300">
      {/* Background Subtle Accent Lighting Glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Card Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <KeyRound className="w-4 h-4" />
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-100 light:text-slate-900">
              Secure OTP Generator
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600">
            Generate a secure one-time password for verification.
          </p>
        </div>
      </div>

      {/* Delivery Channel Selector */}
      <div className="mb-6 p-3.5 rounded-2xl bg-slate-900/40 border border-slate-800/80 light:bg-slate-100 light:border-slate-200">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-400 light:text-slate-600 uppercase tracking-wider">
            Delivery Channel (Simulation)
          </span>
          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 light:bg-slate-200 light:text-slate-600">
            Demo delivery
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setDeliveryMethod('email')}
            className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border text-xs font-semibold transition-all ${
              deliveryMethod === 'email'
                ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300 shadow-sm'
                : 'bg-slate-800/30 border-slate-700/50 text-slate-400 hover:bg-slate-800/60 light:bg-slate-200/50 light:border-slate-300 light:text-slate-700'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email ({getMaskedRecipient()})</span>
          </button>

          <button
            onClick={() => setDeliveryMethod('sms')}
            className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border text-xs font-semibold transition-all ${
              deliveryMethod === 'sms'
                ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300 shadow-sm'
                : 'bg-slate-800/30 border-slate-700/50 text-slate-400 hover:bg-slate-800/60 light:bg-slate-200/50 light:border-slate-300 light:text-slate-700'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>SMS (******4821)</span>
          </button>
        </div>
      </div>

      {/* IDLE STATE: Trigger initial generation */}
      {isIdle && (
        <div className="flex flex-col items-center justify-center py-8 text-center border-2 border-dashed border-slate-800 light:border-slate-300 rounded-2xl p-6">
          <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4 animate-bounce">
            <Sparkles className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-200 light:text-slate-800 mb-1">
            No Active OTP
          </h3>
          <p className="text-xs text-slate-400 light:text-slate-600 max-w-sm mb-6">
            Click below to generate a cryptographically secure 6-digit one-time password valid for 60 seconds.
          </p>

          <button
            onClick={generateNewOtp}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-sm text-slate-900 glass-button-primary flex items-center justify-center gap-2"
          >
            <Shield className="w-4 h-4" />
            <span>Generate OTP</span>
          </button>
        </div>
      )}

      {/* ACTIVE / GENERATED / VERIFYING / INVALID / EXPIRED / LOCKED STATES */}
      {!isIdle && !isSuccess && (
        <div className="flex flex-col gap-6">
          {/* Top Info Bar: OTP Display & Circular Timer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 light:bg-slate-100 light:border-slate-200">
            {/* Generated OTP Display */}
            <div className="flex flex-col items-center sm:items-start">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 light:text-slate-600">
                  {demoMode ? 'Generated OTP (Demo Mode)' : 'OTP Sent to ' + getMaskedRecipient()}
                </span>
                {demoMode ? (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    DEMO MODE
                  </span>
                ) : (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                    PROD MODE
                  </span>
                )}
              </div>

              {/* Staggered Staggering OTP Digits or Masked */}
              {demoMode ? (
                <div className="flex items-center gap-1.5 my-1">
                  {otp ? (
                    otp.split('').map((char, i) => (
                      <span
                        key={`${otp}-${i}`}
                        style={{ animationDelay: `${i * 60}ms` }}
                        className="animate-digit-stagger w-8 h-10 sm:w-10 sm:h-12 flex items-center justify-center text-xl sm:text-2xl font-bold font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 rounded-lg shadow-sm shadow-cyan-500/20"
                      >
                        {char}
                      </span>
                    ))
                  ) : (
                    <span className="text-lg font-mono text-slate-500">------</span>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2 my-1.5 py-1 px-3 rounded-lg bg-slate-800/60 border border-slate-700/50">
                  <EyeOff className="w-4 h-4 text-slate-400" />
                  <span className="text-sm font-mono text-slate-400 tracking-widest">
                    •••••• (Hidden in Prod Mode)
                  </span>
                </div>
              )}

              {/* Copy OTP Button */}
              {demoMode && otp && (
                <button
                  onClick={copyOtpToClipboard}
                  className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy OTP</span>
                </button>
              )}
            </div>

            {/* Circular Timer Component */}
            <Timer timeLeft={timeLeft} maxTime={60} status={status} />
          </div>

          {/* Status Alert Banner */}
          {isInvalid && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2 animate-shake">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <div>
                <span className="font-bold">Invalid OTP!</span> The code entered is incorrect.{' '}
                <span className="underline">Attempts remaining: {attemptsLeft}</span>
              </div>
            </div>
          )}

          {isExpired && (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400" />
                <div>
                  <span className="font-bold">OTP Expired!</span> This code is no longer valid.
                </div>
              </div>
              <button
                onClick={generateNewOtp}
                className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition-colors"
              >
                Regenerate
              </button>
            </div>
          )}

          {isLocked && (
            <div className="p-3.5 rounded-xl bg-rose-500/20 border border-rose-500/50 text-rose-200 text-xs flex items-center gap-2">
              <Lock className="w-4 h-4 shrink-0 text-rose-400" />
              <div>
                <span className="font-bold">Verification Locked!</span> Too many failed attempts. Security lock active.
              </div>
            </div>
          )}

          {/* Interactive 6-Digit Input */}
          <OTPInput
            digits={digits}
            setDigits={setDigits}
            onComplete={verifyInput}
            disabled={isExpired || isLocked || isVerifying}
            status={status}
          />

          {/* Verification & Resend Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            {/* Verify Button */}
            <button
              onClick={() => verifyInput(digits)}
              disabled={
                digits.some((d) => !d) ||
                isExpired ||
                isLocked ||
                isVerifying
              }
              className="w-full sm:w-auto flex-1 py-3 px-6 rounded-xl font-bold text-sm text-slate-900 glass-button-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isVerifying ? (
                <>
                  <span className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></span>
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Verify OTP</span>
                </>
              )}
            </button>

            {/* Resend / Regenerate Button with 30s Cooldown */}
            <button
              onClick={generateNewOtp}
              disabled={resendCooldown > 0 || isVerifying}
              className="w-full sm:w-auto px-5 py-3 rounded-xl font-semibold text-xs text-slate-300 light:text-slate-700 glass-button-secondary border border-slate-700 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <RotateCcw className={`w-3.5 h-3.5 ${resendCooldown > 0 ? 'animate-spin' : ''}`} />
              <span>
                {resendCooldown > 0
                  ? `Resend available in ${resendCooldown}s`
                  : 'Resend OTP'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* SUCCESS STATE UI */}
      {isSuccess && (
        <div className="flex flex-col items-center justify-center py-6 text-center animate-success-bounce">
          <div className="p-4 rounded-full bg-emerald-500/20 border-2 border-emerald-500/40 text-emerald-400 mb-4 animate-pulse-glow">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <h3 className="text-2xl font-bold text-slate-100 light:text-slate-900 mb-2">
            Verification Successful!
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600 max-w-sm mb-6 leading-relaxed">
            Your 6-digit one-time password has been verified successfully. Identity authenticated securely via CSPRNG Web Crypto engine.
          </p>

          <button
            onClick={generateNewOtp}
            className="px-8 py-3.5 rounded-xl font-bold text-sm text-slate-900 glass-button-primary flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Generate New OTP</span>
          </button>
        </div>
      )}
    </div>
  );
}
