# Druxt example: Haven

[![CI](https://github.com/druxt/druxt-example-haven/actions/workflows/ci.yml/badge.svg?branch=1.0.x)](https://github.com/druxt/druxt-example-haven/actions/workflows/ci.yml)
[![License: MIT and GPL-2.0-or-later](https://img.shields.io/badge/license-MIT%20and%20GPL--2.0--or--later-blue.svg)](#licence)

[Drupal CMS](https://www.drupal.org/drupal-cms)'s Haven site, a climate non-profit, built with [Druxt](https://druxtjs.org) and [daisyUI](https://daisyui.com). It runs on [recorded responses](https://github.com/Decipher/decoupled-drupal-mock), so you don't need a Drupal site.

[![The Haven front page: a rainforest photo behind a headline about the Amazon](docs/poster-wide.webp)](https://stackblitz.com/github/druxt/druxt-example-haven/tree/1.0.x?file=DEMO.md)

## Try it

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz_small.svg)](https://stackblitz.com/github/druxt/druxt-example-haven/tree/1.0.x?file=DEMO.md)
[![Open in GitHub Codespaces](https://img.shields.io/badge/Open_in_GitHub_Codespaces-24292f?logo=github&logoColor=white)](https://codespaces.new/druxt/druxt-example-haven?quickstart=1)

Or on your own machine:

```sh
npm install
npm run dev
```

Open <http://localhost:3000>. Press **Try it** in the bar for four small changes to make, which [DEMO.md](DEMO.md) has too. **Notes** shows and hides the explanations in the pages, and **Components** shows which file draws each part, and its code.

| Projects                                                                                 | Blog                                                                      | A blog post                                                             |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| ![The projects page: a wind farm photo above a row of project cards](docs/projects.webp) | ![The blog page: three posts as cards under a wide photo](docs/blog.webp) | ![A blog post about coral reefs, with a large photo](docs/article.webp) |

## What it shows

- Pages built in [Drupal Canvas](https://www.drupal.org/project/canvas), through [`@druxt-contrib/canvas`](https://github.com/druxt-contrib/druxt-canvas)
- Blog posts and projects, through Druxt Entity and Druxt Views
- Four of Drupal's menus, through Druxt Menu
- Two daisyUI themes on Tailwind CSS

## How it works

Druxt draws each part of a page with the Vue component that matches its name in Drupal:

| In Drupal                                     | In `components/druxt/`               |
| --------------------------------------------- | ------------------------------------ |
| `sdc.haven_theme.heading`, a Canvas component | `canvas/sdc/haven-theme/Heading.vue` |
| `js.druxt_card`, a Canvas code component      | `canvas/js/druxt/Card.vue`           |
| A blog post in a list                         | `entity/Node.vue`                    |
| A blog post on its own page                   | `entity/node/Default.vue`            |
| The blog view                                 | `view/Blog.vue`                      |

What an editor typed arrives as props. Change the file and every use of it changes.

## Use your own Drupal

```sh
DRUXT_BASE_URL=https://drupal.example.com npm run dev
```

The site needs Drupal CMS with its Haven template. See [Drupal setup](https://github.com/druxt-contrib/druxt-canvas/blob/0.x/docs/drupal-setup.md) for the modules and permissions.

## Good to know

- A Canvas component with no matching file renders empty. It is not an error.
- The recording leaves out the theme's default pictures, so logo cards show their text and testimonials show initials.
- The header and footer are this site's own, in `layouts/default.vue`.
- The site is read-only.

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) covers the tests and code checks. Questions are welcome on the [Druxt Discord](https://discord.druxtjs.org).

## Licence

[MIT](LICENSE), except:

- `components/druxt/canvas/sdc/haven-theme/` and `utils/haven.js` follow the Haven theme, so they are [GPL-2.0-or-later](components/druxt/canvas/sdc/haven-theme/LICENSE).
- The screenshots in `docs/` show photos from Drupal CMS's [Haven template](https://www.drupal.org/project/haven), which is GPL-2.0-or-later.
- The icons in `utils/icons.js` are [Phosphor Icons](https://phosphoricons.com), under their own MIT licence.
