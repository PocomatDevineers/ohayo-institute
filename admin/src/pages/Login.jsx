
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { FormField } from '../components/forms/FormField';

const Icon = ({ name, className = '' }) => {
  const icons = {
    check: (
      <path d="m5 12 4 4L19 6" />
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </>
    ),
    eye: (
      <>
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    eyeOff: (
      <>
        <path d="m3 3 18 18" />
        <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
        <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3.1 3.9" />
        <path d="M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
};

const BrandLogo = ({ compact = false }) => (
  <div className="flex flex-col items-center justify-center text-center">
    <img
      src="/logo.png"
      alt="Ohayo Educational Institute"
      className={`rounded-2xl bg-white object-contain p-1 shadow-md ${
        compact ? 'h-16 w-16' : 'h-[76px] w-[76px]'
      }`}
    />

    <h1
      className={`font-extrabold tracking-[0.13em] text-white ${
        compact ? 'mt-2 text-2xl' : 'mt-3 text-3xl'
      }`}
    >
      OHAYO
    </h1>

    <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-white/75">
      EDUCATIONAL INSTITUTE
    </p>
  </div>
);

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      showToast('Please enter your email and password.', 'error');
      return;
    }

    try {
      setLoading(true);

      const result = await login(email.trim(), password);

      if (result?.success) {
        showToast('Login successful. Welcome back!', 'success');
        navigate(from, { replace: true });
      } else {
        showToast(
          result?.message || 'Invalid email or password.',
          'error'
        );
      }
    } catch (error) {
      showToast(
        error?.message || 'Unable to sign in. Please try again.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  const features = [
    'Manage gallery and photographs',
    'Publish blogs and educational content',
    'Manage student feedback and inquiries',
  ];

  return (
    <main className="flex min-h-dvh w-full items-center justify-center overflow-x-hidden bg-[#f4f5f7] p-3 sm:p-5">

      {/* Main centered card */}
      <div className="grid w-full max-w-[1120px] grid-cols-1 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl shadow-gray-200/60 lg:min-h-[620px] lg:grid-cols-2">

        {/* LEFT BRAND PANEL */}
        <section className="relative flex min-w-0 items-center justify-center overflow-hidden bg-[#902129] px-6 py-10 text-white sm:px-10 lg:px-8 lg:py-8">

          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -left-32 -bottom-32 h-96 w-96 rounded-full border border-white/10" />

          {/* All content centered */}
          <div className="relative z-10 mx-auto flex w-full max-w-[490px] flex-col items-center justify-center text-center">

            <BrandLogo />

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              <span className="text-[11px] font-bold tracking-[0.13em] text-white/90">
                ADMINISTRATION PORTAL
              </span>
            </div>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              Manage your institute.
              <span className="mt-1 block font-medium text-white/65">
                Inspire the next generation.
              </span>
            </h2>

            <p className="mt-4 max-w-[440px] text-sm leading-7 text-white/80 sm:text-base">
              Everything you need to manage your educational platform in one
              place. Organize gallery images, publish blogs, manage content,
              and stay connected with students.
            </p>

            <div className="mt-6 flex w-full max-w-[390px] flex-col gap-4">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 text-left"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10">
                    <Icon name="check" className="h-4 w-4" />
                  </span>

                  <span className="text-sm font-medium text-white/90 sm:text-base">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-7 text-xs text-white/50">
              Empowering education through better management.
            </p>
          </div>
        </section>

        {/* RIGHT LOGIN PANEL */}
        <section className="flex min-w-0 items-center justify-center bg-white px-6 py-10 sm:px-10 lg:px-12">
          <div className="mx-auto w-full max-w-[430px]">

            {/* Mobile logo */}
            <div className="mb-8 flex justify-center lg:hidden">
              <div className="rounded-xl bg-[#902129] px-7 py-4">
                <BrandLogo compact />
              </div>
            </div>

            {/* Heading */}
            <div className="mb-7 text-center lg:text-left">
              <p className="mb-2 text-xs font-bold tracking-[0.2em] text-red-600">
                WELCOME BACK
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Admin sign in
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Enter your administrator credentials to access your dashboard.
              </p>
            </div>

            {/* Login form using reusable FormField */}
            <form onSubmit={handleSubmit} className="space-y-5">

              <FormField
                label="Admin email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                required
                disabled={loading}
                autoComplete="username"
                className="mb-0"
                style={{
                  height: '54px',
                  padding: '0 16px',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  background: '#f8fafc',
                  fontSize: '14px',
                  color: '#0f172a',
                  width: '100%',
                  boxSizing: 'border-box',
                }}
              />

              <div className="relative">
                <FormField
                  label="Password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  disabled={loading}
                  autoComplete="current-password"
                  className="mb-0"
                  style={{
                    height: '54px',
                    padding: '0 48px 0 16px',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    background: '#f8fafc',
                    fontSize: '14px',
                    color: '#0f172a',
                    width: '100%',
                    boxSizing: 'border-box',
                  }}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  disabled={loading}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-0 top-[27px] flex h-[54px] w-12 -translate-y-0 items-center justify-center text-slate-400 transition hover:text-slate-700 disabled:opacity-50"
                >
                  <Icon
                    name={showPassword ? 'eyeOff' : 'eye'}
                    className="h-5 w-5"
                  />
                </button>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading}
                className="flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#c90008] px-6 text-sm font-bold text-white shadow-md shadow-red-200/50 transition hover:bg-[#ad0007] focus:outline-none focus:ring-4 focus:ring-red-200 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in to dashboard
                    <Icon name="arrow" className="h-5 w-5" />
                  </>
                )}
              </button>
            </form>

            {/* Secure access */}
            <div className="mt-6">
              <div className="relative mb-3 flex items-center justify-center">
                <div className="absolute inset-x-0 top-1/2 border-t border-gray-100" />
                <span className="relative bg-white px-3 text-[10px] font-bold tracking-[0.18em] text-slate-400">
                  SECURE ACCESS
                </span>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-emerald-600 shadow-sm">
                  <Icon name="shield" className="h-6 w-6" />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800">
                    Protected administrator access
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    This portal is reserved for authorized Ohayo Institute administrators.
                  </p>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="mt-5 text-center text-xs leading-6 text-slate-400">
              <p>© 2026 Ohayo Educational Institute.</p>
              <p>All rights reserved.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Login;
