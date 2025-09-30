/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'background': '#0F172A',
        'surface': '#1E293B',
        'text-primary': '#E2E8F0',
        'text-secondary': '#94A3B8',
        'border': '#334155',
        'accent': {
          DEFAULT: '#3B82F6', // Default blue
          hover: '#60A5FA',    // Lighter shade for hover
        },
        'profit': '#22C55E',
        'loss': '#EF4444',
      },
    },
  },
  plugins: [],
}