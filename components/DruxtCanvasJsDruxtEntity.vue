<!-- A code component, "Druxt entity": one piece of Drupal's content, by its
     type and id, drawn by Druxt's own entity component in the view mode the
     editor picked. -->
<template>
  <div v-if="uuid" class="page-width my-8">
    <div class="max-w-md">
      <DruxtEntity :type="`${entityType}--${bundle}`" :uuid="uuid" :mode="viewMode" />
    </div>
  </div>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    bundle: { type: String, default: '' },
    entityType: { type: String, default: 'node' },
    uuid: { type: String, default: '' },
    viewMode: { type: String, default: 'default' },
  },
}
</script>
