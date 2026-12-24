<!-- An image from a media input. When the file cannot be loaded, its
     description stands in its place: the mock has the files editors uploaded,
     and not the theme's own placeholder images. A backdrop, which has words
     over it, keeps the description for a screen reader and shows nothing, so
     the ground behind it stays. A `fallback` slot replaces the description
     with something of the caller's, such as a person's initials. -->
<template>
  <img
    v-if="src && !failed"
    ref="image"
    :src="src"
    :alt="alt"
    :width="media.width || undefined"
    :height="media.height || undefined"
    @error="failed = true"
  />
  <span v-else-if="src && backdrop" role="img" :aria-label="alt" />
  <div v-else-if="src && $slots.fallback" role="img" :aria-label="alt"><slot name="fallback" /></div>
  <span
    v-else-if="src"
    role="img"
    :aria-label="alt"
    class="flex items-center justify-center overflow-hidden break-words bg-base-300 p-4 text-center text-sm text-base-content/70"
    >{{ alt }}</span
  >
</template>

<script>
import { source } from '~/utils/haven'

export default {
  props: {
    backdrop: { type: Boolean, default: false },
    media: { type: Object, default: () => ({}) },
  },
  data: () => ({ failed: false }),
  computed: {
    alt: ({ media }) => media.alt || '',
    src: ({ media }) => source(media),
  },
  watch: {
    src() {
      this.failed = false
    },
  },
  // An image that failed before Vue took the page over sent its error to
  // nobody.
  mounted() {
    const { image } = this.$refs
    if (image && image.complete && !image.naturalWidth) this.failed = true
  },
}
</script>
