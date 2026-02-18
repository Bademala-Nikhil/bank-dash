/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#2D31FA', // Reverting to original vibrant blue
        'dark-blue': '#343C6A',    // Dark text color
        'text-dark': '#343C6A',
        'text-light': '#718EBF',
        'app-bg': '#F5F7FA',
        'card-border': '#DFEAF2',
        'card-white': '#FFFFFF',
        'success': '#41D4A8',     // Softer green from original design
        'danger': '#FF4B4A',      // Softer red
        'input-bg': '#F5F7FA',
        'placeholder': '#8BA3CB',

        // Chart Specifics
        'chart-entertainment': '#343C6A',
        'chart-investment': '#FA00FF',
        'chart-bill': '#FC7900',
        'chart-others': '#1814F3',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        lato: ['Lato', 'sans-serif'], // Added Lato back for credit cards if needed
      },
      boxShadow: {
        'card': '0 4px 18px rgba(0, 0, 0, 0.02)', // Softer shadow
        'active-card': '0 10px 30px rgba(45, 49, 250, 0.3)', // Specific blue shadow
      },
      borderRadius: {
        'main': '25px', // Reduced from 28px
        'ui': '20px',
        'pill': '40px', // Rounder search bar
      },
      spacing: {
        '4.5': '1.125rem', // 18px
        '7': '1.75rem',    // 28px
        '18': '4.5rem',    // 72px
        '22.5': '5.625rem', // 90px
      }
    },
  },
  plugins: [],
}
