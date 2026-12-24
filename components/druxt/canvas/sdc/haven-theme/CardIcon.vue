<!--
  Haven's icon card, `sdc.haven_theme.card-icon`, as daisyUI's `card`: an
  icon, a title and some text, and a link when the card has an address.

  TRY IT
  Swap the <h3> line below, the - line for the + line:
    - <h3 class="card-title">{{ text }}</h3>
    + <h3 class="card-title italic underline decoration-accent">{{ text }}</h3>
  and save. The title of every card slants and takes a yellow underline.

  HOW IT WORKS
  `card`, `card-body` and `card-title` are daisyUI's component classes. The
  rest are Tailwind's utilities. Tailwind writes the CSS for a class the first
  time it reads the name in a file, and `accent` is a colour of the theme in
  tailwind.config.js.
-->
<template>
  <article
    class="card relative h-full"
    :class="[surface, corners, shape, url ? 'transition-shadow hover:shadow-xl' : '']"
  >
    <div class="card-body" :class="[color, align]">
      <span class="inline-flex" :class="[side, mark]">
        <HavenIcon :name="icon" :class="size" />
      </span>
      <component :is="tag" v-bind="link" :class="url ? COVER : ''">
        <h3 class="card-title">{{ text }}</h3>
      </component>
      <div v-if="description" class="rich-text [&_a]:relative [&_a]:z-10" v-html="description" />
    </div>
  </article>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { ICON_SIZE, RADIUS, SURFACE, internal, linkable } from '~/utils/haven'

const SIDE = { left: 'self-start', center: 'self-center', right: 'self-end' }
const COLORS = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  accent: 'text-accent',
  inverted: 'text-base-100',
}
const SHAPE = { square: 'aspect-square', '4:3': 'aspect-[4/3]', '16:9': 'aspect-video' }

// The title is the link, and its ::after covers the card, so all of the card
// can be clicked. The description's own links sit above that cover: a link
// around the whole card could not hold them.
const COVER = "no-underline after:absolute after:inset-0 after:content-['']"

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    backgroundColor: { type: String, default: '' },
    borderRadius: { type: String, default: 'medium' },
    // Canvas's own text format has filtered it: paragraphs, lists and links.
    description: { type: String, default: '' },
    icon: { type: String, default: 'rocket' },
    iconAlign: { type: String, default: 'center' },
    iconSize: { type: String, default: 'large' },
    text: { type: String, default: '' },
    textAlign: { type: String, default: 'center' },
    textColor: { type: String, default: '' },
    tileSize: { type: String, default: '' },
    url: { type: String, default: '' },
  },
  data: () => ({ COVER }),
  computed: {
    // daisyUI's `card-title` is a flex row, which text alignment does not move.
    align: ({ textAlign }) =>
      ({
        center: 'text-center [&_.card-title]:justify-center',
        right: 'text-right [&_.card-title]:justify-end',
      }[textAlign] || ''),
    color: ({ textColor }) => COLORS[textColor],
    corners: ({ borderRadius }) => RADIUS[borderRadius],
    link: ({ tag, url }) => (tag === 'NuxtLink' ? { to: url } : tag === 'a' ? { href: url } : {}),
    // Under light text the icon takes the theme's accent, to stand out.
    mark: ({ textColor }) => (textColor === 'inverted' ? 'text-accent' : ''),
    shape: ({ tileSize }) => SHAPE[tileSize],
    side: ({ iconAlign, textAlign }) => SIDE[iconAlign] || SIDE[textAlign] || SIDE.center,
    size: ({ iconSize }) => ICON_SIZE[iconSize] || ICON_SIZE.large,
    // Light text cannot be read on the muted ground, so there the card is
    // daisyUI's `glass`, which shows the section's picture through it.
    surface: ({ backgroundColor, textColor }) =>
      backgroundColor === 'muted' && textColor === 'inverted'
        ? 'glass'
        : SURFACE[backgroundColor] || 'border border-base-300 bg-base-100',
    // The title's link, to a page of this site or elsewhere.
    tag: ({ url }) => (!linkable(url) ? 'div' : internal(url) ? 'NuxtLink' : 'a'),
  },
}
</script>
