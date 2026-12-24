<!-- Haven's billboard hero, `sdc.haven_theme.hero-billboard`, as daisyUI's
     `hero`: a picture that fills the band, an overlay as dark as the editor
     asked for, and the content over both. With no picture the dark ground
     stays, so light text can still be read. -->
<template>
  <section class="hero relative isolate overflow-hidden bg-neutral text-base-100" :class="tall">
    <HavenMedia
      v-if="media.src"
      :media="media"
      backdrop
      class="absolute inset-0 -z-10 h-full w-full object-cover"
      :style="{ objectPosition }"
    />
    <!-- daisyUI's overlay is half dark. The editor's own amount replaces it. -->
    <div class="hero-overlay" :style="{ '--tw-bg-opacity': shade }" />
    <div class="hero-content page-width py-16" :class="place">
      <div
        class="flex max-w-3xl flex-col gap-6"
        :class="[
          centered ? 'items-center text-center' : 'items-start',
          // Light text straight on a picture takes a shadow, to be read on
          // the picture's light parts.
          contentBackground ? 'card bg-base-100 p-8 text-base-content shadow-xl' : 'drop-shadow-lg',
        ]"
      >
        <slot name="hero_slot" />
      </div>
    </div>
  </section>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

const HEIGHT = {
  full: 'min-h-screen',
  large: 'min-h-[70vh]',
  ribbon: 'min-h-[22rem]',
}
// Where the content sits in the band.
const POSITION = {
  'top-left': 'justify-start self-start',
  'center-left': 'justify-start',
  'bottom-left': 'justify-start self-end',
  'hero-center': 'justify-center',
}

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    contentBackground: { type: Boolean, default: false },
    flexPosition: { type: String, default: 'center-left' },
    height: { type: String, default: 'full' },
    media: { type: Object, default: () => ({}) },
    objectPosition: { type: String, default: 'center' },
    overlayOpacity: { type: String, default: '0%' },
  },
  computed: {
    centered: ({ flexPosition }) => flexPosition === 'hero-center',
    place: ({ flexPosition }) => POSITION[flexPosition] || POSITION['center-left'],
    shade: ({ overlayOpacity }) => (parseFloat(overlayOpacity) || 0) / 100,
    tall: ({ height }) => HEIGHT[height] || HEIGHT.full,
  },
}
</script>
