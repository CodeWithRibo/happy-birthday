<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { Heart, RotateCcw, Sparkles } from 'lucide-vue-next'

defineProps({
  outro: {
    type: Object,
    required: true,
  },
  recipient: {
    type: Object,
    required: true,
  },
  sender: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['replay'])
const cardRef = ref(null)

let ctx = null

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced || !cardRef.value) return

  ctx = gsap.context(() => {
    gsap.fromTo(
      cardRef.value,
      { opacity: 0, y: 26, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'power3.out' }
    )
  }, cardRef.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

<template>
  <section
    class="relative z-20 flex min-h-[72vh] w-full max-w-xl items-center justify-center px-4 py-10 text-center"
    aria-label="Closing Birthday Note"
  >
    <div ref="cardRef" class="glass-card relative w-full rounded-[2rem] p-7 sm:p-10">
      <div
        class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-pink-100/90 text-pink-500 shadow-inner"
        aria-hidden="true"
      >
        <Heart class="h-5 w-5 fill-pink-500" />
      </div>

      <div
        class="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-pink-600 uppercase"
      >
        <Sparkles class="h-3.5 w-3.5" aria-hidden="true" />
        <span>{{ outro.eyebrow }}</span>
      </div>

      <h2 class="font-serif text-3xl font-semibold text-[#4A1C32] sm:text-4xl">
        {{ outro.title }}
      </h2>

      <p class="mt-4 text-sm leading-relaxed text-[#7A3E5B] sm:text-base">
        {{ outro.message }}
      </p>

      <div class="mt-6 border-t border-pink-200/70 pt-5">
        <p class="text-xs font-medium text-[#7A3E5B]/85">{{ outro.signature }}</p>
        <p class="font-script mt-1 text-3xl text-[#4A1C32]">
          {{ sender.name }}
        </p>
        <p class="mt-1 text-[11px] font-semibold tracking-widest text-pink-500 uppercase">
          {{ recipient.milestoneLabel }} ♥
        </p>
      </div>

      <div class="mt-7">
        <button
          type="button"
          @click="emit('replay')"
          :aria-label="outro.replayLabel"
          class="btn-rose-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2"
        >
          <RotateCcw class="h-4 w-4" aria-hidden="true" />
          <span>{{ outro.replayLabel }}</span>
        </button>
      </div>
    </div>
  </section>
</template>
