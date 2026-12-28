import { readFileSync } from 'fs'
import { resolve } from 'path'

// The Drupal the site reads. `npm run dev` sets DRUXT_BASE_URL to the mock it
// starts, or leaves the one it was given, which names a real Drupal. The
// browser asks this site's own origin, proxied below, for everything it reads
// from Drupal. The address itself is in the pages' HTML, in the canonical link
// among others, so do not name one that has to stay private.
const backend = (process.env.DRUXT_BASE_URL || 'http://127.0.0.1:3005').replace(/\/+$/, '')

// The Druxt logo, for the screen Nuxt shows while it builds.
const logo = readFileSync(resolve(__dirname, 'static/druxt.svg'))

// No pages/ directory: druxt-router's catch-all route renders every path. A
// path that Drupal resolves to a Canvas page renders through
// @druxt-contrib/canvas, and each of the page's components through the
// wrapper of its name in components/druxt/canvas/.
export default {
  target: 'server',
  telemetry: false,
  head: {
    htmlAttrs: { lang: 'en' },
    title: 'Haven',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    ],
  },
  // Tailwind's reset, daisyUI's components and the utilities Tailwind found in
  // the site's files.
  css: ['~/assets/css/tailwind.css'],
  // daisyUI's `menu` marks the current page's link by the class `active`.
  router: { linkExactActiveClass: 'active' },
  build: {
    // Nuxt's loading screen, with the Druxt logo and its colours.
    loadingScreen: {
      image: `data:image/svg+xml;base64,${logo.toString('base64')}`,
      colors: { client: '#108775', modern: '#108775', server: '#3498DB' },
    },
    // Tailwind runs as a PostCSS plugin, in the PostCSS 8 that Nuxt 2.18
    // builds with. It reads tailwind.config.js, which adds daisyUI and the
    // site's theme.
    postcss: {
      postcssOptions: {
        plugins: { tailwindcss: {} },
      },
    },
  },
  // druxt-site brings Druxt's router, entities, menus, views and blocks.
  // @druxt-contrib/canvas renders a Canvas page's components.
  modules: ['druxt-site', '@druxt-contrib/canvas', '@druxt/example-tools'],
  // What every Druxt example has around it: the bar, the notes, the
  // code of each part and "Try it". Set it to false for the site alone.
  // guide.json has the steps to try, and DEMO.md has the same ones.
  druxtExample: {
    name: 'Haven',
    source: 'https://github.com/druxt/druxt-example-haven',
    branch: '1.0.x',
    stackblitz: 'https://stackblitz.com/github/druxt/druxt-example-haven/tree/1.0.x',
    steps: '~/guide.json',
    // The colours of the theme in tailwind.config.js.
    colors: { bar: '#1c2b24', button: '#ffe45c', buttonText: '#1c2a12', accent: '#14532d' },
  },
  druxt: {
    baseUrl: backend,
    // JSON:API and the Decoupled Router through this site's own origin, so the
    // same setup works in StackBlitz, where the preview can't reach another
    // port. Druxt Site proxies Drupal's files the same way.
    proxy: { api: true },
  },
  // The images Haven's components show until an editor picks their own are
  // the theme's files. A real Drupal serves them. The mock does not.
  proxy: {
    '/themes/contrib/haven_theme': backend,
  },
}
