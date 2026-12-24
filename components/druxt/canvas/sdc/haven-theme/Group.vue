<!-- Haven's group, `sdc.haven_theme.group`: items in a row or a column, on a
     ground of their own when the group has a background. -->
<template>
  <div class="flex" :class="[direction, gap, items, self, corners, inset, surface, stretch ? 'h-full w-full' : '']">
    <slot name="group_slot" />
  </div>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { RADIUS, SURFACE } from '~/utils/haven'

const DIRECTION = { row: 'flex-row flex-wrap', column: 'flex-col' }
const GAP = { sm: 'gap-2', md: 'gap-4', lg: 'gap-8', xl: 'gap-16' }
// Where the group's items sit within it.
const ITEMS = {
  start: 'items-start justify-start',
  center: 'items-center justify-center',
  end: 'items-end justify-end',
}
// Where the group sits within what holds it.
const SELF = { start: 'self-start', center: 'self-center', end: 'self-end' }
const PADDING = { sm: 'p-6', md: 'p-8', lg: 'p-12', xl: 'p-16' }

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    background: { type: String, default: '' },
    flexAlign: { type: String, default: 'center' },
    flexDirection: { type: String, default: 'column' },
    flexGap: { type: String, default: '' },
    itemsAlign: { type: String, default: 'start' },
    padding: { type: String, default: '' },
    radius: { type: String, default: '' },
    stretch: { type: Boolean, default: false },
  },
  computed: {
    corners: ({ radius }) => RADIUS[radius],
    direction: ({ flexDirection }) => DIRECTION[flexDirection] || DIRECTION.column,
    gap: ({ flexGap }) => GAP[flexGap],
    inset: ({ padding }) => PADDING[padding],
    items: ({ itemsAlign }) => ITEMS[itemsAlign] || ITEMS.start,
    self: ({ flexAlign }) => SELF[flexAlign] || SELF.center,
    surface: ({ background }) => SURFACE[background] || '',
  },
}
</script>
