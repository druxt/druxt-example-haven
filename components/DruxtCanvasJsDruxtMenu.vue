<!-- A code component, "Druxt menu": one of Drupal's menus, by its name,
     drawn by Druxt's own menu component. -->
<template>
  <nav :aria-label="`${menu} menu`">
    <DruxtMenu :name="menu" />
  </nav>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    menu: { type: String, default: 'main' },
  },
}
</script>
