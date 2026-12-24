<!-- Haven's image, `sdc.haven_theme.image`: a picture cut to a shape, with a
     caption when it has one. -->
<template>
  <figure class="flex w-full flex-col gap-2">
    <HavenMedia v-if="media.src" :media="media" class="h-auto w-full object-cover" :class="[shape, corners]" />
    <figcaption v-if="caption" class="text-sm text-base-content/70">{{ caption }}</figcaption>
  </figure>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { RADIUS, RATIO } from '~/utils/haven'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    caption: { type: String, default: '' },
    media: { type: Object, default: () => ({}) },
    radius: { type: String, default: 'small' },
    size: { type: String, default: '4:3' },
  },
  computed: {
    corners: ({ radius }) => RADIUS[radius],
    shape: ({ size }) => RATIO[size],
  },
}
</script>
