<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'

const props = defineProps({
  recipient: {
    type: Object,
    required: true,
  },
  intro: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['complete'])

const rootRef = ref(null)
const badgeRef = ref(null)
const greetingRef = ref(null)
const subtitleRef = ref(null)
const sparklesRef = ref([])

let ctx = null
let reducedTimer = null

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) {
    reducedTimer = setTimeout(() => emit('complete'), 1800)
    return
  }

  ctx = gsap.context(() => {
    const tl = gsap.timeline({
      onComplete: () => emit('complete'),
    })

    tl.fromTo(
      badgeRef.value,
      { opacity: 0, y: 16, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: 'power3.out' }
    )
      .fromTo(
        greetingRef.value,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
        '-=0.3'
      )
      .fromTo(
        sparklesRef.value,
        { opacity: 0, scale: 0, rotate: -30 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: 'back.out(2)',
        },
        '-=0.45'
      )
      .fromTo(
        subtitleRef.value,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.35'
      )
      .to({}, { duration: 2.0 })
      .to(rootRef.value, {
        opacity: 0,
        y: -18,
        duration: 0.65,
        ease: 'power2.inOut',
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
    class="relative flex min-h-[70vh] w-full max-w-2xl flex-col items-center justify-center px-4 text-center"
    aria-label="Birthday Greeting"
  >
    <!-- 19th Milestone Pill -->
    <div
      ref="badgeRef"
      class="glass-card mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#7A3E5B] uppercase"
    >
      <span class="h-1.5 w-1.5 rounded-full bg-pink-500" aria-hidden="true" />
      <span>{{ intro.badge }}</span>
      <span class="font-serif italic text-pink-600">• {{ recipient.age }}</span>
    </div>

    <!-- Greeting & Sparkles -->
    <div ref="greetingRef" class="relative inline-block">
      <!-- Sparkle 1 -->
      <svg
        :ref="(el) => (sparklesRef[0] = el)"
        class="absolute -top-5 -left-6 h-5 w-5 text-pink-400 sm:-left-9 sm:h-6 sm:w-6"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
      </svg>

      <!-- Sparkle 2 -->
      <svg
        :ref="(el) => (sparklesRef[1] = el)"
        class="absolute -top-3 -right-6 h-4 w-4 text-[#E2A396] sm:-right-8 sm:h-5 sm:w-5"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
      </svg>

      <!-- Sparkle 3 -->
      <svg
        :ref="(el) => (sparklesRef[2] = el)"
        class="absolute -bottom-3 right-2 h-3.5 w-3.5 text-pink-500"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
      </svg>

      <h1 class="font-serif text-4xl font-semibold tracking-tight text-[#4A1C32] sm:text-6xl">
        {{ intro.greetingPrefix }}
        <span class="font-script ml-1 text-5xl font-normal text-rose-gold-gradient sm:text-7xl">
          {{ recipient.name }}
        </span>
      </h1>
    </div>

    <p
      ref="subtitleRef"
      class="mt-5 max-w-md text-base font-medium leading-relaxed text-[#7A3E5B] sm:text-lg"
    >
      {{ intro.subtitle }}
    </p>
  </section>
</template>
