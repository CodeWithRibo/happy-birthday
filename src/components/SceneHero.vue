<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import confetti from 'canvas-confetti'
import { ArrowRight, Sparkles } from 'lucide-vue-next'

const props = defineProps({
  hero: {
    type: Object,
    required: true,
  },
  recipient: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['continue'])

const rootRef = ref(null)
const polaroidRef = ref(null)
const hatRef = ref(null)
const charRefs = ref([])
const subRef = ref(null)
const ctaRef = ref(null)
const showCta = ref(false)
const imageFailed = ref(false)

const headlineChars = computed(() => Array.from(props.hero.headline))

let ctx = null
let ctaTimeout = null

function fireCelebrationConfetti() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) return

  const palette = ['#FF6B9E', '#EC4899', '#FBCFE8', '#E2A396', '#F5CFC4', '#FFF0F5']

  confetti({
    particleCount: 75,
    spread: 76,
    origin: { y: 0.58 },
    colors: palette,
  })

  setTimeout(() => {
    confetti({
      particleCount: 45,
      angle: 60,
      spread: 58,
      origin: { x: 0.1, y: 0.65 },
      colors: palette,
    })
    confetti({
      particleCount: 45,
      angle: 120,
      spread: 58,
      origin: { x: 0.9, y: 0.65 },
      colors: palette,
    })
  }, 260)
}

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) {
    showCta.value = true
    return
  }

  ctx = gsap.context(() => {
    const tl = gsap.timeline()

    tl.fromTo(
      polaroidRef.value,
      { opacity: 0, y: 34, scale: 0.9, rotate: -7 },
      { opacity: 1, y: 0, scale: 1, rotate: -2, duration: 0.9, ease: 'back.out(1.4)' }
    )
      .fromTo(
        hatRef.value,
        { opacity: 0, y: -22, scale: 0.6, rotate: -18 },
        { opacity: 1, y: 0, scale: 1, rotate: -8, duration: 0.65, ease: 'back.out(2)' },
        '-=0.45'
      )
      .fromTo(
        charRefs.value,
        { opacity: 0, y: 20, scale: 0.85 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.032,
          ease: 'back.out(1.6)',
          onStart: fireCelebrationConfetti,
        },
        '-=0.3'
      )
      .fromTo(
        subRef.value,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        '-=0.25'
      )
  }, rootRef.value)

  ctaTimeout = setTimeout(async () => {
    showCta.value = true
    await nextTick()
    if (ctaRef.value) {
      gsap.fromTo(
        ctaRef.value,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }
      )
    }
  }, 2000)
})

onBeforeUnmount(() => {
  clearTimeout(ctaTimeout)
  ctx?.revert()
})
</script>

