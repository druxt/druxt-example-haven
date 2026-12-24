<!--
  Haven's heading, `sdc.haven_theme.heading`: every heading on a Canvas page.

  TRY IT
  Swap the {{ headingText }} line below, the - line for the + line:
    - {{ headingText }}
    + Druxt: {{ headingText }}
  and save. Every heading on the page changes, with no reload.

  HOW IT WORKS
  @druxt-contrib/canvas looks for a component named after the Canvas
  component's id. This file's path makes it DruxtCanvasSdcHavenThemeHeading,
  so it draws `sdc.haven_theme.heading`. The values an editor gave the heading
  in Drupal arrive as props: heading_text is headingText.
-->
<template>
  <component
    :is="`h${level}`"
    class="text-balance font-bold tracking-tight"
    :class="[size, color, side]"
  >
    <HavenLink :url="url">
      {{ headingText }}
    </HavenLink>
  </component>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

// Haven's names for a heading's size. Each steps down on a narrow screen.
const SIZES = {
  'heading-responsive-8xl': 'text-5xl sm:text-7xl lg:text-8xl',
  'heading-responsive-7xl': 'text-4xl sm:text-6xl lg:text-7xl',
  'heading-responsive-6xl': 'text-4xl sm:text-5xl lg:text-6xl',
  'heading-responsive-5xl': 'text-3xl sm:text-4xl lg:text-5xl',
  'heading-responsive-4xl': 'text-3xl lg:text-4xl',
  'heading-responsive-3xl': 'text-2xl lg:text-3xl',
  'heading-responsive-2xl': 'text-xl lg:text-2xl',
  'heading-responsive-xl': 'text-lg lg:text-xl',
  'heading-responsive-lg': 'text-lg',
}
// The size of a heading whose size is "default": the one for its level.
const LEVELS = {
  1: SIZES['heading-responsive-6xl'],
  2: SIZES['heading-responsive-4xl'],
  3: SIZES['heading-responsive-3xl'],
  4: SIZES['heading-responsive-2xl'],
  5: SIZES['heading-responsive-xl'],
  6: SIZES['heading-responsive-lg'],
}
// Haven's "default" is its primary colour, and "text-default" the page's own
// text colour.
const COLORS = {
  default: 'text-primary',
  inverted: 'text-base-100',
  secondary: 'text-secondary',
  accent: 'text-accent',
  'text-default': 'text-base-content',
}

// The side is always said, since a billboard centres the text inside it.
const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' }

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    align: { type: String, default: 'left' },
    headingText: { type: String, default: '' },
    level: { type: [Number, String], default: 2 },
    textColor: { type: String, default: 'default' },
    textSize: { type: String, default: 'default' },
    url: { type: String, default: '' },
  },
  computed: {
    color: ({ textColor }) => COLORS[textColor] || COLORS.default,
    side: ({ align }) => ALIGN[align] || ALIGN.left,
    size: ({ level, textSize }) => SIZES[textSize] || LEVELS[level] || LEVELS[2],
  },
}
</script>
