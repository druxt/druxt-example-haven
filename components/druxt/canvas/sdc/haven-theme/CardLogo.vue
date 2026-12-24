<!-- Haven's logo card, `sdc.haven_theme.card-logo`, as daisyUI's `card`: a
     partner's logo on a tinted ground, and a link when it has an address. -->
<template>
  <component :is="tag" v-bind="link" class="card h-full" :class="[surface, corners]">
    <div class="card-body items-center justify-center p-6">
      <HavenMedia v-if="media.src" :media="media" class="max-h-14 w-auto rounded-lg object-contain" />
    </div>
  </component>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { RADIUS, SURFACE, internal, linkable } from '~/utils/haven'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    backgroundColor: { type: String, default: 'muted' },
    borderRadius: { type: String, default: 'small' },
    media: { type: Object, default: () => ({}) },
    url: { type: String, default: '' },
  },
  computed: {
    corners: ({ borderRadius }) => RADIUS[borderRadius],
    link: ({ tag, url }) => (tag === 'NuxtLink' ? { to: url } : tag === 'a' ? { href: url } : {}),
    surface: ({ backgroundColor }) => SURFACE[backgroundColor] || SURFACE.muted,
    tag: ({ url }) => (!linkable(url) ? 'div' : internal(url) ? 'NuxtLink' : 'a'),
  },
}
</script>
