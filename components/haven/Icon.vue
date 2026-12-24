<!-- One of Phosphor's icons, by its name. It is decoration: the text beside
     it says what it means. -->
<template>
  <svg
    v-if="path"
    class="inline-block shrink-0"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 256 256"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path :d="path" />
  </svg>
</template>

<script>
import icons from '~/utils/icons'

export default {
  props: {
    name: { type: String, default: '' },
  },
  computed: {
    path: ({ name }) => icons[name],
  },
}
</script>
