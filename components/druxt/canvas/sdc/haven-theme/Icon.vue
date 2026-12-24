<!-- Haven's icon, `sdc.haven_theme.icon`: one of Phosphor's icons on its
     own. With nothing beside it to say what it means, it carries its name. -->
<template>
  <span role="img" :aria-label="`${icon} icon`" class="inline-flex text-primary">
    <HavenIcon :name="icon" :class="size" />
  </span>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { ICON_SIZE } from '~/utils/haven'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    icon: { type: String, default: 'rocket' },
    iconSize: { type: String, default: 'small' },
  },
  computed: {
    size: ({ iconSize }) => ICON_SIZE[iconSize] || ICON_SIZE.small,
  },
}
</script>
