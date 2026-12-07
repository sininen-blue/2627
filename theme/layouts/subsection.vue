<!--
  Matches PDF Page 3 (Gold Title Banner + Dark Subsection Pill on the left + Body Content on the right).

  Usage A (simple frontmatter `subsection` + `::right::` or plain body):
  ---
  layout: subsection
  subsection: SUBSECTION TITLE
  ---
  # TITLE
  ::right::
  - Bullet 1
  - Bullet 2

  Usage B (left slot + right slot, just like `two-cols-header`):
  ---
  layout: subsection
  subsection: SUBSECTION TITLE
  ---
  # TITLE
  ::left::
  Optional extra figure under the pill
  ::right::
  - Bullet 1
-->
<script setup lang="ts">
import CitecFooter from '../components/CitecFooter.vue'

defineProps({
  subsection: {
    type: String,
    default: '',
  },
  class: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="slidev-layout subsection citec-content-slide w-full h-full">
    <div class="citec-two-cols-header-grid">
      <div class="col-header">
        <slot />
      </div>
      <div class="col-left flex flex-col items-center justify-center gap-4" :class="$props.class">
        <div v-if="subsection" class="citec-subsection-pill">
          {{ subsection }}
        </div>
        <slot name="left" />
      </div>
      <div class="col-right flex flex-col justify-center" :class="$props.class">
        <slot name="right" />
      </div>
      <div class="col-bottom" :class="$props.class">
        <slot name="bottom" />
      </div>
    </div>
    <CitecFooter variant="full" />
  </div>
</template>
