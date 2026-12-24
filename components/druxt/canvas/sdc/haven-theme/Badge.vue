<!-- Haven's badge, `sdc.haven_theme.badge`, as daisyUI's `badge`: a short
     label over a heading, with an icon. -->
<template>
  <span class="badge badge-lg gap-2 py-4 font-semibold" :class="look">
    <HavenIcon v-if="iconFirst" :name="icon" class="h-4 w-4" />
    {{ label }}
    <HavenIcon v-if="!iconFirst" :name="icon" class="h-4 w-4" />
  </span>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

const STYLES = {
  primary: 'badge-primary',
  secondary: 'badge-secondary',
  accent: 'badge-accent',
}

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    // Haven's own default, which Drupal uses when an editor picks none.
    icon: { type: String, default: 'rocket' },
    iconFirst: { type: Boolean, default: true },
    label: { type: String, default: '' },
  },
  computed: {
    // Canvas names this input `style`. Vue keeps that name for itself, so the
    // value is read from the instance.
    look: ({ canvas }) => STYLES[(canvas.inputs || {}).style] || STYLES.primary,
  },
}
</script>
