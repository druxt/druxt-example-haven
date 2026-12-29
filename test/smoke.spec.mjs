import { expect, test } from '@playwright/test'

// The smoke spec: what a visitor to the site sees and does, and nothing about
// how the site is built. It names pages by their headings and links by their
// words, so it reads the same site whether Nuxt 2 or a later Nuxt renders it,
// and whether Drupal or its mock answers. A port of the site to another Druxt
// line is done when this file, unchanged, passes on it.
//
// Most pages here are Drupal Canvas pages, and a Canvas component the site
// has no wrapper for is not an error: it renders its slots or nothing, and
// the build stays green. So each test asks for what only a rendered component
// gives: its words, its picture, or where it puts what it holds.

// One width for every run: the menu is a row of links at this width, and the
// columns of a section sit side by side.
test.use({ viewport: { width: 1280, height: 900 } })

let errors

test.beforeEach(({ page }) => {
  errors = []
  page.on('pageerror', (error) => errors.push(String(error)))
})

// A page that throws still paints what the server sent, and then does nothing.
test.afterEach(() => {
  expect(errors).toEqual([])
})

/** The site's own menu, among the page's other navigation. */
const menu = (page) => page.getByRole('navigation', { name: 'Main' })

/** The page itself, without the header and footer around it. */
const content = (page) => page.getByRole('main')

/** Where something is on the page, once it is there. */
const box = async (locator) => {
  await expect(locator).toBeVisible()
  return locator.boundingBox()
}

// The port answers with the loading page, then with Nuxt's build progress, long
// before it answers with the site.
test.beforeAll('the site is up', async ({ request }) => {
  test.setTimeout(300000)
  await expect
    .poll(async () => (await request.get('/')).text(), { timeout: 290000 })
    .toMatch(/<title[^>]*>Home \| Haven/)
})

