<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import { Music, Sparkles, VolumeX } from 'lucide-vue-next'

defineProps({
  config: {
    type: Object,
    required: true,
  },
  age: {
    type: Number,
    default: 19,
  },
})

const emit = defineEmits(['accept', 'decline'])
const cardRef = ref(null)

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced || !cardRef.value) return

  gsap.fromTo(
    cardRef.value,
    { opacity: 0, y: 28, scale: 0.94 },
    { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'power3.out' }
  )
})
</script>

<template>
  <div
    class="fixed inset-0 z-40 flex items-center justify-center px-4 py-6"
    role="dialog"
    aria-modal="true"
    aria-labelledby="music-modal-title"
  >
    <div
      ref="cardRef"
      class="glass-card relative w-full max-w-md overflow-hidden rounded-3xl p-7 text-center sm:p-9"
    >
      <!-- Subtle top rose-gold accent line -->
      <div
        class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF6B9E] via-[#EC4899] to-[#E2A396] text-white shadow-lg shadow-pink-300/40"
        aria-hidden="true"
      >
        <Music class="h-6 w-6" />
      </div>

      <div
        class="mb-3 inline-flex items-center gap-1.5 rounded-full border border-pink-200/80 bg-pink-50/80 px-3 py-1 text-[11px] font-semibold tracking-widest text-[#7A3E5B] uppercase"
      >
        <Sparkles class="h-3 w-3 text-pink-500" aria-hidden="true" />
        <span>{{ config.eyebrow }} • {{ age }}</span>
      </div>

      <h1
        id="music-modal-title"
        class="font-serif text-2xl font-semibold leading-snug text-[#4A1C32] sm:text-[1.7rem]"
      >
        {{ config.question }}
      </h1>

      <p class="mt-2.5 text-sm leading-relaxed text-[#7A3E5B]">
        {{ config.subtitle }}
      </p>

      <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          @click="emit('accept')"
          class="btn-rose-primary inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2"
        >
          <span>{{ config.acceptLabel }} ♪</span>
        </button>

        <button
          type="button"
          @click="emit('decline')"
          class="btn-rose-ghost inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2"
        >
          <VolumeX class="h-4 w-4 text-[#7A3E5B]" aria-hidden="true" />
          <span>{{ config.declineLabel }}</span>
        </button>
      </div>
    </div>
  </div>
</template>
