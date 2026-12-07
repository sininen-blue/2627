<script setup lang="ts">
import CitecFooter from '../components/CitecFooter.vue'

const props = defineProps({
  class: {
    type: String,
    default: '',
  },
  layoutClass: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="slidev-layout two-cols-header citec-content-slide w-full h-full" :class="props.layoutClass">
    <div class="citec-two-cols-header-grid">
      <div class="col-header">
        <slot />
      </div>
      <div class="col-left" :class="props.class">
        <slot name="left" />
      </div>
      <div class="col-right" :class="props.class">
        <slot name="right" />
      </div>
      <div class="col-bottom" :class="props.class">
        <slot name="bottom" />
      </div>
    </div>
    <CitecFooter variant="full" />
  </div>
</template>
