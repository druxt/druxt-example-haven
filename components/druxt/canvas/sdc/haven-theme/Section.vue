<!-- Haven's section, `sdc.haven_theme.section`: a band of the page, with a
     header, a grid of columns and a footer. Its ground is a colour, or a
     picture under a veil of that colour. -->
<template>
  <section :class="restrictWidth && grounded ? 'page-width' : ''" :style="margins">
    <div
      class="relative isolate overflow-hidden"
      :class="[surface, restrictWidth && grounded ? 'rounded-box' : '']"
      :style="paddings"
    >
      <template v-if="backgroundMedia.src">
        <HavenMedia :media="backgroundMedia" backdrop class="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div class="absolute inset-0 -z-10" :class="veil" />
      </template>
      <div class="page-width">
        <div class="mx-auto flex w-full flex-col gap-10" :class="span">
          <header v-if="sectionHeader && $scopedSlots.header_slot">
            <slot name="header_slot" />
          </header>
          <div class="grid w-full min-w-0 gap-6 [&>*]:min-w-0" :class="[narrow, wide, swap]">
            <slot name="main_slot" />
          </div>
          <footer v-if="sectionFooter && $scopedSlots.footer_slot">
            <slot name="footer_slot" />
          </footer>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { MOBILE_COLUMNS, SURFACE, WIDTH, columnsOf, length } from '~/utils/haven'

// The colour over a background picture, thin enough to show the picture and
// thick enough to read text on.
const VEIL = {
  primary: 'bg-primary/85',
  secondary: 'bg-secondary/85',
  accent: 'bg-accent/85',
  muted: 'bg-base-200/85',
  white: 'bg-base-100/85',
}

export default {
  mixins: [DruxtCanvasComponentMixin],
  // A view placed in the section lays its rows out in the columns the section
  // names: components/druxt/view/ reads this.
  provide() {
    return { havenSection: this }
  },
  props: {
    backgroundColor: { type: String, default: '' },
    backgroundMedia: { type: Object, default: () => ({}) },
    columns: { type: String, default: '1 column' },
    marginBlockEnd: { type: [String, Number], default: 0 },
    marginBlockStart: { type: [String, Number], default: 0 },
    mobileColumns: { type: [String, Number], default: '1' },
    paddingBlockEnd: { type: [String, Number], default: 0 },
    paddingBlockStart: { type: [String, Number], default: 0 },
    restrictWidth: { type: Boolean, default: false },
    reverseMobile: { type: Boolean, default: false },
    sectionFooter: { type: Boolean, default: true },
    sectionHeader: { type: Boolean, default: true },
    viewsColumns: { type: String, default: '' },
    width: { type: String, default: '100%' },
  },
  computed: {
    grounded: ({ backgroundColor, backgroundMedia }) => !!(backgroundColor || backgroundMedia.src),
    // Haven gives a section's space in pixels, so it is a style, not a class.
    margins: ({ marginBlockEnd, marginBlockStart }) => ({
      marginBlockStart: length(marginBlockStart),
      marginBlockEnd: length(marginBlockEnd),
    }),
    narrow: ({ mobileColumns }) => MOBILE_COLUMNS[mobileColumns] || MOBILE_COLUMNS[1],
    paddings: ({ paddingBlockEnd, paddingBlockStart }) => ({
      paddingBlockStart: length(paddingBlockStart),
      paddingBlockEnd: length(paddingBlockEnd),
    }),
    span: ({ width }) => WIDTH[width],
    surface: ({ backgroundColor }) => SURFACE[backgroundColor] || '',
    // On a phone, the last item first.
    swap: ({ reverseMobile }) => (reverseMobile ? 'max-md:[&>*:last-child]:order-first' : ''),
    veil: ({ backgroundColor }) => VEIL[backgroundColor] || 'bg-neutral/60',
    wide: ({ columns }) => columnsOf(columns),
  },
}
</script>
