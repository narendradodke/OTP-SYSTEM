import { useState, useEffect, useCallback, useRef } from 'react';
import {
  generateOTP,
  createExpirationTimestamp,
  isOtpExpired,
  verifyOTP,
} from '../services/otpService';

const OTP_DURATION_SECONDS = 60;
const RESEND_COOLDOWN_SECONDS = 30;
const MAX_ATTEMPTS = 5;

export function useOtp() {
  const [status, setStatus] = useState('idle'); // idle | generated | verifying | success | invalid | expired | locked
  const [otp, setOtp] = useState(null);
  const [expiresAt, setExpiresAt] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [attemptsLeft, setAttemptsLeft] = useState(MAX_ATTEMPTS);
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [deliveryMethod, setDeliveryMethod] = useState('email'); // 'email' | 'sms'
  const [demoMode, setDemoMode] = useState(true);
  const [toast, setToast] = useState(null);

  const timerRef = useRef(null);
  const cooldownRef = useRef(null);

  // Helper to show temporary notification toast
  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  const hideToast = useCallback(() => {
    setToast(null);
  }, []);

  // Clear timers on unmount or reset
  const clearIntervals = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (cooldownRef.current) clearInterval(cooldownRef.current);
  }, []);

  // Handle countdown timer for OTP expiration (60s -> 0s)
  useEffect(() => {
    if ((status === 'generated' || status === 'invalid') && expiresAt) {
      const updateTimer = () => {
        const remaining = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));
        setTimeLeft(remaining);

        if (remaining <= 0) {
          setStatus('expired');
          if (timerRef.current) clearInterval(timerRef.current);
        }
      };

      updateTimer();
      timerRef.current = setInterval(updateTimer, 1000);

      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    }
  }, [status, expiresAt]);

  // Handle resend cooldown timer (30s -> 0s)
  useEffect(() => {
    if (resendCooldown > 0) {
      cooldownRef.current = setInterval(() => {
        setResendCooldown((prev) => {
          if (prev <= 1) {
            if (cooldownRef.current) clearInterval(cooldownRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => {
        if (cooldownRef.current) clearInterval(cooldownRef.current);
      };
    }
  }, [resendCooldown]);

  // Generate new OTP
  const generateNewOtp = useCallback(() => {
    // If locked and cooldown is still active, block regeneration
    if (status === 'locked' && resendCooldown > 0) {
      showToast(`Please wait ${resendCooldown}s before trying again.`, 'warning');
      return;
    }

    try {
      const newOtp = generateOTP();
      const expiration = createExpirationTimestamp(OTP_DURATION_SECONDS);

      setOtp(newOtp);
      setExpiresAt(expiration);
      setTimeLeft(OTP_DURATION_SECONDS);
      setResendCooldown(RESEND_COOLDOWN_SECONDS);
      setAttemptsLeft(MAX_ATTEMPTS);
      setDigits(['', '', '', '', '', '']);
      setStatus('generated');

      showToast('New 6-digit OTP generated securely!', 'success');
    } catch (err) {
      showToast('Failed to generate OTP: ' + err.message, 'error');
    }
  }, [status, resendCooldown, showToast]);

  // Verify full 6-digit OTP input
  const verifyInput = useCallback(
    (inputDigits) => {
      const fullInput = Array.isArray(inputDigits) ? inputDigits.join('') : String(inputDigits);

      if (fullInput.length !== 6) {
        showToast('Please enter a complete 6-digit code.', 'warning');
        return;
      }

      if (status === 'expired') {
        showToast('OTP has expired. Please generate a new one.', 'error');
        return;
      }

      if (status === 'locked' || attemptsLeft <= 0) {
        showToast('Verification locked due to too many failed attempts.', 'error');
        return;
      }

      setStatus('verifying');

      // Brief delay for natural verification feel
      setTimeout(() => {
        const result = verifyOTP(fullInput, otp, expiresAt, attemptsLeft);

        if (result.success) {
          setStatus('success');
          showToast('Verification successful! Access granted.', 'success');
        } else {
          const newAttempts = attemptsLeft - 1;
          setAttemptsLeft(newAttempts);

          if (result.reason === 'expired' || isOtpExpired(expiresAt)) {
            setStatus('expired');
            showToast('OTP has expired.', 'error');
          } else if (newAttempts <= 0 || result.reason === 'locked') {
            setStatus('locked');
            showToast('Too many incorrect attempts. Verification locked!', 'error');
          } else {
            setStatus('invalid');
            showToast(`Incorrect OTP. ${newAttempts} attempt${newAttempts === 1 ? '' : 's'} remaining.`, 'error');
          }
        }
      }, 400);
    },
    [otp, expiresAt, attemptsLeft, status, showToast]
  );

  // Reset entire OTP state to initial
  const resetOtp = useCallback(() => {
    clearIntervals();
    setStatus('idle');
    setOtp(null);
    setExpiresAt(null);
    setTimeLeft(0);
    setResendCooldown(0);
    setAttemptsLeft(MAX_ATTEMPTS);
    setDigits(['', '', '', '', '', '']);
    showToast('OTP system reset.', 'info');
  }, [clearIntervals, showToast]);

  // Copy active OTP to clipboard
  const copyOtpToClipboard = useCallback(async () => {
    if (!otp) {
      showToast('No active OTP to copy.', 'warning');
      return;
    }
    try {
      await navigator.clipboard.writeText(otp);
      showToast('OTP copied to clipboard! ✓', 'success');
    } catch (err) {
      showToast('Failed to copy OTP.', 'error');
    }
  }, [otp, showToast]);

  return {
    status,
    otp,
    timeLeft,
    resendCooldown,
    attemptsLeft,
    maxAttempts: MAX_ATTEMPTS,
    digits,
    setDigits,
    deliveryMethod,
    setDeliveryMethod,
    demoMode,
    setDemoMode,
    toast,
    hideToast,
    generateNewOtp,
    verifyInput,
    resetOtp,
    copyOtpToClipboard,
    showToast,
  };
}