// What the Druxt examples share: the bar over the site, the notes in its pages,
// the code behind each part, and "Try it".
test.describe('smoke: the example tools', () => {
  const bar = (page) => page.getByRole('navigation', { name: 'About this example' })
  const panel = (page, name) => page.getByRole('complementary', { name, exact: true })
  // The first is the page's own. A view in the page has one too.
  const note = (page) => panel(page, 'How this page works').first()

  // The buttons are there before Nuxt is ready to hear them.
  const press = (button, name, value) =>
    expect(async () => {
      if ((await button.getAttribute(name)) !== value) await button.click()
      await expect(button).toHaveAttribute(name, value, { timeout: 500 })
    }).toPass()

  test('one button hides the notes on every page', async ({ page }) => {
    await page.goto('/about')
    await expect(note(page)).toBeVisible()
    await press(bar(page).getByRole('button', { name: 'Notes' }), 'aria-pressed', 'false')
    await expect(note(page)).toBeHidden()
    await page.goto('/projects')
    await expect(content(page).getByRole('heading', { level: 1 })).toBeVisible()
    await expect(note(page)).toBeHidden()
  })

  test('a note folds out what Drupal answers', async ({ page }) => {
    await page.goto('/about')
    const raw = note(page).getByRole('button', { name: 'Raw JSON:API' })
    await press(raw, 'aria-expanded', 'true')
    await expect(note(page)).toContainText('/jsonapi/canvas_page/canvas_page')
    await expect(note(page)).toContainText('200 OK')
    await expect(note(page).getByRole('region', { name: 'The answer, as JSON' })).toContainText(
      '"canvas_page--canvas_page"'
    )
  })

  test('a note shows its own page again, after another page', async ({ page }) => {
    const raw = note(page).getByRole('button', { name: 'Raw JSON:API' })
    // The page asked for. A page on its way out can take its open note with it,
    // so each try is short.
    const asked = async () => {
      if ((await raw.getAttribute('aria-expanded')) !== 'true') await raw.click({ timeout: 1000 })
      await expect(note(page)).toContainText('200 OK', { timeout: 1000 })
      return (await note(page).innerText()).match(/canvas_page\/canvas_page\/[\w-]+/)[0]
    }
    let own
    await page.goto('/')
    await expect(async () => {
      own = await asked()
    }).toPass()
    await menu(page).getByRole('link', { name: 'About', exact: true }).click()
    await expect(page).toHaveURL(/about$/)
    await expect(async () => expect(await asked()).not.toBe(own)).toPass()
    await page.goBack()
    await expect(page).toHaveURL(/\/$/)
    await expect(async () => expect(await asked()).toBe(own)).toPass()
  })

  test('the components have names, and show the code that drew them', async ({ page }) => {
    await page.goto('/about')
    await press(bar(page).getByRole('button', { name: 'Components' }), 'aria-pressed', 'true')
    const part = page
      .getByRole('navigation', { name: 'Components on this page' })
      .getByRole('button', { name: 'Show the code of DruxtMenu' })
      .first()
    await part.focus()
    await page.keyboard.press('Enter')
    const code = panel(page, 'DruxtMenu')
    await expect(code).toContainText('components/druxt/menu/Default.vue')
    await expect(code).toContainText('<template>')
    await page.keyboard.press('Escape')
    await expect(code).toHaveCount(0)
    await expect(part).toBeFocused()
  })

  test('"Try it" opens a step, and shows its file', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 })
    await page.goto('/')
    const steps = panel(page, 'Try it')
    await expect(steps).toBeHidden()
    await press(bar(page).getByRole('button', { name: 'Try it' }), 'aria-expanded', 'true')
    await steps.getByRole('button', { name: 'Switch the daisyUI theme' }).click()
    await expect(steps.getByRole('link', { name: 'Go to the About page' })).toBeVisible()
    await steps.getByRole('button', { name: 'Show the code' }).click()
    await expect(panel(page, 'default.vue')).toContainText('data-theme="haven"')
  })

  // A page can have a part that looks like it, from a file the step leaves alone.
  test('"Show me" lights the part that the step changes', async ({ page }) => {
    await page.goto('/')
    const steps = panel(page, 'Try it')
    await press(bar(page).getByRole('button', { name: 'Try it' }), 'aria-expanded', 'true')
    await steps.getByRole('button', { name: 'Restyle the cards with daisyUI' }).click()
    await steps.getByRole('button', { name: 'Show me' }).click()
    await expect(page.locator('.druxt-example-lit')).toContainText('Accelerating the shift')
  })

  test('the bar does not cover the link to the content', async ({ page }) => {
    await page.goto('/')
    const skip = page.getByRole('link', { name: 'Skip to content' })
    await skip.focus()
    const { x, y, width, height } = await skip.boundingBox()
    const top = ([left, down]) => document.elementFromPoint(left, down).textContent.trim()
    expect(await page.evaluate(top, [x + width / 2, y + height / 2])).toBe('Skip to content')
  })

  test('the name in the bar goes to the other examples', async ({ page }) => {
    await page.goto('/about')
    await bar(page).getByLabel('Haven: go to another example').click()
    await expect(bar(page).getByRole('link', { name: /^Umami/ })).toBeVisible()
    await expect(bar(page).getByRole('link', { name: /^Commerce/ })).toBeVisible()
    await expect(bar(page).getByRole('link', { name: 'All examples' })).toBeVisible()
  })
})

