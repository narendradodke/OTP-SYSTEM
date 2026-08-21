import React, { useRef, useEffect } from 'react';

export function OTPInput({
  digits,
  setDigits,
  onComplete,
  disabled,
  status,
  autoFocus = true,
}) {
  const inputRefs = useRef([]);

  // Auto-focus first input when generated or reset
  useEffect(() => {
    if (autoFocus && !disabled && (status === 'generated' || status === 'invalid')) {
      // Focus first empty box or first box
      const firstEmptyIndex = digits.findIndex((d) => !d);
      const indexToFocus = firstEmptyIndex !== -1 ? firstEmptyIndex : 0;
      if (inputRefs.current[indexToFocus]) {
        inputRefs.current[indexToFocus].focus();
      }
    }
  }, [status, autoFocus, disabled]);

  // Handle digit change
  const handleChange = (e, index) => {
    const value = e.target.value;
    // Allow only numeric digits
    if (value && !/^\d+$/.test(value)) return;

    // Take the last entered character if multiple characters were pasted into single box
    const singleChar = value.slice(-1);

    const newDigits = [...digits];
    newDigits[index] = singleChar;
    setDigits(newDigits);

    // Auto-advance to next input
    if (singleChar && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto trigger completion check if all 6 digits entered
    if (newDigits.every((d) => d !== '') && newDigits.join('').length === 6) {
      onComplete(newDigits);
    }
  };

  // Handle key navigation and backspace
  const handleKeyDown = (e, index) => {
    if (disabled) return;

    if (e.key === 'Backspace') {
      e.preventDefault();
      const newDigits = [...digits];

      if (digits[index]) {
        // Clear current digit
        newDigits[index] = '';
        setDigits(newDigits);
      } else if (index > 0) {
        // Move backward and clear previous box
        newDigits[index - 1] = '';
        setDigits(newDigits);
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle pasting full 6-digit OTP string
  const handlePaste = (e) => {
    e.preventDefault();
    if (disabled) return;

    const pastedData = e.clipboardData.getData('text').trim();
    // Extract first 6 digits from paste buffer
    const numericOnly = pastedData.replace(/\D/g, '').slice(0, 6);

    if (numericOnly.length > 0) {
      const newDigits = [...digits];
      for (let i = 0; i < 6; i++) {
        newDigits[i] = numericOnly[i] || '';
      }
      setDigits(newDigits);

      // Focus appropriate box after paste
      const targetIndex = Math.min(numericOnly.length, 5);
      inputRefs.current[targetIndex]?.focus();

      // Trigger completion if full 6 digits pasted
      if (numericOnly.length === 6) {
        onComplete(newDigits);
      }
    }
  };

  const isInvalid = status === 'invalid';
  const isSuccess = status === 'success';

  return (
    <div className="w-full">
      <label className="block text-xs font-semibold text-slate-400 light:text-slate-600 mb-2 uppercase tracking-wider text-center">
        Enter 6-Digit OTP Code
      </label>

      <div
        className={`flex items-center justify-center gap-2 sm:gap-3 my-3 ${
          isInvalid ? 'animate-shake' : ''
        }`}
        onPaste={handlePaste}
      >
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            disabled={disabled}
            aria-label={`OTP digit ${index + 1}`}
            className={`w-11 h-13 sm:w-14 sm:h-16 text-center text-xl sm:text-2xl font-bold font-mono rounded-xl transition-all duration-200 glass-input ${
              isSuccess
                ? 'border-emerald-500 text-emerald-400 bg-emerald-500/10 shadow-lg shadow-emerald-500/20'
                : isInvalid
                ? 'border-rose-500 text-rose-400 bg-rose-500/10 shadow-lg shadow-rose-500/20'
                : digit
                ? 'border-cyan-500 text-cyan-300 shadow-md shadow-cyan-500/10'
                : 'border-slate-700/60 light:border-slate-300'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-slate-500'}`}
          />
        ))}
      </div>
    </div>
  );
}
