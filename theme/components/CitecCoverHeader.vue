<script setup lang="ts">
import citecLogo from '../assets/citec-logo.png'
import fsuuLogo from '../assets/fsuu-logo.png'

defineProps({
  college: {
    type: String,
    default: 'COLLEGE OF INFORMATION TECHNOLOGY, ENTERTAINMENT, AND COMPUTING',
  },
  university: {
    type: String,
    default: 'Father Saturnino Urios University',
  },
  address: {
    type: String,
    default: 'San Francisco St, Butuan City, 8600 Agusan Del Norte',
  },
})
</script>

<template>
  <header class="citec-cover-header select-none">
    <!-- Top full-width purple accent bar -->
    <div class="citec-cover-topbar" />

    <div class="citec-cover-header-row">
      <!-- College & University text -->
      <div class="citec-cover-org">
        <div class="citec-cover-college">{{ college }}</div>
        <div class="citec-cover-address">
          <strong>{{ university }}</strong>
          <span class="mx-1.5 opacity-60">|</span>
          <span>{{ address }}</span>
        </div>
      </div>

      <!-- Top-right purple badge with FSUU & CITEC seals -->
      <div class="citec-cover-badge">
        <img :src="fsuuLogo" alt="FSUU Seal" class="citec-cover-seal" />
        <img :src="citecLogo" alt="CITEC Seal" class="citec-cover-seal" />
      </div>
    </div>
  </header>
</template>
