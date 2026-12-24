<!-- Haven's text, `sdc.haven_theme.text`: what an editor wrote in Canvas's
     text editor. -->
<template>
  <!-- The resolved input: Canvas has passed it through its own text format,
       which allows paragraphs, lists, links and emphasis, and nothing else. -->
  <div class="rich-text" :class="[size, color, split]" v-html="text" />
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

// The sizes are Tailwind's own class names, so the value Drupal sends is the
// class. They are listed here so that Tailwind writes them.
const SIZES = ['text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl']
const COLORS = { default: '', inverted: 'text-base-100', primary: 'text-primary' }
const COLUMNS = { '2 columns': 'md:columns-2 md:gap-8', '3 columns': 'md:columns-3 md:gap-8' }

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    columns: { type: String, default: '1 column' },
    text: { type: String, default: '' },
    textColor: { type: String, default: 'default' },
    textSize: { type: String, default: 'normal' },
  },
  computed: {
    color: ({ textColor }) => COLORS[textColor],
    size: ({ textSize }) => (SIZES.includes(textSize) ? textSize : 'text-base'),
    split: ({ columns }) => COLUMNS[columns],
  },
}
</script>
