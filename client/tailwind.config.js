/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#174ea6', // Deep blue
          dark: '#123a7a',
        },
        accent: {
          DEFAULT: '#ffb300', // Academic yellow
          orange: '#ff7043',
        },
        neutral: {
          DEFAULT: '#f8f9fa', // Off-white
          gray: '#e5e7eb',
          dark: '#374151',
        },
        success: '#43a047',
        error: '#e53935',
      },
      fontFamily: {
        heading: ['Poppins', 'Montserrat', 'sans-serif'],
        body: ['Open Sans', 'Merriweather', 'serif'],
      },
      boxShadow: {
        card: '0 2px 8px 0 rgba(23, 78, 166, 0.08)',
      },
    },
  },
  plugins: [],
}

