

/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        // Brand greens — rich, fresh, confident
        primary: "#2E7D32",        // deep organic green (anchor)
        darkGreen: "#1B5E20",      // hovers / deep accents
        secondary: "#66BB6A",      // fresh leaf green (highlights)
        accent: "#8D6E63",         // subtle warm earth brown (very limited use)

        // Semantic tokens — bright white + soft green-tinted neutrals
        cream: "#FFFFFF",          // page background — pure white
        lightCream: "#F4F9F4",     // soft mint section bg (alternating)
        surface: "#FFFFFF",        // card surface — clean white
        charcoal: "#1F2A1F",       // deep forest near-black (warm green undertone)
        borderCream: "#E3EDE5",    // subtle green-tinted border
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
        accent: ['"Poppins"', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(46, 125, 50, 0.08)',
        'glow': '0 0 28px rgba(46, 125, 50, 0.18)',
      }
    },
  },
  plugins: [],
}

