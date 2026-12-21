<script setup>
import { Disc3, Volume2, VolumeX } from 'lucide-vue-next'

defineProps({
  isPlaying: {
    type: Boolean,
    default: false,
  },
  isMuted: {
    type: Boolean,
    default: false,
  },
  trackTitle: {
    type: String,
    default: 'Birthday Melody',
  },
  hasAudioError: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['toggle-audio'])
</script>

<template>
  <button
    type="button"
    @click="emit('toggle-audio')"
    :aria-label="isPlaying && !isMuted ? 'Mute birthday music' : 'Play birthday music'"
    :aria-pressed="isPlaying && !isMuted"
    class="glass-card group fixed top-4 right-4 z-50 flex items-center gap-2.5 rounded-full px-3 py-2 text-xs font-medium text-[#4A1C32] transition-all duration-300 hover:scale-[1.03] hover:bg-white/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 sm:top-5 sm:right-5 sm:px-3.5"
  >
    <span
      class="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-rose-300 text-white shadow-sm"
      :class="{ 'animate-spin-vinyl': isPlaying && !isMuted }"
    >
      <Disc3 class="h-4 w-4" aria-hidden="true" />
      <span
        v-if="isPlaying && !isMuted"
        class="absolute -inset-0.5 rounded-full border border-pink-300/70 animate-ping opacity-40"
        aria-hidden="true"
      />
    </span>

    <span class="hidden max-w-[140px] truncate text-left sm:inline">
      {{ hasAudioError ? 'Audio Silent Mode' : trackTitle }}
    </span>

    <span
      class="flex h-6 w-6 items-center justify-center rounded-full bg-pink-100/80 text-[#7A3E5B] transition-colors group-hover:bg-pink-200/80"
    >
      <Volume2 v-if="isPlaying && !isMuted" class="h-3.5 w-3.5 text-pink-600" aria-hidden="true" />
      <VolumeX v-else class="h-3.5 w-3.5 text-[#7A3E5B]" aria-hidden="true" />
    </span>
  </button>
</template>
