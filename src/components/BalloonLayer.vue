<script setup>
const balloons = [
  { id: 1, left: '6%', color: '#FF6B9E', highlight: '#FFB3CE', scale: 0.85, opacity: 0.82, duration: '14s', delay: '0s', sway: '22px' },
  { id: 2, left: '16%', color: '#FBCFE8', highlight: '#FFF5FA', scale: 0.72, opacity: 0.7, duration: '17s', delay: '-4s', sway: '-18px' },
  { id: 3, left: '27%', color: '#E2A396', highlight: '#F8DCD5', scale: 0.95, opacity: 0.85, duration: '13s', delay: '-2s', sway: '26px' },
  { id: 4, left: '40%', color: '#FFF8FA', highlight: '#FFFFFF', scale: 0.68, opacity: 0.75, duration: '16s', delay: '-7s', sway: '-20px' },
  { id: 5, left: '54%', color: '#F9A8D4', highlight: '#FDE2F0', scale: 0.9, opacity: 0.85, duration: '15s', delay: '-1s', sway: '18px' },
  { id: 6, left: '68%', color: '#EC4899', highlight: '#F9A8D4', scale: 0.76, opacity: 0.72, duration: '18s', delay: '-6s', sway: '-24px' },
  { id: 7, left: '80%', color: '#F5CFC4', highlight: '#FFF1EC', scale: 0.92, opacity: 0.84, duration: '14.5s', delay: '-3s', sway: '20px' },
  { id: 8, left: '91%', color: '#FFD1DC', highlight: '#FFF4F7', scale: 0.74, opacity: 0.78, duration: '16.5s', delay: '-8s', sway: '-16px' },
]
</script>

<template>
  <div class="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
    <div
      v-for="b in balloons"
      :key="b.id"
      class="animate-balloon-rise absolute -bottom-36"
      :style="{
        left: b.left,
        '--rise-duration': b.duration,
        '--rise-delay': b.delay,
        '--sway-x': b.sway,
        '--balloon-opacity': b.opacity,
        transform: `scale(${b.scale})`,
      }"
    >
      <svg width="64" height="112" viewBox="0 0 64 112" fill="none">
        <!-- String -->
        <path
          d="M32 72 C34 84, 28 96, 32 110"
          stroke="#D48C84"
          stroke-width="1.2"
          stroke-linecap="round"
          opacity="0.7"
        />
        <!-- Balloon Knot -->
        <path d="M29 69 L35 69 L32 74 Z" :fill="b.color" />
        <!-- Balloon Body -->
        <ellipse cx="32" cy="36" rx="26" ry="33" :fill="b.color" />
        <!-- Soft Gloss Highlight -->
        <ellipse
          cx="22"
          cy="24"
          rx="7"
          ry="13"
          transform="rotate(-18 22 24)"
          :fill="b.highlight"
          opacity="0.65"
        />
      </svg>
    </div>
  </div>
</template>
