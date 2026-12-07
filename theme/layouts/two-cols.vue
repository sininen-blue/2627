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
  <div class="slidev-layout two-columns w-full h-full flex flex-col" :class="props.layoutClass">
    <div class="citec-two-cols-grid">
      <div class="col-left" :class="props.class">
        <slot />
        <slot name="left" />
      </div>
      <div class="col-right" :class="props.class">
        <slot name="right" />
      </div>
    </div>
    <CitecFooter variant="full" />
  </div>
</template>
