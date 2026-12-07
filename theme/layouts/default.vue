<script setup lang="ts">
import CitecFooter from '../components/CitecFooter.vue'
</script>

<template>
  <div class="slidev-layout default citec-content-slide w-full h-full">
    <div class="citec-slide-inner citec-body-slot">
      <slot />
    </div>
    <CitecFooter variant="full" />
  </div>
</template>
