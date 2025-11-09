/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'hcm-primary': '#1E40AF', // Biru tua
        'hcm-secondary': '#10B981', // Aksen hijau
        'hcm-gray': '#F3F4F6', // Abu muda
        'hcm-accent': '#8B5CF6', // Ungu modern
        'hcm-success': '#10B981', // Hijau
        'hcm-warning': '#F59E0B', // Kuning
        'hcm-danger': '#EF4444', // Merah
        'hcm-purple': '#7C3AED', // Ungu unggulan
        'hcm-indigo': '#4F46E5', // Indigo unggulan
        'hcm-dark': '#1F2937', // Dark gray for contrast
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.03)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideUp: {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        pulse: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.5 },
        },
      },
      screens: {
        'xs': '475px',
        '2xl': '1536px',
      },
      transitionTimingFunction: {
        'ease-snap': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}