<!-- Every menu DruxtMenu renders, as daisyUI's `menu` in a row: the list its
     items sit in. DruxtMenu writes each item, and its link, into the slot. -->
<template>
  <ul v-if="items.length" class="menu menu-horizontal flex-wrap gap-1 p-0">
    <slot />
  </ul>
</template>

<script>
import { DruxtMenuMixin } from 'druxt-menu'

export default {
  mixins: [DruxtMenuMixin],
  inheritAttrs: false,
}
</script>
