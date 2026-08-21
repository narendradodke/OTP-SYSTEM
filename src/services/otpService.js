/**
 * SecureOTP Service
 * Uses Browser Web Crypto API (crypto.getRandomValues) for cryptographically secure OTP generation.
 */

/**
 * Generates a 6-digit numeric OTP with leading zero support using Web Crypto API.
 * @returns {string} Exactly 6 numeric digits (e.g. "004821", "731205")
 */
export function generateOTP() {
  if (!window.crypto || !window.crypto.getRandomValues) {
    throw new Error('Web Crypto API is not supported in this browser environment.');
  }

  // Generate a random unsigned 32-bit integer
  const array = new Uint32Array(1);
  window.crypto.getRandomValues(array);

  // Map to 0 - 999,999 range using modulo
  const randomValue = array[0] % 1000000;

  // Format as string with leading zeros to guarantee 6 digits
  return String(randomValue).padStart(6, '0');
}

/**
 * Validates if the given string is a valid 6-digit OTP format.
 * @param {string} value 
 * @returns {boolean}
 */
export function isValidOTPFormat(value) {
  if (typeof value !== 'string') return false;
  return /^\d{6}$/.test(value.trim());
}

/**
 * Creates an epoch timestamp for expiration.
 * @param {number} seconds - Seconds until expiry (default 60s)
 * @returns {number} Timestamp in milliseconds
 */
export function createExpirationTimestamp(seconds = 60) {
  return Date.now() + seconds * 1000;
}

/**
 * Checks if the OTP expiration timestamp has passed.
 * @param {number|null} expirationTimestamp 
 * @returns {boolean}
 */
export function isOtpExpired(expirationTimestamp) {
  if (!expirationTimestamp) return true;
  return Date.now() >= expirationTimestamp;
}

/**
 * Verifies an entered OTP string against the actual active OTP.
 * @param {string} input - User entered OTP
 * @param {string|null} actualOtp - Active OTP
 * @param {number|null} expirationTime - Expiration timestamp
 * @param {number} attemptsLeft - Current attempts remaining
 * @returns {{ success: boolean, reason: 'verified' | 'invalid' | 'expired' | 'locked' | 'missing' }}
 */
export function verifyOTP(input, actualOtp, expirationTime, attemptsLeft) {
  if (attemptsLeft <= 0) {
    return { success: false, reason: 'locked' };
  }

  if (!actualOtp || !expirationTime) {
    return { success: false, reason: 'missing' };
  }

  if (isOtpExpired(expirationTime)) {
    return { success: false, reason: 'expired' };
  }

  const cleanInput = input.trim();
  const cleanActual = actualOtp.trim();

  if (cleanInput === cleanActual) {
    return { success: true, reason: 'verified' };
  }

  return { success: false, reason: 'invalid' };
}