test.describe('smoke', () => {
  test('the front page is the Canvas page Drupal names as its home', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Home \| Haven/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    for (const name of ['About', 'Projects', 'Blog']) {
      await expect(menu(page).getByRole('link', { name, exact: true })).toBeVisible()
    }
    // The billboard hero: a badge and a heading, each a Canvas component in a
    // group in the hero's slot.
    await expect(content(page).getByText('Did you know?', { exact: true })).toBeVisible()
    await expect(
      content(page).getByRole('heading', {
        level: 1,
        name: /The Amazon rainforest, once a carbon sink/,
      })
    ).toBeVisible()
    // A section with a header, and two heroes with a picture beside the text.
    await expect(
      content(page).getByRole('heading', { level: 2, name: 'Climate impact' })
    ).toBeVisible()
    await expect(
      content(page).getByRole('img', { name: 'A polar bear lies down on a bed of snow and ice.' })
    ).toBeVisible()
    await expect(
      content(page).getByRole('heading', {
        name: 'Melting ice, rising seas, and what we can do about it',
      })
    ).toBeVisible()
    await expect(
      content(page).getByText(/disappearing glaciers and rising sea levels/)
    ).toBeVisible()
    await expect(content(page).getByRole('button', { name: 'Read article' }).first()).toBeVisible()
    // Logo cards. The mock has no file for the theme's placeholder logo, so
    // each shows its description, which a picture that loads also carries.
    await expect(content(page).getByRole('img', { name: 'Placeholder brand logo' })).toHaveCount(5)
    // Icon cards, on a section whose ground is a picture.
    await expect(
      content(page).getByRole('img', { name: 'A close-up image of green leaves.' })
    ).toBeVisible()
    await expect(
      content(page).getByRole('heading', { name: 'Restoring ecosystems at scale' })
    ).toBeVisible()
    await expect(
      content(page).getByText(/Partnering with scientists and land managers/)
    ).toBeVisible()
    // Testimonial cards, side by side in a section of two columns.
    const first = await box(content(page).getByText(/It is unequivocal that human influence/))
    const second = await box(content(page).getByText(/Every small action counts/))
    expect(Math.abs(first.y - second.y)).toBeLessThan(2)
    expect(second.x).toBeGreaterThan(first.x + first.width)
    await expect(content(page).getByText('Climate scientist', { exact: true })).toBeVisible()
  })

  test('the server sends the front page with its components in it', async ({ page }) => {
    // The markup as the server sent it: what a crawler and a reader with
    // scripts off both get.
    const response = await page.request.get('/')
    expect(response.status()).toBe(200)
    const html = await response.text()
    expect(html).toMatch(/<html[^>]*\slang="en"/)
    expect(html).toMatch(/<h1[^>]*>\s*The Amazon rainforest, once a carbon sink/)
    expect(html).toMatch(/<h3[^>]*>\s*Restoring ecosystems at scale\s*</)
    // A row of the "Latest blog posts" view, which is Drupal's content.
    expect(html).toMatch(/<a[^>]*>\s*What the reefs are telling us\s*</)
  })

  test('the front page lists the latest blog posts, and one opens', async ({ page }) => {
    await page.goto('/')
    await expect(content(page).getByRole('heading', { name: 'Our latest insights' })).toBeVisible()
    for (const title of [
      'What the reefs are telling us',
      'Six months without a car: what actually changed',
      'What your local council can do about climate change right now',
    ]) {
      await expect(content(page).getByRole('link', { name: title })).toBeVisible()
    }
    await content(page).getByRole('link', { name: 'What the reefs are telling us' }).click()
    await expect(page).toHaveURL(/\/blog\/[^/]+\/what-reefs-are-telling-us$/)
    await expect(page).toHaveTitle(/What the reefs are telling us \| Haven/)
    await expect(
      content(page).getByRole('heading', { level: 1, name: 'What the reefs are telling us' })
    ).toBeVisible()
    await expect(content(page).getByText(/By Tomás Reyes/)).toBeVisible()
    await expect(content(page).getByText(/coral bleaching events are described/)).toBeVisible()
    // A picture an editor placed in the post's body.
    const picture = content(page).getByRole('img', {
      name: 'A close-up of a bleached part of a coral reef.',
    })
    await picture.scrollIntoViewIfNeeded()
    await expect.poll(() => picture.evaluate((image) => image.naturalWidth)).toBeGreaterThan(0)
  })

  test('the menu leads to the About page, each of its components drawn', async ({ page }) => {
    await page.goto('/')
    await menu(page).getByRole('link', { name: 'About', exact: true }).click()
    await expect(page).toHaveURL(/\/about$/)
    await expect(page).toHaveTitle(/About us \| Haven/)
    await expect(
      content(page).getByRole('heading', { level: 1, name: /We're a community of advocates/ })
    ).toBeVisible()
    await expect(content(page).getByText('About Haven', { exact: true })).toBeVisible()
    // The billboard hero's own picture, behind its content.
    await expect(
      content(page).getByRole('img', {
        name: /A perfectly flat lake reflects snow-covered mountains/,
      })
    ).toBeVisible()
    await expect(
      content(page).getByRole('heading', { level: 2, name: 'Our mission' })
    ).toBeVisible()
    await expect(content(page).getByText(/Haven was founded on a simple belief/)).toBeVisible()
    for (const value of ['Community first', 'Grounded in science', 'Built for the long haul']) {
      await expect(content(page).getByRole('heading', { name: value })).toBeVisible()
    }
    // A group that holds two buttons in a row, with space between them.
    const donate = await box(content(page).getByRole('button', { name: 'Donate now' }))
    const learn = await box(content(page).getByRole('button', { name: 'Learn more' }))
    expect(Math.abs(donate.y - learn.y)).toBeLessThan(2)
    expect(learn.x - (donate.x + donate.width)).toBeGreaterThan(8)
  })

  test('a button to a file in Drupal opens the file', async ({ page }) => {
    const file = '/sites/default/files/report.txt'
    await page.route(`**${file}`, (route) => route.fulfill({ body: 'The yearly report' }))
    // No button on the recorded pages leads to a file, so this one is given one.
    await page.route('**/jsonapi/canvas_page/canvas_page/*', async (route) => {
      const response = await route.fetch()
      const json = await response.json()
      for (const { inputs_resolved: inputs } of json.data.attributes.components) {
        if (inputs && inputs.label === 'Donate now') inputs.href = file
      }
      await route.fulfill({ response, json })
    })
    await page.goto('/')
    await menu(page).getByRole('link', { name: 'About', exact: true }).click()
    await content(page).getByRole('link', { name: 'Donate now' }).click()
    await expect(page.getByText('The yearly report')).toBeVisible()
  })

  test('the Blog page lists every post, beside a call to give', async ({ page }) => {
    await page.goto('/')
    await menu(page).getByRole('link', { name: 'Blog', exact: true }).click()
    await expect(page).toHaveURL(/\/blog$/)
    await expect(
      content(page).getByRole('heading', { level: 1, name: 'Inspiration for change' })
    ).toBeVisible()
    await expect(content(page).getByText('Our blog', { exact: true })).toBeVisible()
    // The rows of the "All blog posts" view, three to a row.
    const posts = [
      'What the reefs are telling us',
      'Six months without a car: what actually changed',
      'What your local council can do about climate change right now',
    ]
    const tops = []
    for (const title of posts)
      tops.push((await box(content(page).getByRole('link', { name: title }))).y)
    expect(Math.max(...tops) - Math.min(...tops)).toBeLessThan(2)
    // A grid of two columns: the words on the left, the buttons beside them.
    const words = await box(
      content(page).getByRole('heading', { name: /Haven is powered by people/ })
    )
    const donate = await box(content(page).getByRole('button', { name: 'Donate now' }))
    expect(donate.x).toBeGreaterThan(words.x + words.width - 1)
    expect(donate.y).toBeLessThan(words.y + words.height)
  })

  test('the Projects page lists the projects, and the featured one opens', async ({ page }) => {
    await page.goto('/projects')
    await expect(page).toHaveTitle(/Projects \| Haven/)
    await expect(
      content(page).getByRole('heading', { level: 1, name: 'Our work in action' })
    ).toBeVisible()
    for (const title of [
      'Rewilding the Greenway corridor',
      'Solarizing the south side',
      'Restoring the outer reef',
    ]) {
      await expect(content(page).getByRole('link', { name: title })).toBeVisible()
    }
    // The "Featured project" view, with its one row.
    await expect(content(page).getByText('Featured project', { exact: true })).toBeVisible()
    await expect(content(page).getByText(/Three years of coral transplantation/)).toBeVisible()
    await content(page).getByRole('link', { name: 'Read about the project' }).click()
    await expect(page).toHaveURL(/\/projects\/[^/]+\/restoring-outer-reef$/)
    await expect(
      content(page).getByRole('heading', { level: 1, name: 'Restoring the outer reef' })
    ).toBeVisible()
  })

  test("the footer's menu leads to the people who lead and the work on offer", async ({ page }) => {
    await page.goto('/')
    const secondary = page.getByRole('navigation', { name: 'Secondary' })
    await secondary.getByRole('link', { name: 'Leadership', exact: true }).click()
    await expect(page).toHaveURL(/\/leadership$/)
    await expect(
      content(page).getByRole('heading', { level: 2, name: 'Our leadership team' })
    ).toBeVisible()
    await expect(
      content(page).getByRole('img', {
        name: 'A headshot of a deer looking directly at the camera.',
      })
    ).toBeVisible()
    for (const name of ['Jordan Ellis', 'Maria Santos', 'David Park']) {
      await expect(content(page).getByRole('heading', { name, exact: true })).toBeVisible()
    }
    await expect(content(page).getByText(/Jordan has spent 15 years/)).toBeVisible()

    await secondary.getByRole('link', { name: 'Careers', exact: true }).click()
    await expect(page).toHaveURL(/\/careers$/)
    await expect(
      content(page).getByRole('heading', {
        level: 1,
        name: /Your chance to be a part of something that matters/,
      })
    ).toBeVisible()
    await expect(
      content(page).getByText(/I came to Haven with a background in community organizing/)
    ).toBeVisible()
    await expect(content(page).getByText('Isiah Julio', { exact: true }).first()).toBeVisible()
    await expect(content(page).getByRole('heading', { name: 'A culture of trust' })).toBeVisible()
  })

  test('the components the frontend owns are drawn on their page', async ({ page }) => {
    await page.goto('/canvas-external')
    await expect(page).toHaveTitle(/Frontend components \| Haven/)
    // A card, with one of Drupal's menus placed in its slot.
    await expect(content(page).getByRole('heading', { name: 'A Druxt card' })).toBeVisible()
    await expect(content(page).getByText('Props arrive as data.', { exact: true })).toBeVisible()
    const placed = content(page).getByRole('navigation', { name: 'main menu' })
    await expect(placed.getByRole('link', { name: 'Projects', exact: true })).toBeVisible()
    // A view: its rows from Drupal, or its own empty text from the mock,
    // which has no rows for it.
    await expect(
      content(page)
        .getByText('You have not created any pages yet.')
        .or(content(page).getByRole('link', { name: 'Careers', exact: true }))
    ).toBeVisible()
    // One piece of content, by its id.
    await expect(
      content(page).getByRole('link', { name: 'What the reefs are telling us' })
    ).toBeVisible()
  })

  test("Drupal's own page for a missing page is a Canvas page too", async ({ page }) => {
    await page.goto('/404')
    await expect(content(page).getByRole('img', { name: 'smiley-x-eyes icon' })).toBeVisible()
    await expect(
      content(page).getByText("The page you're trying to find doesn't exist.")
    ).toBeVisible()
    await content(page).getByRole('link', { name: 'Go back home' }).click()
    await expect(
      content(page).getByRole('heading', {
        level: 1,
        name: /The Amazon rainforest, once a carbon sink/,
      })
    ).toBeVisible()
  })

  test('a path Drupal does not know is a page that says so', async ({ page }) => {
    const response = await page.goto('/no-such-page')
    expect(response.status()).toBe(404)
    await expect(
      content(page).getByRole('heading', { level: 1, name: 'Page not found' })
    ).toBeVisible()
    await content(page).getByRole('link', { name: 'Go to the front page' }).click()
    await expect(
      content(page).getByRole('heading', {
        level: 1,
        name: /The Amazon rainforest, once a carbon sink/,
      })
    ).toBeVisible()
  })
})
