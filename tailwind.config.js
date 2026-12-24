import daisyui from 'daisyui'

// Tailwind's settings for the site, with daisyUI, which adds component
// classes such as `btn`, `card`, `hero` and `navbar` and gives them their
// colours from a theme.
export default {
  // Where Tailwind looks for class names. It writes the CSS for a class only
  // when it reads the name in one of these files.
  content: [
    './components/**/*.vue',
    './layouts/**/*.vue',
    // The maps that turn a Canvas input's value into classes.
    './utils/haven.js',
  ],

  theme: {
    extend: {
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
    },
  },

  plugins: [daisyui],

  daisyui: {
    // The site's own theme, which is the one a page starts with, and one of
    // daisyUI's, for layouts/default.vue to switch to. Haven's components
    // name their colours by what they are for, which is how daisyUI names
    // them too. Change a colour here and every button, badge, card and section
    // that uses it follows, once `npm run dev` has been started again.
    themes: [
      {
        haven: {
          primary: '#14532d',
          'primary-content': '#f0fdf4',
          secondary: '#0f5e66',
          'secondary-content': '#ecfeff',
          accent: '#ffe45c',
          'accent-content': '#1c2a12',
          neutral: '#1c2b24',
          'neutral-content': '#f4f6f1',
          'base-100': '#ffffff',
          'base-200': '#f4f6f1',
          'base-300': '#dfe5db',
          'base-content': '#1f2a24',
          '--rounded-box': '1rem',
          '--rounded-btn': '9999px',
          '--rounded-badge': '9999px',
        },
      },
      'autumn',
    ],
    // daisyUI prints its version when it loads, which is noise in a terminal
    // a visitor reads.
    logs: false,
  },
}
