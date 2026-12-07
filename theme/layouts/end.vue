<script setup lang="ts">
import CitecFooter from '../components/CitecFooter.vue'
import CitecSectionDecor from '../components/CitecSectionDecor.vue'
</script>

<template>
  <div class="slidev-layout end w-full h-full">
    <CitecSectionDecor :show-diagonal-panel="true" />
    <div class="citec-end-content my-auto">
      <slot>THANK YOU</slot>
    </div>
    <CitecFooter variant="compact" />
  </div>
</template>
