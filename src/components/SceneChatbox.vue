<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { CheckCheck, Heart, Send } from 'lucide-vue-next'

const props = defineProps({
  chatbox: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['complete'])

const cardRef = ref(null)
const sendBtnRef = ref(null)
const isTypingIndicator = ref(true)
const typedText = ref('')
const isReadyToSend = ref(false)
const isSent = ref(false)
const burstHearts = ref([])
const burstHeartRefs = ref([])

let typingTimeout = null
let charInterval = null
let advanceTimeout = null
let ctx = null

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!prefersReduced && cardRef.value) {
    ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.value,
        { opacity: 0, y: 26, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out' }
      )
    }, cardRef.value)
  }

  // Show typing indicator ("...") briefly, then type character-by-character
  typingTimeout = setTimeout(
    () => {
      isTypingIndicator.value = false
      const fullMessage = props.chatbox.message

      if (prefersReduced) {
        typedText.value = fullMessage
        isReadyToSend.value = true
        return
      }

      let index = 0
      charInterval = setInterval(() => {
        index += 1
        typedText.value = fullMessage.slice(0, index)

        if (index >= fullMessage.length) {
          clearInterval(charInterval)
          charInterval = null
          isReadyToSend.value = true
        }
      }, 24)
    },
    prefersReduced ? 300 : 1200
  )
})

async function handleSend() {
  if (!isReadyToSend.value || isSent.value) return
  isSent.value = true

  // Spawn tiny heart burst around the Send button
  burstHearts.value = [
    { id: 1, x: -34, y: -38, scale: 0.95, rotate: -18 },
    { id: 2, x: 0, y: -48, scale: 1.15, rotate: 4 },
    { id: 3, x: 34, y: -36, scale: 0.9, rotate: 20 },
    { id: 4, x: -20, y: -22, scale: 0.75, rotate: -10 },
    { id: 5, x: 22, y: -24, scale: 0.8, rotate: 14 },
  ]

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!prefersReduced) {
    await nextTick()
    burstHeartRefs.value.forEach((el, idx) => {
      const h = burstHearts.value[idx]
      if (!el || !h) return
      gsap.fromTo(
        el,
        { x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 },
        {
          x: h.x,
          y: h.y,
          scale: h.scale,
          rotate: h.rotate,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
        }
      )
    })

    if (sendBtnRef.value) {
      gsap.fromTo(
        sendBtnRef.value,
        { scale: 0.9 },
        { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1, ease: 'back.out(2)' }
      )
    }
  }

  advanceTimeout = setTimeout(() => {
    if (!prefersReduced && cardRef.value) {
      gsap.to(cardRef.value, {
        opacity: 0,
        y: -20,
        duration: 0.5,
        ease: 'power2.inOut',
        onComplete: () => emit('complete'),
      })
    } else {
      emit('complete')
    }
  }, 950)
}

onBeforeUnmount(() => {
  clearTimeout(typingTimeout)
  clearInterval(charInterval)
  clearTimeout(advanceTimeout)
  ctx?.revert()
})
</script>

<template>
  <section
    class="flex min-h-[70vh] w-full max-w-lg flex-col items-center justify-center px-4"
    aria-label="Birthday Text Message"
  >
    <div ref="cardRef" class="glass-card w-full overflow-hidden rounded-[2rem] p-5 sm:p-7">
      <!-- iOS-style Glass Header -->
      <div class="mb-5 flex items-center justify-between border-b border-pink-200/60 pb-4">
        <div class="flex items-center gap-3">
          <div
            class="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#FF6B9E] to-[#E2A396] text-sm font-bold text-white shadow-sm"
            aria-hidden="true"
          >
            19
          </div>
          <div class="text-left">
            <p class="text-sm font-semibold text-[#4A1C32]">{{ chatbox.contactName }}</p>
            <p class="text-xs text-[#7A3E5B]/80">{{ chatbox.contactStatus }}</p>
          </div>
        </div>

        <span
          class="rounded-full bg-pink-100/80 px-2.5 py-1 text-[11px] font-medium text-pink-600"
        >
          iMessage
        </span>
      </div>

      <!-- Typing Indicator or Message Bubble -->
      <div class="flex min-h-[140px] flex-col justify-end gap-2">
        <div
          v-if="isTypingIndicator"
          class="inline-flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-sm border border-white/90 bg-white/80 px-4 py-3 shadow-sm"
          aria-label="Typing message"
        >
          <span class="h-2 w-2 animate-bounce rounded-full bg-pink-400 [animation-delay:-0.3s]" />
          <span class="h-2 w-2 animate-bounce rounded-full bg-pink-400 [animation-delay:-0.15s]" />
          <span class="h-2 w-2 animate-bounce rounded-full bg-pink-400" />
        </div>

        <div
          v-else
          class="relative ml-auto max-w-[92%] rounded-2xl rounded-br-sm border border-pink-200/70 bg-gradient-to-br from-white/90 to-pink-50/90 px-4 py-3.5 text-left shadow-sm transition-all duration-500"
          :class="{ 'from-[#FF6B9E] to-[#EC4899] text-white border-transparent shadow-pink-300/40': isSent }"
        >
          <p
            class="text-[15px] leading-relaxed"
            :class="isSent ? 'text-white' : 'text-[#4A1C32]'"
          >
            {{ typedText }}
            <span
              v-if="!isReadyToSend"
              class="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-pink-500 align-middle"
              aria-hidden="true"
            />
          </p>
        </div>

        <!-- Delivered Receipt -->
        <div
          v-if="isSent"
          class="flex items-center justify-end gap-1 text-xs font-medium text-pink-600"
        >
          <CheckCheck class="h-3.5 w-3.5" aria-hidden="true" />
          <span>{{ chatbox.sentStatus }}</span>
        </div>
      </div>

      <!-- Bottom Input Bar & Glowing Send Button -->
      <div class="mt-5 flex items-center justify-between gap-3 rounded-full border border-white/85 bg-white/75 p-1.5 pl-4 shadow-inner">
        <span class="truncate text-xs text-[#7A3E5B]/75">
          {{
            isSent
              ? 'Message sent!'
              : isReadyToSend
                ? 'Ready to send your 19th wish...'
                : 'Composing birthday note...'
          }}
        </span>

        <div class="relative">
          <!-- Heart Burst Particles on Click -->
          <span
            v-for="(heart, idx) in burstHearts"
            :key="heart.id"
            :ref="(el) => (burstHeartRefs[idx] = el)"
            class="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 text-pink-500"
            aria-hidden="true"
          >
            <Heart class="h-4 w-4 fill-pink-500 text-pink-500" />
          </span>

          <button
            ref="sendBtnRef"
            type="button"
            :disabled="!isReadyToSend || isSent"
            @click="handleSend"
            :aria-label="chatbox.sendLabel"
            class="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
            :class="
              isReadyToSend && !isSent
                ? 'btn-rose-primary animate-pulse cursor-pointer'
                : 'cursor-not-allowed bg-pink-200/70 text-[#7A3E5B]/60'
            "
          >
            <span>{{ chatbox.sendLabel }}</span>
            <Send class="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
