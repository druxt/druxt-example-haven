<!-- A body an editor wrote in Drupal, which arrives as HTML that Drupal has
     passed through the field's text format. A picture in it is one of
     Drupal's image styles. When that cannot be loaded, as on the mock, which
     serves originals only, the picture falls back to its original file. -->
<template>
  <div class="rich-text" @error.capture="failed" v-html="html" />
</template>

<script>
import { original } from '~/utils/content'

export default {
  props: {
    html: { type: String, default: '' },
  },
  // A picture that failed before Vue took the page over sent its error to
  // nobody.
  mounted() {
    for (const image of this.$el.querySelectorAll('img')) {
      if (image.complete && !image.naturalWidth) this.restore(image)
    }
  },
  methods: {
    failed({ target }) {
      if (target.tagName === 'IMG') this.restore(target)
    },
    restore(image) {
      const src = original(image.currentSrc || image.src)
      // Once only: an original that fails too stays failed.
      if (!src || image.dataset.original) return
      image.dataset.original = 'true'
      // The other sizes of the picture are image styles too.
      if (image.parentNode.tagName === 'PICTURE') {
        for (const other of image.parentNode.querySelectorAll('source')) other.remove()
      }
      image.removeAttribute('srcset')
      image.src = src
    },
  },
}
</script>
