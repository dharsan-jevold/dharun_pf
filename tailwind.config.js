// tailwind.config.js
export default {
  darkMode: 'class', // Enables class-based dark mode switching
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        // Backgrounds
        dark: '#0f172a',            // Slate 900 for dark mode
        light: '#f4f7fa',           // Light blue-tinted background

        // UI Accent Colors
        primary: '#2563eb',         // Blue-600
        secondary: '#3b82f6',       // Blue-500
        accent: '#1d4ed8',          // Blue-700 for headings/buttons

        // Text Colors
        textLight: '#000000',       // ⚫ Dark (Black) text for light mode
        textDark: '#e2e8f0',        // Light text for dark mode
        muted: '#64748b',           // For descriptions/subtext

        // Borders and Backgrounds
        borderLight: '#cbd5e1',     // Light gray borders
        glass: 'rgba(255, 255, 255, 0.08)', // Glassy bg
        overlay: 'rgba(59, 130, 246, 0.15)', // Transparent overlay
        navDark: '#1e293b',         // Dark nav bg
        navLight: '#ffffffcc',      // Semi-transparent white for light nav
      },

      // Keyframe Animations
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scaleGlow: {
          '0%, 100%': { transform: 'scale(1)', opacity: 0.6 },
          '50%': { transform: 'scale(1.03)', opacity: 1 },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },

      // Animation Shortcuts
      animation: {
        fadeIn: 'fadeIn 1s ease-out',
        float: 'float 5s ease-in-out infinite',
        scaleGlow: 'scaleGlow 3s ease-in-out infinite',
        spinSlow: 'spinSlow 10s linear infinite',
      },
    },
  },
  plugins: [],
};
