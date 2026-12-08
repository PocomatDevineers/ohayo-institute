/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Brand Colors
        navy: '#0a2e3d',
        'navy-80': 'rgba(10, 46, 61, 0.8)',
        teal: '#1a6b8a',
        'teal-bright': '#2da8d2',
        amber: '#fbbf24',
        'amber-600': '#f59e0b',
        gold: '#ffdd55',

        // Neutral Colors
        ink: '#000000',
        'ink-70': 'rgba(0, 0, 0, 0.7)',
        'ink-50': 'rgba(0, 0, 0, 0.5)',
        muted: 'rgba(119, 116, 139, 0.5)',

        // Surface Colors
        surface: '#ffffff',
        'surface-slate': '#f8fafc',
        'surface-cream': '#faf9f6',
        'surface-ice': 'rgba(240, 249, 255, 0.8)',
        'border-sky': '#e0f2fe',

        // Semantic Colors
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6',
      },
      fontFamily: {
        display: ['Bai Jamjuree', 'system-ui', 'sans-serif'],
        body: ['Bacasime Antique', 'Georgia', 'serif'],
        ui: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Inria Serif', 'Georgia', 'serif'],
        dosis: ['Dosis', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs: ['clamp(0.7rem, 0.65rem + 0.25vw, 0.75rem)', { lineHeight: '1.45' }],
        sm: ['clamp(0.8rem, 0.75rem + 0.25vw, 0.875rem)', { lineHeight: '1.45' }],
        base: ['clamp(0.95rem, 0.875rem + 0.375vw, 1rem)', { lineHeight: '1.45' }],
        lg: ['clamp(1.05rem, 0.95rem + 0.5vw, 1.125rem)', { lineHeight: '1.45' }],
        xl: ['clamp(1.2rem, 1.05rem + 0.75vw, 1.375rem)', { lineHeight: '1.25' }],
        '2xl': ['clamp(1.4rem, 1.15rem + 1.25vw, 1.75rem)', { lineHeight: '1.25' }],
        '3xl': ['clamp(1.75rem, 1.3rem + 2.25vw, 2.5rem)', { lineHeight: '1.1' }],
        '4xl': ['clamp(2.25rem, 1.7rem + 2.75vw, 3.5rem)', { lineHeight: '1.1' }],
      },
      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      lineHeight: {
        tight: '1.1',
        snug: '1.25',
        normal: '1.45',
        relaxed: '1.6',
        loose: '1.8',
      },
      spacing: {
        0: '0',
        1: '0.25rem',  // 4px
        2: '0.5rem',   // 8px
        3: '0.75rem',  // 12px
        4: '1rem',     // 16px
        5: '1.25rem',  // 20px
        6: '1.5rem',   // 24px
        8: '2rem',     // 32px
        10: '2.5rem',  // 40px
        12: '3rem',    // 48px
        16: '4rem',    // 64px
        20: '5rem',    // 80px
        24: '6rem',    // 96px
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        full: '9999px',
      },
      boxShadow: {
        xs: '0 1px 2px rgba(0, 0, 0, 0.05)',
        sm: '0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06)',
        md: '0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.06)',
        lg: '0 10px 15px rgba(0, 0, 0, 0.08), 0 4px 6px rgba(0, 0, 0, 0.05)',
        xl: '0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px rgba(0, 0, 0, 0.12)',
        inner: 'inset 0 2px 4px rgba(0, 0, 0, 0.06)',
        brand: '0 8px 20px rgba(10, 46, 61, 0.22)',
        'brand-lg': '0 12px 30px rgba(10, 46, 61, 0.28)',
      },
      screens: {
        xs: '320px',
        sm: '480px',
        md: '640px',
        lg: '768px',
        xl: '1024px',
        '2xl': '1280px',
        '3xl': '1536px',
      },
      zIndex: {
        dropdown: '100',
        sticky: '200',
        'modal-backdrop': '300',
        modal: '400',
        popover: '500',
        tooltip: '600',
        toast: '700',
      },
      transitionDuration: {
        fast: '120ms',
        base: '180ms',
        slow: '280ms',
        slower: '400ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'ease',
      },
      maxWidth: {
        page: '1440px',
      },
    },
  },
  plugins: [],
}