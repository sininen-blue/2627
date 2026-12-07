<script setup lang="ts">
import CitecFooter from '../components/CitecFooter.vue'
</script>

<template>
  <div class="slidev-layout quote citec-content-slide w-full h-full">
    <div class="citec-slide-inner justify-center">
      <div class="citec-quote-content">
        <slot />
      </div>
    </div>
    <CitecFooter variant="full" />
  </div>
</template>
