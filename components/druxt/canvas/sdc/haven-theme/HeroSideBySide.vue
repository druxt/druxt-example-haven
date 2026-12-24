<!-- Haven's side-by-side hero, `sdc.haven_theme.hero-side-by-side`, as
     daisyUI's `hero` with a figure: a picture on one side and the content on
     the other. On a phone the picture is above the content, or below it. -->
<template>
  <div :class="havenSection ? '' : 'page-width'">
    <div class="hero rounded-box" :class="[surface, padding ? 'p-6 lg:p-12' : '']">
      <div class="hero-content w-full max-w-none gap-8 p-0 lg:gap-16" :class="[narrow, wide]">
        <HavenMedia
          v-if="media.src"
          :media="media"
          class="w-full rounded-box object-cover shadow-xl lg:w-1/2"
          :class="shape"
        />
        <div class="flex w-full flex-1 flex-col items-start gap-6">
          <slot name="hero_slot" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { RATIO, SURFACE } from '~/utils/haven'

export default {
  mixins: [DruxtCanvasComponentMixin],
  // A hero placed straight on the page, outside any section, keeps to the
  // page's width itself.
  inject: { havenSection: { default: null } },
  props: {
    background: { type: String, default: '' },
    heroFlexDirectionMobile: { type: String, default: 'vertical' },
    imagePosition: { type: String, default: 'left' },
    imageSize: { type: String, default: '4:3' },
    media: { type: Object, default: () => ({}) },
    padding: { type: Boolean, default: false },
  },
  computed: {
    narrow: ({ heroFlexDirectionMobile }) =>
      heroFlexDirectionMobile === 'vertical-reverse' ? 'flex-col-reverse' : 'flex-col',
    shape: ({ imageSize }) => RATIO[imageSize] || RATIO['4:3'],
    surface: ({ background }) => SURFACE[background] || '',
    wide: ({ imagePosition }) => (imagePosition === 'right' ? 'lg:flex-row-reverse' : 'lg:flex-row'),
  },
}
</script>
