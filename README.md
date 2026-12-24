# Druxt example: Haven

[![CI](https://github.com/druxt/druxt-example-haven/actions/workflows/ci.yml/badge.svg?branch=1.0.x)](https://github.com/druxt/druxt-example-haven/actions/workflows/ci.yml)
[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz_small.svg)](https://stackblitz.com/github/druxt/druxt-example-haven/tree/1.0.x?file=DEMO.md)
[![Open in GitHub Codespaces](https://img.shields.io/badge/Open_in_GitHub_Codespaces-24292f?logo=github&logoColor=white)](https://codespaces.new/druxt/druxt-example-haven?quickstart=1)
[![License: MIT and GPL-2.0-or-later](https://img.shields.io/badge/license-MIT%20and%20GPL--2.0--or--later-blue.svg)](#licence)

A [Druxt](https://druxtjs.org) site that renders [Drupal CMS](https://www.drupal.org/drupal-cms)'s Haven site template, the site of a climate non-profit, with no Drupal site. The backend is the Haven preset of [decoupled-drupal-mock](https://github.com/Decipher/decoupled-drupal-mock): Drupal 11's JSON:API, Decoupled Router and menu responses, recorded from a Drupal CMS 2 install and served by the mock.

Haven's landing pages are [Drupal Canvas](https://www.drupal.org/project/canvas) pages. [`@druxt-contrib/canvas`](https://github.com/druxt-contrib/druxt-canvas) reads each page's components from JSON:API, and a wrapper component in this site draws each one. Its blog posts, projects and profiles are content, which Druxt Entity draws. The styles are [daisyUI](https://daisyui.com)'s components on [Tailwind CSS](https://tailwindcss.com).

## Try it in StackBlitz

[Open it in StackBlitz](https://stackblitz.com/github/druxt/druxt-example-haven/tree/1.0.x?file=DEMO.md). The first start takes a couple of minutes: StackBlitz installs the packages, starts the mock and builds the site in your browser. It opens on [DEMO.md](DEMO.md), a short guide with four things to try, and the site shows the same steps on a "Try this demo" card in its corner.

## Try it in GitHub Codespaces

[Open it in GitHub Codespaces](https://codespaces.new/druxt/druxt-example-haven?quickstart=1) for the same site in VS Code in your browser, with a full terminal. The codespace sets everything up and opens DEMO.md beside the running site. It runs on your own GitHub account's monthly Codespaces allowance. Following the link again reopens the same codespace.

## Run it locally

```sh
npm install
npm run dev
```

Open <http://localhost:3000>. The main menu leads to the About, Projects and Blog pages, and the footer's menus to the rest.

`npm run dev` starts the mock on port 3005, then Nuxt. Port 3000 shows a loading page until Nuxt is ready. The browser never calls the mock directly: Druxt proxies every Drupal request through the site's own origin, so the same setup works in StackBlitz, where the preview can't reach another port.

`DRUXT_MOCK_PORT` moves the mock to another port, and `npm run dev -- dev --port 4000` moves the site.

## Read a real Drupal

Set `DRUXT_BASE_URL` to a Drupal site's address and no mock starts:

```sh
DRUXT_BASE_URL=https://drupal.example.com npm run dev
```

`npm run build` reads the same variable. The Drupal site needs Canvas, the [Druxt module](https://www.drupal.org/project/druxt), JSON:API Menu Items, JSON:API Views and Haven's components. Drupal CMS with its Haven site template has Canvas and the components, and the [preset's package](https://www.npmjs.com/package/decoupled-drupal-mock-haven) lists what its build adds. [Drupal setup](https://github.com/druxt-contrib/druxt-canvas/blob/0.x/docs/drupal-setup.md) in `@druxt-contrib/canvas` has the versions, the permissions and a patch Canvas needs before a build.

## How a Canvas page renders

Druxt Router resolves a path to a Canvas page. `@druxt-contrib/canvas` builds the page's components into a tree and renders each through a component named after its Canvas id. Haven's heading is `sdc.haven_theme.heading`, so it renders through `DruxtCanvasSdcHavenThemeHeading`, which Nuxt makes from the file's path: `components/druxt/canvas/sdc/haven-theme/Heading.vue`. The values an editor gave the component arrive as props, and its Canvas slots as Vue slots.

A component with no wrapper is not an error. In development Druxt shows a "Missing default slot" box in its place, which lists the wrapper names it would accept. In a built site the component renders its slots, or an empty element when it has none. So a build that passes does not say a page has anything on it, and the smoke spec looks for what the wrappers render.

This site has a wrapper for every component the recorded pages use:

| Canvas component                                             | Wrapper, under `components/`                                                             |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| `sdc.haven_theme.section`, `group`, `grid`                   | `druxt/canvas/sdc/haven-theme/Section.vue`, `Group.vue`, `Grid.vue`                      |
| `sdc.haven_theme.heading`, `text`                            | `Heading.vue`, `Text.vue`                                                                |
| `sdc.haven_theme.button`, `badge`, `icon`, `image`           | `Button.vue`, `Badge.vue`, `Icon.vue`, `Image.vue`                                       |
| `sdc.haven_theme.card-icon`, `card-logo`, `card-testimonial` | `CardIcon.vue`, `CardLogo.vue`, `CardTestimonial.vue`                                    |
| `sdc.haven_theme.hero-billboard`, `hero-side-by-side`        | `HeroBillboard.vue`, `HeroSideBySide.vue`                                                |
| `js.druxt_card`, `js.druxt_menu`, `js.druxt_view`            | `DruxtCanvasJsDruxtCard.vue`, `DruxtCanvasJsDruxtMenu.vue`, `DruxtCanvasJsDruxtView.vue` |
| `js.druxt_entity`                                            | `DruxtCanvasJsDruxtEntity.vue`                                                           |
| `block.views_block.blog-all`, `blog-latest`                  | None. `@druxt-contrib/canvas` renders a views block as a Druxt view                      |
| `block.views_block.projects-all`, `projects-featured`        | None, for the same reason                                                                |

The four `js.*` wrappers are named in full at the top of `components/`. Nuxt 2 drops a folder's name from a component's name when the file's name already starts with a word of it, so `druxt/canvas/js/DruxtCard.vue` would not be `DruxtCanvasJsDruxtCard`.

## How the content renders

A blog post, a project, a profile and a basic page are nodes. In Drupal a Canvas content template draws each, which `@druxt-contrib/canvas` does not render, so Druxt Entity draws them through three wrappers in `components/druxt/entity/`:

| Wrapper             | Name                      | Draws                                                                 |
| ------------------- | ------------------------- | --------------------------------------------------------------------- |
| `Node.vue`          | `DruxtEntityNode`         | A node in a list, as a card: the rows of the blog and projects views. |
| `node/Featured.vue` | `DruxtEntityNodeFeatured` | The row of the "Featured project" view.                               |
| `node/Default.vue`  | `DruxtEntityNodeDefault`  | A node on its own page, with its title and meta tags from Metatag.    |

Each asks JSON:API to include the node's featured image, with `druxt.query` in the wrapper. `components/druxt/view/Blog.vue` and `Projects.vue` lay a view's rows out in a grid, in the columns the Canvas section around the view names.

## Styles

Tailwind CSS runs as a PostCSS plugin, added in `nuxt.config.js`, in the PostCSS 8 that Nuxt 2.18 builds with. `tailwind.config.js` adds daisyUI and two themes: `haven`, the site's own, and `autumn`, one of daisyUI's. `layouts/default.vue` names the one in use in `data-theme`. The site uses the reader's own system fonts.

The wrappers use daisyUI's components where one fits:

| daisyUI                      | Where                                                                   |
| ---------------------------- | ----------------------------------------------------------------------- |
| `navbar`, `menu`, `footer`   | The layout, and every menu Druxt Menu renders                           |
| `hero`, `hero-overlay`       | Both of Haven's heroes, and the "Page not found" page                   |
| `card`, `card-body`, `glass` | Haven's three cards, the "Druxt card", and a node in a list             |
| `btn`, `badge`               | Haven's button and badge. "Outline only" is `btn-outline`               |
| `avatar`, `placeholder`      | A testimonial's portrait, as initials when the picture cannot be loaded |

Haven names a colour by what it is for, such as `primary` or `accent`, which is how daisyUI names its own. `utils/haven.js` maps each of Haven's options to classes. Canvas sends some class names as values: Haven's text component sends a Tailwind size such as `text-lg`. Tailwind writes a class only when it reads the name in a file, so each wrapper lists the names it can be sent. A change to `tailwind.config.js` needs `npm run dev` started again.

The icons are [Phosphor](https://phosphoricons.com)'s, which Haven uses. `utils/icons.js` holds the ones the recorded pages name.

## What the mock does not have

- The theme's own images. The logo cards and the testimonials' portraits use the theme's default pictures, which are files in Drupal's theme folder and are not in the recording. A logo card shows its alternative text in a tinted box, and a testimonial shows the person's initials. Images an editor uploaded are served.
- The frame Haven draws around a page. In Drupal the header and footer are a Canvas page variant, which `@druxt-contrib/canvas` does not render. `layouts/default.vue` draws them, with four of Drupal's menus through Druxt Menu.
- The rows of the "Recent pages" view on `/canvas-external`. The mock has no answer for that view, so Druxt Views shows the view's own empty text.
- Image styles. A picture in a blog post's body is one of Drupal's image styles, and the mock serves originals only. `components/haven/RichText.vue` falls back to the original when a style cannot be loaded.

The site does not draw Haven's animations, and a billboard hero does not slide under the header, as "Overlap header" asks. Drupal's own "Page not found" page is the Canvas page at `/404`. The layout for a path Drupal does not know is `layouts/error.vue`, which does not read it.

The site is read-only. The mock's control routes, for signing in and resetting writes in tests, are not turned on.

## What's in it

| Path                      | Purpose                                                                                                                                                                           |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `example.json`            | What this example is, for the list of Druxt examples: its renderer, its preset, the features it shows and the ones that need a real Drupal.                                       |
| `nuxt.config.js`          | Druxt pointed at the mock or at `DRUXT_BASE_URL`, the Canvas module and Tailwind CSS.                                                                                             |
| `tailwind.config.js`      | Tailwind's settings, daisyUI and the themes.                                                                                                                                      |
| `assets/css/tailwind.css` | Tailwind's layers, and the looks of the HTML that Drupal sends.                                                                                                                   |
| `components/druxt/`       | The wrappers: for each Canvas component, for a node, for the two views, and one that gives a Druxt menu its list.                                                                 |
| `components/haven/`       | Three parts the wrappers share: an icon, a picture that shows its alternative text when the file is missing, and a body an editor wrote.                                          |
| `layouts/`                | The header with the main menu, the footer and the "Page not found" page.                                                                                                          |
| `utils/`                  | The class names for Haven's options, what the node wrappers share, and the icons.                                                                                                 |
| `DEMO.md` and `demo/`     | The guide for a first visit. `demo/` is demo mode, a small Nuxt module that adds the "Try this demo" card, with its steps in `demo/steps.json`. Set `demo: false` to turn it off. |
| `scripts/dev.mjs`         | Starts the mock and Nuxt together, and stops both when either stops.                                                                                                              |
| `test/smoke.spec.mjs`     | The smoke spec: the site in a browser, by headings, links, pictures and visible text.                                                                                             |

## Tests

The smoke spec is a package of its own in `test/`, so the site's install has no browser tools in it:

```sh
npm run test:smoke:install
npx --prefix test playwright install chromium
npm run test:smoke
```

It starts the site on the mock, or tests one already running when `SMOKE_BASE_URL` names it. `npm test` runs the unit tests for the scripts, which need the tools below.

## Versions

This branch, `1.0.x`, follows the Druxt 1.0.x line on Nuxt 2. On Node 17 and later, Nuxt 2's webpack 4 needs Node's legacy OpenSSL provider, which `scripts/start.mjs` turns on. Tailwind CSS is held at 3.4 and daisyUI at 4. daisyUI 5 needs Tailwind CSS 4, which has not been tried with Nuxt 2 here.

## Contributing

The lint and test tools are a separate package in `tools/`, so StackBlitz doesn't install them and the site starts faster. Run `npm run tools:install` to get them and the git hooks, then `npm test` and `npm run lint`. [CONTRIBUTING.md](CONTRIBUTING.md) has the rest.

## Licence

The example is MIT licensed, as [LICENSE](LICENSE) says, with the exceptions below.

The Canvas wrappers in [`components/druxt/canvas/sdc/haven-theme/`](components/druxt/canvas/sdc/haven-theme/) and the class tables they share in `utils/haven.js` follow the Haven theme's own component definitions for what each option means and which classes it becomes. Haven is a Drupal theme under the GPL, so those files are GPL-2.0-or-later, and the [LICENSE](components/druxt/canvas/sdc/haven-theme/LICENSE) in that directory is theirs.

The screenshots `docs/poster.webp` and `docs/poster-wide.webp` show the photos of Drupal CMS's [Haven template](https://www.drupal.org/project/haven), which is published under GPL-2.0-or-later. They are not covered by the MIT licence.

The icons in `utils/icons.js` are from [Phosphor Icons](https://phosphoricons.com), under the MIT licence at the top of that file.

The mock and its presets, which `npm run dev` starts, are GPL-2.0-or-later packages of their own.

## Links

- [Druxt documentation](https://druxtjs.org)
- [Druxt Discord](https://discord.druxtjs.org)
- [`@druxt-contrib/canvas`](https://github.com/druxt-contrib/druxt-canvas)
- [decoupled-drupal-mock](https://github.com/Decipher/decoupled-drupal-mock)
