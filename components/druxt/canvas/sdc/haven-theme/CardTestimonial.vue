<!-- Haven's testimonial card, `sdc.haven_theme.card-testimonial`, as
     daisyUI's `card` and `avatar`: what somebody said, and who said it. When
     the portrait cannot be loaded, daisyUI's placeholder avatar shows the
     person's initials. -->
<template>
  <figure class="card h-full" :class="white ? 'border border-base-300 bg-base-100' : 'bg-base-200'">
    <div class="card-body gap-6">
      <blockquote class="text-lg">{{ text }}</blockquote>
      <figcaption class="flex items-center gap-4">
        <HavenMedia v-if="media.src" :media="media" class="h-12 w-12 shrink-0 rounded-full object-cover">
          <div slot="fallback" class="avatar placeholder">
            <div class="w-12 rounded-full bg-neutral text-neutral-content">{{ initials }}</div>
          </div>
        </HavenMedia>
        <span class="flex flex-col text-left">
          <component :is="cite ? 'a' : 'cite'" :href="cite" class="font-semibold not-italic">{{
            citeName
          }}</component>
          <span class="text-sm opacity-80">{{ citeText }}</span>
        </span>
      </figcaption>
    </div>
  </figure>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

import { linkable } from '~/utils/haven'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    citeName: { type: String, default: '' },
    citeText: { type: String, default: '' },
    citeUrl: { type: String, default: '' },
    media: { type: Object, default: () => ({}) },
    text: { type: String, default: '' },
  },
  computed: {
    cite: ({ citeUrl }) => (linkable(citeUrl) ? citeUrl : undefined),
    initials: ({ citeName }) =>
      citeName
        .split(/\s+/)
        .map((word) => word.charAt(0))
        .join('')
        .slice(0, 2)
        .toUpperCase(),
    // Canvas names this input `style`. Vue keeps that name for itself, so the
    // value is read from the instance.
    white: ({ canvas }) => (canvas.inputs || {}).style === 'white',
  },
}
</script>
