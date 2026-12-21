<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import confetti from 'canvas-confetti'
import { ArrowRight, Flame, Sparkles } from 'lucide-vue-next'

defineProps({
  extras: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['continue'])

const rootRef = ref(null)
const candleBlown = ref(false)
const showSmoke = ref(false)

let ctx = null

function blowCandle() {
  if (candleBlown.value) return
  candleBlown.value = true
  showSmoke.value = true

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!prefersReduced) {
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.45 },
      colors: ['#FF6B9E', '#EC4899', '#FBCFE8', '#E2A396', '#FDE68A'],
    })
  }
}

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced || !rootRef.value) return

  ctx = gsap.context(() => {
    gsap.fromTo(
      rootRef.value,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    )
  }, rootRef.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

<template>
  <section
    ref="rootRef"
    class="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-12 text-center"
    aria-label="19th Birthday Wish"
  >
    <!-- Part 1: Interactive Make-a-Wish / Blow the Candle Card -->
    <div class="glass-card w-full max-w-xl rounded-[2rem] p-6 sm:p-8">
      <div
        class="mb-2 inline-flex items-center gap-1.5 rounded-full bg-pink-100/80 px-3 py-1 text-[11px] font-semibold tracking-widest text-pink-600 uppercase"
      >
        <Sparkles class="h-3.5 w-3.5" aria-hidden="true" />
        <span>19th Wish Ritual</span>
      </div>

      <h2 class="font-serif text-2xl font-semibold text-[#4A1C32] sm:text-3xl">
        {{ candleBlown ? extras.wishRevealedTitle : extras.wishTitle }}
      </h2>

      <!-- Interactive SVG Cake + Candle -->
      <div class="relative mx-auto my-5 flex h-44 w-48 items-center justify-center">
        <button
          type="button"
          @click="blowCandle"
          :disabled="candleBlown"
          :aria-label="candleBlown ? 'Candle blown out' : 'Blow out the 19th birthday candle'"
          class="group relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 rounded-2xl p-2"
          :class="candleBlown ? 'cursor-default' : 'cursor-pointer'"
        >
          <svg width="160" height="150" viewBox="0 0 160 150" fill="none">
            <!-- Soft Glow behind flame -->
            <circle
              v-if="!candleBlown"
              cx="80"
              cy="28"
              r="20"
              fill="#FDE68A"
              opacity="0.35"
              class="animate-pulse"
            />

            <!-- Smoke Wisps after blowing -->
            <g v-if="showSmoke" class="animate-smoke">
              <path
                d="M78 36 C74 28, 84 22, 79 12"
                stroke="#C996A8"
                stroke-width="2"
                stroke-linecap="round"
                opacity="0.7"
              />
              <path
                d="M84 34 C88 26, 80 18, 86 10"
                stroke="#E2A396"
                stroke-width="1.6"
                stroke-linecap="round"
                opacity="0.6"
              />
            </g>

            <!-- Candle Flame -->
            <g v-if="!candleBlown" class="animate-flame">
              <path
                d="M80 12 C87 22, 87 32, 80 35 C73 32, 73 22, 80 12 Z"
                fill="#F59E0B"
              />
              <path
                d="M80 18 C84 24, 84 31, 80 33 C76 31, 76 24, 80 18 Z"
                fill="#FEF08A"
              />
            </g>

            <!-- Candle Wick -->
            <line x1="80" y1="35" x2="80" y2="42" stroke="#4A1C32" stroke-width="2" stroke-linecap="round" />

            <!-- Candle Stick -->
            <rect x="74" y="42" width="12" height="30" rx="4" fill="#FFF0F5" stroke="#FF6B9E" stroke-width="1.5" />
            <path d="M74 52 L86 47 M74 62 L86 57" stroke="#F9A8D4" stroke-width="2" />

            <!-- Top Cake Tier -->
            <rect x="42" y="70" width="76" height="30" rx="10" fill="#FFD1E3" stroke="#FFFFFF" stroke-width="2" />
            <!-- Top Frosting Drip -->
            <path
              d="M42 78 Q50 86 58 78 Q66 87 74 78 Q82 87 90 78 Q98 86 106 78 Q112 84 118 78 L118 72 Q118 70 110 70 L50 70 Q42 70 42 72 Z"
              fill="#FFFFFF"
              opacity="0.9"
            />

            <!-- Bottom Cake Tier -->
            <rect x="28" y="96" width="104" height="34" rx="12" fill="#FF9EC0" stroke="#FFFFFF" stroke-width="2" />
            <path
              d="M28 106 Q38 114 48 106 Q58 115 68 106 Q78 115 88 106 Q98 115 108 106 Q118 114 132 106 L132 98 Q132 96 124 96 L36 96 Q28 96 28 98 Z"
              fill="#FFF0F5"
            />

            <!-- Rose-Gold "19" Badge on Cake -->
            <circle cx="80" cy="116" r="10" fill="#FFFFFF" stroke="#E2A396" stroke-width="1.5" />
            <text
              x="80"
              y="120"
              text-anchor="middle"
              fill="#4A1C32"
              font-size="10"
              font-weight="700"
              font-family="Playfair Display, serif"
            >
              19
            </text>

            <!-- Cake Plate -->
            <ellipse cx="80" cy="133" rx="64" ry="7" fill="#FFFFFF" opacity="0.85" />
          </svg>
        </button>
      </div>

      <p v-if="!candleBlown" class="mx-auto max-w-md text-sm leading-relaxed text-[#7A3E5B]">
        {{ extras.wishInstruction }}
      </p>

      <div
        v-else
        class="mx-auto max-w-md rounded-2xl border border-pink-200/80 bg-white/75 p-4 text-sm leading-relaxed text-[#4A1C32] shadow-sm"
      >
        {{ extras.wishRevealedMessage }}
      </div>

      <div v-if="!candleBlown" class="mt-5">
        <button
          type="button"
          @click="blowCandle"
          class="btn-rose-primary inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
        >
          <Flame class="h-4 w-4" aria-hidden="true" />
          <span>{{ extras.wishButtonLabel }}</span>
        </button>
      </div>
    </div>

    <!-- Continue to Photo Scrapbook -->
    <div class="mt-9">
      <button
        type="button"
        @click="emit('continue')"
        class="btn-rose-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
      >
        <span>{{ extras.continueLabel }}</span>
        <ArrowRight class="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  </section>
</template>
