<script setup lang="ts">
import { computed } from 'vue'
import CitecFooter from '../components/CitecFooter.vue'
import { handleBackground } from '../layoutHelper'

const props = defineProps({
  image: {
    type: String,
    default: '',
  },
  class: {
    type: String,
    default: '',
  },
  backgroundSize: {
    type: String,
    default: 'cover',
  },
})

const style = computed(() => handleBackground(props.image, false, props.backgroundSize))
</script>

<template>
  <div class="grid grid-cols-2 w-full h-full auto-rows-fr">
    <div class="w-full h-full" :style="style" />
    <div class="slidev-layout default citec-content-slide" :class="props.class">
      <div class="citec-slide-inner citec-body-slot">
        <slot />
      </div>
      <CitecFooter variant="compact" />
    </div>
  </div>
</template>
