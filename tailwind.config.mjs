/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#FCFCFC',
          subtle: '#F8F8F7',
          muted: '#F4F5F6',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          secondary: '#F9FAFB',
          tertiary: '#F4F5F6',
        },
        content: {
          primary: '#101828',
          secondary: '#344054',
          muted: '#667085',
          subtle: '#98A2B3',
        },
        brand: {
          DEFAULT: '#1D7A5F',
          hover: '#17664F',
          dark: '#0F4435',
          light: '#E8F6F1',
          soft: '#F2FAF7',
          50: '#F2FAF7',
          100: '#E8F6F1',
          200: '#C7ECDF',
          300: '#94D9C3',
          400: '#5CBD9F',
          500: '#1D7A5F',
          600: '#17664F',
          700: '#135340',
          800: '#104334',
          900: '#0C3529',
        },
        secondary: {
          DEFAULT: '#4A6FA5',
          hover: '#3D5C8A',
          light: '#EEF4FB',
          50: '#F4F7FB',
          100: '#EEF4FB',
          500: '#4A6FA5',
          600: '#3D5C8A',
        },
        border: {
          DEFAULT: '#EAECF0',
          light: '#F2F4F7',
          dark: '#D0D5DD',
        },
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          '"Manrope"',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        display: [
          '"Plus Jakarta Sans"',
          '"Manrope"',
          'system-ui',
          'sans-serif',
        ],
      },
      spacing: {
        '2': '8px',
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
        '16': '64px',
        '20': '80px',
        '30': '120px',
        '40': '160px',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(16, 24, 40, 0.04), 0 1px 2px rgba(16, 24, 40, 0.02)',
        'premium': '0 4px 20px -2px rgba(16, 24, 40, 0.05), 0 2px 6px -1px rgba(16, 24, 40, 0.03)',
        'float': '0 20px 40px -15px rgba(16, 24, 40, 0.07), 0 0 1px 1px rgba(16, 24, 40, 0.03)',
        'glow': '0 0 40px -10px rgba(29, 122, 95, 0.15)',
        'glow-lg': '0 20px 50px -15px rgba(29, 122, 95, 0.22)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-reverse': 'floatReverse 7s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
};
