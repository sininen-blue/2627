<script setup lang="ts">
import citecLogo from '../assets/citec-logo.png'
import fsuuLogo from '../assets/fsuu-logo.png'

defineProps({
  /**
   * 'full' renders the full corner stripes + stepped yellow line (Pages 3, 4, 5).
   * 'compact' renders the low-profile footer geometry without upper slate stripes (Page 2).
   */
  variant: {
    type: String as () => 'full' | 'compact',
    default: 'full',
  },
  institution: {
    type: String,
    default: 'FATHER SATURNINO URIOS UNIVERSITY | COLLEGE OF INFORMATION TECHNOLOGY, ENTERTAINMENT, AND COMPUTING',
  },
})
</script>

<template>
  <div class="citec-footer pointer-events-none select-none" aria-hidden="true">
    <!-- Full bottom-left tech corner geometry (Pages 3-5) -->
    <svg
      v-if="variant === 'full'"
      class="citec-footer-svg"
      viewBox="0 0 1440 172"
      preserveAspectRatio="none"
    >
      <!-- Slate-blue diagonal stripes -->
      <polygon fill="var(--citec-slate)" points="70.3,83.3 2.7,26.2 32.7,26.2 93.8,83.3" />
      <polygon fill="var(--citec-slate)" points="110.9,83.3 43.3,26.2 73.4,26.2 134.4,83.3" />
      <polygon fill="var(--citec-slate)" points="156.5,83.3 88.9,26.2 118.9,26.2 180.0,83.3" />
      <polygon fill="var(--citec-slate)" points="98.4,117.6 -10.4,26.2 -40,26.2 -40,117.6" />

      <!-- Stepped bright yellow accent line -->
      <polygon
        fill="var(--citec-yellow-line)"
        points="145.0,0.9 -40,0.9 -40,10.8 141.0,10.8 191.7,59.7 258.0,59.7 403.0,148.8 408.2,140.3 260.8,49.8 195.7,49.8"
      />

      <!-- Purple logo wedge & parallel slash -->
      <polygon fill="var(--citec-purple)" points="0,172 0,78.7 195.1,78.7 346.5,172" />
      <polygon fill="var(--citec-purple)" points="214.0,78.7 365.5,172 331.8,172 245.0,78.7" />

      <!-- Full-width bottom purple bar -->
      <rect x="0" y="134.7" width="1440" height="37.3" fill="var(--citec-purple)" />
    </svg>

    <!-- Compact bottom-left corner geometry (Page 2) -->
    <svg
      v-else
      class="citec-footer-svg citec-footer-svg--compact"
      viewBox="0 0 1440 93"
      preserveAspectRatio="none"
    >
      <!-- Yellow diagonal slash -->
      <polygon fill="var(--citec-yellow-line)" points="282.5,0 299.5,0 403.0,68.8 408.2,60.4" />
      <polygon fill="var(--citec-yellow-line)" points="286.0,0 304.0,0 395.0,58.0 377.0,58.0" />

      <!-- Purple logo wedge & parallel slash -->
      <polygon fill="var(--citec-purple)" points="0,93 0,0 195.1,0 346.5,93" />
      <polygon fill="var(--citec-purple)" points="214.0,0 365.5,93 331.8,93 245.0,0" />

      <!-- Full-width bottom purple bar -->
      <rect x="0" y="55.7" width="1440" height="37.3" fill="var(--citec-purple)" />
    </svg>

    <!-- FSUU + CITEC seals on bottom-left purple wedge -->
    <div class="citec-footer-logos">
      <img :src="fsuuLogo" alt="FSUU Seal" class="citec-footer-seal" />
      <img :src="citecLogo" alt="CITEC Seal" class="citec-footer-seal" />
    </div>

    <!-- Institutional footer caption -->
    <div class="citec-footer-text">
      {{ institution }}
    </div>
  </div>
</template>
