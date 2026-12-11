import React, { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Icon, SafeImage } from '../components/UI';
import { useNearby } from '../context/NearbyContext';
import { IMAGES } from '../data/seedData';

export const LoginOnboardingScreen: React.FC = () => {
  const { startSignup, completeLogin, navigate, showToast } = useNearby();

  const [authMode, setAuthMode] = useState<'signup' | 'login'>('signup');
  const [role, setRole] = useState<'personal' | 'shop'>('personal');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');

  const [showEmailDrawer, setShowEmailDrawer] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleOtpAction = () => {
    const digits = phone.replace(/\D/g, '');
    if (!otpSent) {
      if (digits.length < 10) {
        setPhoneError('Please enter a valid 10-digit mobile number.');
        return;
      }
      setPhoneError('');
      setOtpSent(true);
      showToast('OTP sent! Use 123456 in test mode.');
      return;
    }

    if (!/^\d{6}$/.test(otp.trim())) {
      setOtpError('Please enter the 6-digit OTP (e.g. 123456).');
      return;
    }
    setOtpError('');
    if (authMode === 'signup') {
      startSignup({ role, phone: `+91 ${digits}` });
    } else {
      completeLogin();
    }
  };

  const handleEmailSubmit = () => {
    if (email.trim().length < 3 || password.trim().length < 4) {
      setEmailError('Please enter a valid Gmail/username and password (4+ chars).');
      return;
    }
    setEmailError('');
    if (authMode === 'login') {
      completeLogin();
    } else {
      startSignup({ role, email: email.trim(), password: password.trim() });
    }
  };

  return (
    <AppShell hideChrome>
      <div className="min-h-screen w-full max-w-[430px] mx-auto flex flex-col justify-between p-6">
        {/* Brand Hero */}
        <header className="pt-4 flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <SafeImage
              src={IMAGES.logo}
              alt="Nearby Logo"
              className="w-12 h-12 rounded-xl object-cover border border-white/25 shadow-sm"
            />
            <span className="font-headline text-3xl font-bold text-white">Nearby</span>
          </div>
          <h1 className="font-headline text-2xl font-bold text-white leading-snug">
            Local shops, reels & live offers around you.
          </h1>
          <p className="text-xs text-white/80 leading-relaxed">
            One account to explore neighborhood videos, get real-time directions, or run your own
            shop profile.
          </p>
        </header>

        {/* Auth Card */}
        <main className="nearby-card border rounded-2xl p-5 flex flex-col gap-4 my-5 shadow-xl">
          {/* Sign Up vs Log In Mode Tabs */}
          <div className="grid grid-cols-2 gap-1 nearby-card-subtle p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setAuthMode('signup')}
              className={`py-2 rounded-lg font-label text-xs font-semibold transition-all ${
                authMode === 'signup' ? 'nearby-gradient text-white shadow-sm' : 'opacity-75'
              }`}
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('login')}
              className={`py-2 rounded-lg font-label text-xs font-semibold transition-all ${
                authMode === 'login' ? 'nearby-gradient text-white shadow-sm' : 'opacity-75'
              }`}
            >
              Log In
            </button>
          </div>

          {/* Account Intent Switcher */}
          <div className="grid grid-cols-2 gap-1 nearby-card-subtle p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setRole('personal')}
              className={`py-2 rounded-lg font-label text-xs font-semibold transition-all ${
                role === 'personal' ? 'nearby-gradient text-white shadow-sm' : 'opacity-75'
              }`}
            >
              Personal User
            </button>
            <button
              type="button"
              onClick={() => setRole('shop')}
              className={`py-2 rounded-lg font-label text-xs font-semibold transition-all ${
                role === 'shop' ? 'nearby-gradient text-white shadow-sm' : 'opacity-75'
              }`}
            >
              Business
            </button>
          </div>

          {/* Mobile Number OTP Form */}
          <form
            className="flex flex-col gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              handleOtpAction();
            }}
          >
            <div className="flex flex-col gap-1">
              <label htmlFor="phone-input" className="font-label text-xs font-semibold">
                Mobile Number
              </label>
              <div className="flex items-center gap-2 nearby-card-subtle border border-light-outline-variant dark:border-dark-outline-variant rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-brand-orange">
                <span className="font-mono text-xs opacity-75 tabular-nums">+91</span>
                <input
                  id="phone-input"
                  type="tel"
                  maxLength={12}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98765 43210"
                  className="w-full bg-transparent border-0 p-0 text-sm focus:ring-0 focus:outline-none tabular-nums"
                />
              </div>
              {phoneError && <p className="text-xs text-light-error font-medium">{phoneError}</p>}
            </div>

            {otpSent && (
              <div className="flex flex-col gap-1.5 nearby-card-subtle border border-light-outline-variant/60 rounded-xl p-3">
                <div className="flex items-center justify-between">
                  <label htmlFor="otp-input" className="font-label text-xs font-semibold">
                    Enter 6-Digit OTP
                  </label>
                  <span className="text-[11px] text-verified-teal dark:text-dark-primary font-mono font-semibold">
                    Dev Test OTP: 123456
                  </span>
                </div>
                <input
                  id="otp-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  className="w-full nearby-card border border-light-outline-variant rounded-xl px-3 py-2 text-base tracking-widest text-center font-mono tabular-nums focus:ring-2 focus:ring-brand-orange focus:outline-none"
                />
                {otpError && <p className="text-xs text-light-error font-medium">{otpError}</p>}
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 nearby-gradient text-white px-4 py-3 rounded-xl font-label text-sm font-semibold shadow-sm"
            >
              <span>
                {otpSent
                  ? 'Verify OTP & Continue'
                  : role === 'shop'
                  ? 'Register Business with OTP'
                  : 'Send OTP & Continue'}
              </span>
            </button>
          </form>

          <div className="flex items-center gap-2">
            <div className="flex-1 h-px bg-light-outline-variant/60 dark:bg-dark-outline-variant" />
            <span className="text-xs opacity-60">or</span>
            <div className="flex-1 h-px bg-light-outline-variant/60 dark:bg-dark-outline-variant" />
          </div>

          <button
            type="button"
            onClick={() => setShowEmailDrawer((v) => !v)}
            className="w-full inline-flex items-center justify-center gap-2 nearby-card-subtle border border-light-outline-variant dark:border-dark-outline-variant px-4 py-2.5 rounded-xl font-label text-xs font-semibold"
          >
            <Icon name="mail" className="text-[18px]" />
            <span>Continue with Email / Username</span>
          </button>

          {showEmailDrawer && (
            <form
              className="flex flex-col gap-2.5 nearby-card-subtle border border-light-outline-variant/60 rounded-xl p-3"
              onSubmit={(e) => {
                e.preventDefault();
                handleEmailSubmit();
              }}
            >
              <p className="font-headline text-xs font-bold">
                {authMode === 'login' ? 'Log In with Gmail / Email' : 'Sign Up with Gmail / Email'}
              </p>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@gmail.com or @username"
                aria-label="Email or Username"
                className="w-full nearby-card border border-light-outline-variant rounded-xl px-3 py-2 text-xs"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (min 4 chars)"
                aria-label="Password"
                className="w-full nearby-card border border-light-outline-variant rounded-xl px-3 py-2 text-xs"
              />
              {emailError && <p className="text-xs text-light-error font-medium">{emailError}</p>}
              <button
                type="submit"
                className="w-full nearby-gradient text-white py-2.5 rounded-xl font-label text-xs font-semibold"
              >
                {authMode === 'login' ? 'Log In & Open Nearby' : 'Continue to Profile Setup'}
              </button>
            </form>
          )}

          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-xs font-semibold text-center text-light-primary dark:text-dark-primary underline pt-1"
          >
            Browse Nearby as Guest
          </button>
        </main>

        {/* Footer Legal */}
        <footer className="text-center pb-2">
          <p className="text-[11px] text-white/75 leading-relaxed">
            By continuing, you agree to Nearby&apos;s Terms & Privacy Policy. Switch between
            Personal and Shop anytime.
          </p>
        </footer>
      </div>
    </AppShell>
  );
};
