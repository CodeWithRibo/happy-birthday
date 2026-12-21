<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'

const props = defineProps({
  lines: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['complete'])

const rootRef = ref(null)
const lineRefs = ref([])

let ctx = null
let reducedTimer = null

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) {
    // Show first line briefly or sequence cleanly without motion
    reducedTimer = setTimeout(() => emit('complete'), 2200)
    return
  }

  ctx = gsap.context(() => {
    const tl = gsap.timeline({
      onComplete: () => emit('complete'),
    })

    lineRefs.value.forEach((el, idx) => {
      if (!el) return
      const holdDuration = props.lines[idx]?.duration ?? 2.2

      tl.fromTo(
        el,
        { opacity: 0, y: 26, filter: 'blur(6px)', scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          scale: 1,
          duration: 0.75,
          ease: 'power3.out',
        }
      )
        .to({}, { duration: holdDuration * 0.65 })
        .to(el, {
          opacity: 0,
          y: -22,
          filter: 'blur(4px)',
          duration: 0.55,
          ease: 'power2.in',
        })
    })
  }, rootRef.value)
})

onBeforeUnmount(() => {
  clearTimeout(reducedTimer)
  ctx?.revert()
})
</script>

<template>
  <section
    ref="rootRef"
    class="relative flex min-h-[70vh] w-full max-w-2xl items-center justify-center px-5 text-center"
    aria-label="Birthday Story"
  >
    <div class="relative flex min-h-[180px] w-full items-center justify-center">
      <p
        v-for="(line, idx) in lines"
        :key="line.id"
        :ref="(el) => (lineRefs[idx] = el)"
        class="pointer-events-none absolute inset-x-0 font-serif text-2xl font-medium leading-relaxed text-[#4A1C32] opacity-0 sm:text-4xl sm:leading-snug"
      >
        <span
          v-for="(seg, sIdx) in line.segments"
          :key="sIdx"
          :class="
            seg.highlight
              ? 'text-rose-gold-gradient italic font-semibold'
              : 'text-[#4A1C32]'
          "
        >
          {{ seg.text }}
        </span>
      </p>
    </div>
  </section>
</template>
