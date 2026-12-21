<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const parallax = ref({ x: 0, y: 0 })

const particles = [
  { id: 1, type: 'bokeh', left: '8%', size: 42, duration: '18s', delay: '-2s', drift: '22px', opacity: 0.35 },
  { id: 2, type: 'heart', left: '16%', size: 14, duration: '14s', delay: '-6s', drift: '-18px', opacity: 0.45 },
  { id: 3, type: 'sparkle', left: '25%', size: 16, duration: '16s', delay: '-1s', drift: '14px', opacity: 0.55 },
  { id: 4, type: 'bokeh', left: '34%', size: 58, duration: '21s', delay: '-9s', drift: '-24px', opacity: 0.28 },
  { id: 5, type: 'heart', left: '46%', size: 12, duration: '15s', delay: '-4s', drift: '20px', opacity: 0.42 },
  { id: 6, type: 'sparkle', left: '57%', size: 18, duration: '13s', delay: '-7s', drift: '-16px', opacity: 0.5 },
  { id: 7, type: 'bokeh', left: '68%', size: 48, duration: '19s', delay: '-11s', drift: '26px', opacity: 0.3 },
  { id: 8, type: 'heart', left: '78%', size: 15, duration: '16s', delay: '-3s', drift: '-20px', opacity: 0.48 },
  { id: 9, type: 'sparkle', left: '88%', size: 14, duration: '15s', delay: '-8s', drift: '15px', opacity: 0.52 },
  { id: 10, type: 'bokeh', left: '93%', size: 36, duration: '20s', delay: '-5s', drift: '-14px', opacity: 0.32 },
]

function handlePointerMove(event) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) return
  const nx = (event.clientX / window.innerWidth - 0.5) * 18
  const ny = (event.clientY / window.innerHeight - 0.5) * 18
  parallax.value = { x: nx, y: ny }
}

onMounted(() => {
  window.addEventListener('pointermove', handlePointerMove, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', handlePointerMove)
})
</script>

<template>
  <div class="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
    <!-- Ambient radial mesh blobs -->
    <div
      class="animate-blob-a absolute -top-24 -left-24 h-96 w-96 rounded-full opacity-60 blur-3xl transition-transform duration-700 ease-out"
      :style="{
        background: 'radial-gradient(circle, rgba(255,107,158,0.34) 0%, rgba(251,207,232,0.12) 70%, transparent 100%)',
        transform: `translate3d(${parallax.x * 0.6}px, ${parallax.y * 0.6}px, 0)`,
      }"
    />
    <div
      class="animate-blob-b absolute top-1/3 -right-28 h-[28rem] w-[28rem] rounded-full opacity-55 blur-3xl transition-transform duration-700 ease-out"
      :style="{
        background: 'radial-gradient(circle, rgba(226,163,150,0.36) 0%, rgba(249,168,212,0.14) 70%, transparent 100%)',
        transform: `translate3d(${-parallax.x * 0.8}px, ${-parallax.y * 0.8}px, 0)`,
      }"
    />
    <div
      class="animate-blob-a absolute -bottom-28 left-1/4 h-80 w-80 rounded-full opacity-50 blur-3xl transition-transform duration-700 ease-out"
      :style="{
        background: 'radial-gradient(circle, rgba(249,168,212,0.4) 0%, rgba(255,228,236,0.1) 75%, transparent 100%)',
        transform: `translate3d(${parallax.x * 0.4}px, ${-parallax.y * 0.4}px, 0)`,
      }"
    />

    <!-- Floating particles (bokeh, hearts, sparkles) -->
    <div
      v-for="p in particles"
      :key="p.id"
      class="ambient-particle absolute -bottom-16"
      :style="{
        left: p.left,
        '--duration': p.duration,
        '--delay': p.delay,
        '--drift-x': p.drift,
        '--particle-opacity': p.opacity,
      }"
    >
      <!-- Bokeh circle -->
      <span
        v-if="p.type === 'bokeh'"
        class="block rounded-full border border-white/50 bg-white/30 blur-[1px]"
        :style="{ width: `${p.size}px`, height: `${p.size}px` }"
      />

      <!-- Soft pink heart -->
      <svg
        v-else-if="p.type === 'heart'"
        :width="p.size"
        :height="p.size"
        viewBox="0 0 24 24"
        fill="#FF6B9E"
        class="drop-shadow-sm"
      >
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        />
      </svg>

      <!-- Rose-gold 4-point sparkle -->
      <svg
        v-else
        :width="p.size"
        :height="p.size"
        viewBox="0 0 24 24"
        fill="#E2A396"
      >
        <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
      </svg>
    </div>
  </div>
</template>
