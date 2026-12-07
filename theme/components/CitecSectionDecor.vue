<script setup lang="ts">
defineProps({
  /**
   * Show the diagonal soft sky/lavender right-side panel (PDF Page 2).
   */
  showDiagonalPanel: {
    type: Boolean,
    default: true,
  },
})
</script>

<template>
  <div class="citec-section-decor pointer-events-none select-none" aria-hidden="true">
    <svg
      class="citec-section-svg"
      viewBox="0 0 1440 810"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="citec-tri-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#1d4ed8" />
          <stop offset="55%" stop-color="#6d4aff" />
          <stop offset="100%" stop-color="#d46ef5" />
        </linearGradient>
        <linearGradient id="citec-sky-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="var(--citec-diagonal-start)" />
          <stop offset="100%" stop-color="var(--citec-diagonal-end)" />
        </linearGradient>
      </defs>

      <!-- Right-side diagonal panel (PDF Page 2) -->
      <polygon
        v-if="showDiagonalPanel"
        fill="url(#citec-sky-grad)"
        points="547,0 1440,0 1440,810 1230,810"
      />

      <!-- Top-center slate-blue angled bar -->
      <polygon fill="var(--citec-slate)" points="582,-22 1196,-22 992,110 377,110" />

      <!-- Top-left bright yellow angled band -->
      <polygon fill="var(--citec-yellow-line)" points="525,23 -12,23 -12,193 116,111.5 529,109" />

      <!-- Top-left deep navy polygon -->
      <polygon fill="var(--citec-navy-poly)" points="525,-5 -12,-5 -12,165.5 116,84.2 529,81.6" />

      <!-- Top-left 4 diagonal yellow slashes -->
      <polygon fill="var(--citec-yellow-line)" points="121.8,94.8 114.5,90.0 179.7,-6.7 187.0,-1.8" />
      <polygon fill="var(--citec-yellow-line)" points="164.1,94.8 156.8,90.0 222.0,-6.7 229.3,-1.8" />
      <polygon fill="var(--citec-yellow-line)" points="211.9,94.8 204.6,90.0 269.8,-6.7 277.1,-1.8" />
      <polygon fill="var(--citec-yellow-line)" points="268.3,94.8 261.0,90.0 326.2,-6.7 333.5,-1.8" />

      <!-- Thin magenta underline accents -->
      <polygon fill="var(--citec-magenta-line)" points="17.3,196.9 107.3,139.6 111.6,146.4 21.6,203.6" />
      <rect x="136.2" y="131.6" width="353.6" height="8" fill="var(--citec-magenta-line)" />

      <!-- Top-center deep navy main header polygon -->
      <polygon fill="var(--citec-navy-poly)" points="582,-50 1196,-50 992,81.8 377,81.8" />

      <!-- Bottom-right overlapping triangles -->
      <polygon fill="var(--citec-slate)" points="910.2,597.4 1105,810 715,810" />
      <polygon fill="url(#citec-tri-grad)" points="987.5,570.9 1205,810 770,810" />

      <!-- Yellow diagonal accent lines on front triangle -->
      <line x1="960" y1="600" x2="1059" y2="710" stroke="var(--citec-yellow-line)" stroke-width="11" />
      <line x1="935" y1="631" x2="1034" y2="741" stroke="var(--citec-yellow-line)" stroke-width="11" />
    </svg>
  </div>
</template>
