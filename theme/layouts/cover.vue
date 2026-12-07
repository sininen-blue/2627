<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'
import CitecCoverHeader from '../components/CitecCoverHeader.vue'
import { handleBackground, resolveAssetUrl } from '../layoutHelper'

const props = defineProps({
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

const { $slidev } = useSlideContext()

const themeCfg = computed(() => ($slidev?.themeConfigs || {}) as Record<string, any>)

const resolvedCourseCode = computed(() => props.courseCode || themeCfg.value.courseCode || '')
const resolvedFaculty = computed(() => props.faculty || themeCfg.value.faculty || '')
const resolvedFacultyRole = computed(() => {
  if (props.facultyRole)
    return props.facultyRole
  if (themeCfg.value.facultyRole)
    return themeCfg.value.facultyRole
  return resolvedFaculty.value ? 'CITEC FACULTY' : ''
})
const resolvedFacultyPhoto = computed(() => {
  const raw = props.facultyPhoto || themeCfg.value.facultyPhoto || ''
  return raw ? resolveAssetUrl(raw) : ''
})

const hasFacultyBlock = computed(() => Boolean(resolvedFaculty.value || resolvedFacultyPhoto.value))
const hasCustomBg = computed(() => Boolean(props.background && !['#', 'rgb', 'hsl'].some(v => props.background.startsWith(v))))
const bgStyle = computed(() => props.background ? handleBackground(props.background, true) : {})

// Exact 13-pill color cycle from Template [CITEC-FSUU].pdf Page 1
const pillColors = [
  '#a63892',
  '#401f71',
  '#8b819f',
  '#31296f',
  '#341b31',
  '#a63892',
  '#401f71',
  '#8b819f',
  '#31296f',
  '#341b31',
  '#a63892',
  '#401f71',
  '#8b819f',
]
</script>

<template>
  <div
    class="slidev-layout cover w-full h-full"
    :class="{ 'has-custom-bg': hasCustomBg }"
    :style="bgStyle"
  >
    <CitecCoverHeader />

    <div class="citec-cover-body">
      <div class="citec-cover-main">
        <div v-if="resolvedCourseCode" class="citec-course-code">
          {{ resolvedCourseCode }}
        </div>

        <div class="citec-cover-slot" :class="{ 'has-course-code': Boolean(resolvedCourseCode) }">
          <slot />
        </div>

        <div class="citec-cover-pills" aria-hidden="true">
          <span
            v-for="(color, idx) in pillColors"
            :key="idx"
            class="citec-cover-pill"
            :style="{ backgroundColor: color }"
          />
        </div>
      </div>

      <div v-if="hasFacultyBlock" class="citec-cover-faculty">
        <div v-if="resolvedFacultyPhoto" class="citec-faculty-avatar-wrap">
          <img :src="resolvedFacultyPhoto" :alt="resolvedFaculty || 'Faculty'" class="citec-faculty-avatar" />
        </div>
        <div v-if="resolvedFaculty" class="citec-faculty-name">
          {{ resolvedFaculty }}
        </div>
        <div v-if="resolvedFacultyRole" class="citec-faculty-role">
          {{ resolvedFacultyRole }}
        </div>
      </div>
    </div>
  </div>
</template>
