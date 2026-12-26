# Changelog

Changes to this example are recorded here. The format is
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- The example: Drupal CMS's Haven site template on Druxt 0.26.0 and Nuxt 2,
  from decoupled-drupal-mock's Haven preset, 1.0.0-alpha.6, with no Drupal
  site. Its scripts, guide, tools and pipeline are the ones the Druxt examples
  share.
- A wrapper component for each of the 18 Canvas components the recorded pages
  use that need one, rendered through `@druxt-contrib/canvas` 0.1.0: Haven's
  14 and the four code components on the "Frontend components" page. The four
  views blocks render through the module's own component.
- Wrappers for Drupal's content, which Druxt Entity draws: a node as a card in
  a view's rows, the featured project, and a node on its own page with its
  title and meta tags from Metatag. Two more lay the blog and projects views
  out in a grid.
- Tailwind CSS 3.4 and daisyUI 4 for the styles, as a PostCSS plugin, with a
  theme of the site's own and one of daisyUI's. The site uses system fonts and
  loads none.
- A layout with four of Drupal's menus, through Druxt Menu, and a "Page not
  found" page.
- `DRUXT_BASE_URL`, which names a real Drupal for `npm run dev` and
  `npm run build` to read. No mock starts when it is set. `DRUXT_MOCK_PORT`
  moves the mock.
- `example.json`, the manifest the list of Druxt examples reads.
- A smoke spec, `test/smoke.spec.mjs`, run by Playwright from a package of its
  own in `test/`: the front page, six more Canvas pages, a blog post and a
  project, the menus and the "Page not found" page, by headings, links,
  pictures and visible text.
- A guide with four things to try, in `DEMO.md` and on the card in the site.
- A licence for each part: the Canvas wrappers for Haven's components and
  `utils/haven.js` are GPL-2.0-or-later, as the theme they follow is. So are
  the screenshots, which show the template's photos. The rest is MIT.