<template>
  <section
    ref="rootRef"
    class="relative z-20 flex min-h-[78vh] w-full max-w-3xl flex-col items-center justify-center px-4 py-10 text-center"
    aria-label="Happy 19th Birthday Reveal"
  >
    <!-- Polaroid Frame + Responsively Anchored Crown/Hat -->
    <div class="relative mt-6 mb-7 sm:mt-8">
      <!-- Birthday Crown / Party Hat SVG cleanly positioned above top-right corner of Polaroid -->
      <div
        ref="hatRef"
        class="pointer-events-none absolute -top-9 -right-3 z-20 sm:-top-11 sm:-right-5"
        aria-hidden="true"
      >
        <svg class="h-14 w-14 drop-shadow-md sm:h-16 sm:w-16" viewBox="0 0 64 64" fill="none">
          <!-- Party Hat Cone -->
          <path d="M14 54 L34 10 L54 50 Z" fill="url(#hatGrad)" stroke="#FFFFFF" stroke-width="2" />
          <!-- Polka dots -->
          <circle cx="33" cy="28" r="2.6" fill="#FFF0F5" />
          <circle cx="27" cy="41" r="2.8" fill="#FDE68A" />
          <circle cx="40" cy="40" r="2.5" fill="#FFF0F5" />
          <!-- Pom-pom -->
          <circle cx="34" cy="9" r="5.5" fill="#FFE4EC" stroke="#FF6B9E" stroke-width="1.5" />
          <!-- Scallop brim -->
          <path
            d="M14 54 Q21 58 28 53 Q35 58 42 52 Q48 56 54 50"
            stroke="#FFF"
            stroke-width="3"
            stroke-linecap="round"
            fill="none"
          />
          <defs>
            <linearGradient id="hatGrad" x1="14" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
              <stop stop-color="#FF6B9E" />
              <stop offset="1" stop-color="#E2A396" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <!-- Aesthetic Polaroid Photo Frame -->
      <div
        ref="polaroidRef"
        class="glass-card relative w-[250px] rounded-2xl bg-white/90 p-3 pb-5 shadow-2xl shadow-pink-300/35 sm:w-[290px] sm:p-3.5 sm:pb-6"
      >
        <!-- Washi Tape SVG Detail -->
        <div
          class="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2"
          aria-hidden="true"
        >
          <div class="h-6 w-20 rounded-sm border border-pink-200/70 bg-pink-200/60 backdrop-blur-xs" />
        </div>

        <!-- Photo Area with Graceful Keepsake Fallback -->
        <div class="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#FFE4EC] via-[#FFF0F5] to-[#FADADD]">
          <img
            v-if="hero.photoUrl && !imageFailed"
            :src="hero.photoUrl"
            :alt="hero.photoAlt"
            class="h-full w-full object-cover"
            @error="imageFailed = true"
          />

          <!-- Fallback 19th Keepsake Illustration (renders if user hasn't added a photo yet) -->
          <div
            v-else
            class="flex h-full w-full flex-col items-center justify-center p-4 text-center"
          >
            <div class="mb-2 flex h-16 w-16 items-center justify-center rounded-full border border-white bg-white/75 shadow-sm">
              <span class="font-serif text-3xl font-bold italic text-rose-gold-gradient">19</span>
            </div>
            <p class="font-script text-3xl text-[#4A1C32]">{{ recipient.name }}</p>
            <p class="mt-1 text-[11px] font-medium tracking-widest text-[#7A3E5B]/75 uppercase">
              {{ recipient.dateLabel }}
            </p>
          </div>
        </div>

        <!-- Polaroid Caption Footer -->
        <div class="mt-3 flex items-center justify-between px-1">
          <span class="font-script text-xl text-[#4A1C32] sm:text-2xl">
            {{ hero.polaroidCaption }}
          </span>
          <span class="text-[10px] font-semibold tracking-widest text-[#7A3E5B]/70 uppercase">
            {{ hero.polaroidDate }}
          </span>
        </div>
      </div>
    </div>

    <!-- Staggered Letter Reveal Headline -->
    <h1
      class="font-serif text-4xl font-bold tracking-tight text-[#4A1C32] sm:text-6xl"
      :aria-label="hero.headline"
    >
      <span
        v-for="(char, index) in headlineChars"
        :key="index"
        :ref="(el) => (charRefs[index] = el)"
        class="inline-block"
        :class="char === ' ' ? 'w-2 sm:w-3' : 'text-rose-gold-gradient'"
        aria-hidden="true"
      >
        {{ char === ' ' ? '\u00A0' : char }}
      </span>
    </h1>

    <p
      ref="subRef"
      class="mt-3 max-w-lg text-sm font-medium leading-relaxed text-[#7A3E5B] sm:text-base"
    >
      {{ hero.subheadline }}
    </p>

    <!-- Continue to Interactive Wish & Memory Cards -->
    <div v-if="showCta" ref="ctaRef" class="mt-7">
      <button
        type="button"
        @click="emit('continue')"
        class="btn-rose-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2"
      >
        <Sparkles class="h-4 w-4" aria-hidden="true" />
        <span>{{ hero.continueLabel }}</span>
        <ArrowRight class="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  </section>
</template>
