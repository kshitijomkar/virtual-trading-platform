import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // We are extending the default color palette here
      colors: {
        lavender: {
          '100': '#F5F3FF',
          '200': '#EDE9FE',
          '300': '#DDD6FE',
          '400': '#C4B5FD',
          '500': '#A78BFA', // A good medium lavender
          '600': '#8B5CF6', // A darker shade for hover effects
          '700': '#7C3AED',
          '800': '#6D28D9',
          '900': '#5B21B6',
        },
      },
    },
  },
  plugins: [],
}
export default config