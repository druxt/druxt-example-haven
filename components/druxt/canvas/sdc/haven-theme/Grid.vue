<!-- Haven's grid, `sdc.haven_theme.grid`: columns inside a section or a
     group. -->
<template>
  <div class="mx-auto w-full" :class="span">
    <div class="grid w-full min-w-0 items-center gap-6 [&>*]:min-w-0" :class="[narrow, wide, swap]">
      <slot name="main_slot" />
    </div>
  </div>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { MOBILE_COLUMNS, WIDTH, columnsOf } from '~/utils/haven'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    columns: { type: String, default: '2 columns' },
    mobileColumns: { type: [String, Number], default: '1' },
    reverseMobile: { type: Boolean, default: false },
    width: { type: String, default: '100%' },
  },
  computed: {
    narrow: ({ mobileColumns }) => MOBILE_COLUMNS[mobileColumns] || MOBILE_COLUMNS[1],
    span: ({ width }) => WIDTH[width],
    swap: ({ reverseMobile }) => (reverseMobile ? 'max-md:[&>*:last-child]:order-first' : ''),
    wide: ({ columns }) => columnsOf(columns),
  },
}
</script>
