<script setup lang="ts">
import CoverLayout from './cover.vue'

defineProps({
  background: {
    type: String,
    default: '',
  },
  courseCode: {
    type: String,
    default: '',
  },
  faculty: {
    type: String,
    default: '',
  },
  facultyRole: {
    type: String,
    default: '',
  },
  facultyPhoto: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <CoverLayout
    :background="background"
    :course-code="courseCode"
    :faculty="faculty"
    :faculty-role="facultyRole"
    :faculty-photo="facultyPhoto"
  >
    <slot />
  </CoverLayout>
</template>
