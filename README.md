# SecureOTP — Real-Time Cryptographic OTP Generator & Verification System

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Web Crypto API](https://img.shields.io/badge/Web_Crypto-CSPRNG-10B981?logo=lock&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)

A premium, production-grade mini SaaS product showcasing a real-time 6-digit One-Time Password (OTP) generator and verification system built with **React**, **Vite**, **Tailwind CSS**, and the native **Browser Web Crypto API** (`crypto.getRandomValues`).

---

## 🌟 Key Features

- 🔐 **Cryptographically Secure OTP Generation**: Generates uniform 6-digit numeric codes using `window.crypto.getRandomValues(new Uint32Array(1))` instead of insecure `Math.random()`. Supports leading zero codes (e.g. `004821`).
- ⏱️ **60-Second Auto Expiration**: Visual circular progress timer countdown with real-time warning cues when <= 10s remain.
- 🛡️ **5-Attempt Lockout Protection**: Automatically locks verification after 5 consecutive failed attempts to block brute-force attacks.
- 🔄 **30-Second Anti-Spam Cooldown**: Enforces rate limiting on regeneration requests to prevent spam flooding.
- 👁️ **Demo Mode vs Prod Mode Toggle**: Visually displays generated OTP in Demo Mode for testing, while masking/hiding it in Prod Mode.
- 📱 **6-Digit Interactive Input**: Individual input boxes supporting auto-focus, auto-advance, backspace navigation, arrow key traversal, 6-digit paste, and mobile numeric keypads.
- 🌙 **Dark & Light Premium Theme**: Glassmorphism UI with frosted glass backdrops, glow effects, staggered keyframe animations, and persistent theme storage.

---

## 📁 Architecture & Directory Structure

```
src/
├── components/
│   ├── Header.jsx           # Top navigation, status badge, Demo & Theme toggles
│   ├── OTPCard.jsx          # Hero card (generator, copy OTP, delivery channel, actions)
│   ├── OTPInput.jsx         # 6-digit interactive input boxes
│   ├── OTPStatus.jsx        # Telemetry status summary dashboard
│   ├── Timer.jsx            # SVG circular countdown timer with warning states
│   ├── SecurityFeatures.jsx # Trust badges and 3-step workflow guide
│   ├── Footer.jsx           # Clean portfolio showcase footer
│   └── Toast.jsx            # Notification popups
├── hooks/
│   └── useOtp.js            # Unified state machine (idle, generated, verifying, success, invalid, expired, locked)
├── services/
│   └── otpService.js        # Pure Web Crypto generation & validation logic
├── App.jsx                  # Responsive grid layout & theme provider
├── index.css                # Glassmorphism classes, custom keyframe animations, Tailwind import
└── main.jsx                 # React root entry point
```

---

## 🔒 Cryptographic OTP Generation Method

`SecureOTP` avoids non-cryptographic pseudo-random number generators (`Math.random()`) and strictly implements the browser's Web Crypto API:

```javascript
export function generateOTP() {
  const array = new Uint32Array(1);
  window.crypto.getRandomValues(array);
  
  // Modulo 1,000,000 produces range [0, 999999]
  const randomValue = array[0] % 1000000;
  
  // Guarantee exact 6 digits with leading zeros
  return String(randomValue).padStart(6, '0');
}
```

---

## 🚀 Getting Started

### 1. Clone & Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

---

## ⚙️ Configurable Limits

| Parameter | Default Value | Description |
| :--- | :--- | :--- |
| **OTP Length** | `6 digits` | Numeric with leading zeros |
| **Expiry Duration** | `60 seconds` | Time before OTP becomes invalid |
| **Max Attempts** | `5 attempts` | Failed tries allowed before lockout |
| **Resend Cooldown** | `30 seconds` | Delay before requesting a new OTP |

---

## 📄 License

MIT © Portfolio Project
