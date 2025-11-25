/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Backgrounds
        'background-50': '#e7e7e7',
        'background-100': '#b6b6b6',
        'background-200': '#929292',
        'background-300': '#606060',
        'background-400': '#414141',
        'background-500': '#121212',
        'background-600': '#101010',
        'background-700': '#0d0d0d',
        'background-800': '#0a0a0a',
        'background-900': '#080808',

        // Text primary
        'text-primary-50': '#ffffff',
        'text-primary-100': '#ffffff',
        'text-primary-200': '#ffffff',
        'text-primary-300': '#ffffff',
        'text-primary-400': '#ffffff',
        'text-primary-500': '#ffffff',
        'text-primary-600': '#e8e8e8',
        'text-primary-700': '#b5b5b5',
        'text-primary-800': '#8c8c8c',
        'text-primary-900': '#6b6b6b',

        // Text secondary
        'text-secondary-50': '#f7f7f7',
        'text-secondary-100': '#e7e7e7',
        'text-secondary-200': '#dbdbdb',
        'text-secondary-300': '#cacaca',
        'text-secondary-400': '#c0c0c0',
        'text-secondary-500': '#b0b0b0',
        'text-secondary-600': '#a0a0a0',
        'text-secondary-700': '#7d7d7d',
        'text-secondary-800': '#616161',
        'text-secondary-900': '#4a4a4a',

        // Primary
        'primary-50': '#e9f4ff',
        'primary-100': '#b9ddff',
        'primary-200': '#98ccff',
        'primary-300': '#68b5ff',
        'primary-400': '#4ba6ff',
        'primary-500': '#1e90ff',
        'primary-600': '#1b83e8',
        'primary-700': '#1566b5',
        'primary-800': '#114f8c',
        'primary-900': '#0d3c6b',

        // Secondary
        'secondary-50': '#f5eef8',
        'secondary-100': '#e0cce8',
        'secondary-200': '#d1b3dd',
        'secondary-300': '#bc90ce',
        'secondary-400': '#af7ac5',
        'secondary-500': '#9b59b6',
        'secondary-600': '#8d51a6',
        'secondary-700': '#6e3f81',
        'secondary-800': '#553164',
        'secondary-900': '#41254c',

        // Accent
        'accent-50': '#e6fafa',
        'accent-100': '#b0f0f1',
        'accent-200': '#8ae8ea',
        'accent-300': '#54dee0',
        'accent-400': '#33d8da',
        'accent-500': '#00ced1',
        'accent-600': '#00bbbe',
        'accent-700': '#009294',
        'accent-800': '#007173',
        'accent-900': '#005758',

        // Warning
        'warning-50': '#fff6e6',
        'warning-100': '#ffe3b0',
        'warning-200': '#ffd68a',
        'warning-300': '#ffc354',
        'warning-400': '#ffb733',
        'warning-500': '#ffa500',
        'warning-600': '#e89600',
        'warning-700': '#b57500',
        'warning-800': '#8c5b00',
        'warning-900': '#6b4500',

        // Success
        'success-50': '#eaf6ec',
        'success-100': '#bce4c5',
        'success-200': '#9cd7a9',
        'success-300': '#6fc482',
        'success-400': '#53b96a',
        'success-500': '#28a745',
        'success-600': '#24983f',
        'success-700': '#1c7731',
        'success-800': '#165c26',
        'success-900': '#11461d',

        // Critical / Error
        'error-50': '#ffeded',
        'error-100': '#ffc8c8',
        'error-200': '#ffadad',
        'error-300': '#ff8787',
        'error-400': '#ff7070',
        'error-500': '#ff4c4c',
        'error-600': '#e84545',
        'error-700': '#b53636',
        'error-800': '#8c2a2a',
        'error-900': '#6b2020',
      },
      fontFamily: {
        heading: ['Lexend', 'sans-serif'],
        body: ['Mulish', 'sans-serif'],
      },
      fontSize: {
        h1: ['40px', { lineHeight: '48px', fontWeight: '700' }],  // Bold
        h2: ['32px', { lineHeight: '40px', fontWeight: '500' }],  // Medium
        h3: ['32px', { lineHeight: '40px', fontWeight: '700' }],  // Bold
        h4: ['28px', { lineHeight: '36px', fontWeight: '600' }],  // SemiBold
        h5: ['24px', { lineHeight: '32px', fontWeight: '500' }],  // Medium
        subhead: ['18px', { lineHeight: '28px', fontWeight: '500' }], // Medium
        body: ['16px', { lineHeight: '24px', fontWeight: '400' }],    // Regular
        micro: ['14px', { lineHeight: '20px', fontWeight: '500' }],   // Medium
        small: ['12px', { lineHeight: '16px', fontWeight: '400' }],   // Regular
      },
    },
  },
  plugins: [],
};
