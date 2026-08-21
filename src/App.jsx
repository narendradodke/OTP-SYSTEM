import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { OTPCard } from './components/OTPCard';
import { OTPStatus } from './components/OTPStatus';
import { SecurityFeatures } from './components/SecurityFeatures';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { useOtp } from './hooks/useOtp';

export function App() {
  // Theme state persisted in localStorage
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('secureotp_theme');
    return saved ? saved === 'dark' : true;
  });

  const otpHook = useOtp();

  // Sync theme class to document body
  useEffect(() => {
    localStorage.setItem('secureotp_theme', isDark ? 'dark' : 'light');
    if (isDark) {
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
    }
  }, [isDark]);

  return (
    <div className={`min-h-screen relative overflow-x-hidden flex flex-col justify-between ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900 light'}`}>
      {/* Background Decorative Atmosphere: Glow Orbs & Grid */}
      <div className="fixed inset-0 grid-pattern pointer-events-none opacity-40"></div>
      
      {/* Blurred glowing orbs */}
      <div className="fixed top-10 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="fixed bottom-10 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10">
        {/* Header Bar */}
        <Header
          isDark={isDark}
          setIsDark={setIsDark}
          demoMode={otpHook.demoMode}
          setDemoMode={otpHook.setDemoMode}
          status={otpHook.status}
        />

        {/* Main Content Grid: Two Column on Desktop, Single Column on Mobile */}
        <main className="w-full max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column (5 cols on Desktop): Security Features & Dashboard Telemetry */}
            <div className="lg:col-span-5 flex flex-col gap-6 order-2 lg:order-1">
              <OTPStatus
                status={otpHook.status}
                timeLeft={otpHook.timeLeft}
                attemptsLeft={otpHook.attemptsLeft}
                maxAttempts={otpHook.maxAttempts}
                demoMode={otpHook.demoMode}
              />
              
              <SecurityFeatures />
            </div>

            {/* Right Column (7 cols on Desktop): Hero Card with OTP Generator & Input */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <OTPCard
                status={otpHook.status}
                otp={otpHook.otp}
                timeLeft={otpHook.timeLeft}
                resendCooldown={otpHook.resendCooldown}
                attemptsLeft={otpHook.attemptsLeft}
                maxAttempts={otpHook.maxAttempts}
                digits={otpHook.digits}
                setDigits={otpHook.setDigits}
                deliveryMethod={otpHook.deliveryMethod}
                setDeliveryMethod={otpHook.setDeliveryMethod}
                demoMode={otpHook.demoMode}
                generateNewOtp={otpHook.generateNewOtp}
                verifyInput={otpHook.verifyInput}
                resetOtp={otpHook.resetOtp}
                copyOtpToClipboard={otpHook.copyOtpToClipboard}
              />
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <Footer />

      {/* Toast Notification Container */}
      <Toast toast={otpHook.toast} onClose={otpHook.hideToast} />
    </div>
  );
}

export default App;
